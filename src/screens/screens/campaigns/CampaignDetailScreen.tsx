import React, { useMemo, useState, useCallback } from 'react';
import { Alert, Modal, Pressable, SafeAreaView, ScrollView, Text, TextInput, View, StyleSheet } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CampaignStackParamList } from '../../navigation/AppNavigator';
import { useCampaignStore } from '../../store/campaign.store';
import { useAuthStore } from '../../store/auth.store';
import { COLORS, SPACING, FONTS, BORDER_RADIUS, SHADOWS } from '../../utils/theme';
import NeedItem from '../../components/NeedItem';
import { CampaignNeed } from '../../types/models';
import { scheduleReminder } from '../../services/notification.service';
import { Ionicons } from '@expo/vector-icons';

type DetailRouteProp = RouteProp<CampaignStackParamList, 'CampaignDetail'>;
type NavProp = NativeStackNavigationProp<CampaignStackParamList, 'CampaignDetail'>;

const CampaignDetailScreen: React.FC = () => {
  const route = useRoute<DetailRouteProp>();
  const navigation = useNavigation<NavProp>();
  const { campaigns, engage } = useCampaignStore();
  const { user } = useAuthStore();
  const [selectedNeed, setSelectedNeed] = useState<CampaignNeed | null>(null);
  const [quantity, setQuantity] = useState('1');

  const campaign = useMemo(
    () => campaigns.find((c) => c.id === route.params.campaignId),
    [campaigns, route.params.campaignId],
  );

  if (!campaign) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: COLORS.background,
        }}
      >
        <Text>Campagne introuvable.</Text>
      </SafeAreaView>
    );
  }

  const handleOpenEngage = (need: CampaignNeed) => {
    setSelectedNeed(need);
    setQuantity('1');
  };

  const handleConfirmEngagement = useCallback(() => {
    if (!selectedNeed || !user) return;

    const numeric = Math.max(1, Number(quantity) || 0);
    const remaining = selectedNeed.quantityRequired - selectedNeed.quantityFulfilled;
    const safeQuantity = Math.min(numeric, remaining);

    if (safeQuantity <= 0) {
      Alert.alert('Complet', 'Ce besoin est déjà entièrement couvert.');
      return;
    }

    engage({
      id: `${Date.now()}`,
      campaignId: campaign.id,
      userId: user.id,
      needId: selectedNeed.id,
      quantity: safeQuantity,
      date: new Date().toISOString(),
      status: 'pending',
    });

    scheduleReminder(
      'Merci pour votre engagement',
      `Vous vous êtes engagé(e) pour "${selectedNeed.title}". Pensez à honorer votre contribution inchaAllah.`,
      10,
    );

    setSelectedNeed(null);

    Alert.alert(
      'Engagement enregistré',
      "Votre participation a été prise en compte. Qu'Allah vous récompense.",
    );
  }, [selectedNeed, user, quantity, campaign.id, engage]);

  const isCreator = user?.isCreator && user.id === campaign.creatorId;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>
            {campaign.title}
          </Text>
          {campaign.locationName && (
            <View style={styles.locationContainer}>
              <Ionicons name="location" size={16} color={COLORS.textSecondary} />
              <Text style={styles.locationText}>{campaign.locationName}</Text>
            </View>
          )}
        </View>
        
        <Text style={styles.description}>
          {campaign.description}
        </Text>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="list" size={20} color={COLORS.primary} />
            <Text style={styles.sectionTitle}>
              Besoins de la campagne
            </Text>
          </View>

          {campaign.needs.map((need) => (
            <NeedItem
              key={need.id}
              need={need}
              onEngage={() => handleOpenEngage(need)}
            />
          ))}
        </View>

        {isCreator && (
          <Pressable
            onPress={() =>
              navigation.navigate('AddNeed', {
                campaignId: campaign.id,
              })
            }
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.addButtonPressed,
            ]}
          >
            <Ionicons name="add-circle" size={20} color={COLORS.primary} />
            <Text style={styles.addButtonText}>
              Ajouter un besoin
            </Text>
          </Pressable>
        )}
      </ScrollView>

      <Modal
        visible={!!selectedNeed}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedNeed(null)}
      >
        <View style={styles.modalOverlay}>
          <Pressable 
            style={styles.modalBackdrop}
            onPress={() => setSelectedNeed(null)}
          />
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Participer à "{selectedNeed?.title}"
              </Text>
              <Pressable onPress={() => setSelectedNeed(null)}>
                <Ionicons name="close" size={24} color={COLORS.textSecondary} />
              </Pressable>
            </View>
            
            <Text style={styles.modalDescription}>
              Indiquez la quantité que vous souhaitez couvrir. La quantité sera
              automatiquement limitée au besoin restant.
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Quantité</Text>
              <TextInput
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="numeric"
                style={styles.input}
                placeholder="1"
              />
            </View>

            <View style={styles.modalActions}>
              <Pressable
                onPress={() => setSelectedNeed(null)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelButtonText}>Annuler</Text>
              </Pressable>
              <Pressable
                onPress={handleConfirmEngagement}
                style={styles.confirmButton}
              >
                <Text style={styles.confirmButtonText}>Confirmer</Text>
                <Ionicons name="checkmark" size={18} color="white" />
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.m,
    paddingBottom: SPACING.xl,
  },
  header: {
    marginBottom: SPACING.m,
  },
  title: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.xs,
    lineHeight: 32,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  locationText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  description: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    marginBottom: SPACING.l,
    lineHeight: 22,
  },
  section: {
    marginBottom: SPACING.l,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.m,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginLeft: SPACING.s,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.l,
    paddingVertical: SPACING.m,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    backgroundColor: 'transparent',
  },
  addButtonPressed: {
    backgroundColor: COLORS.primary + '10',
  },
  addButtonText: {
    color: COLORS.primary,
    fontWeight: FONTS.weights.semibold,
    fontSize: FONTS.sizes.md,
    marginLeft: SPACING.s,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    padding: SPACING.l,
    ...SHADOWS.large,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.m,
  },
  modalTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    flex: 1,
  },
  modalDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.l,
    lineHeight: 20,
  },
  inputContainer: {
    marginBottom: SPACING.l,
  },
  inputLabel: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.medium,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  input: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.m,
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    backgroundColor: COLORS.background,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: SPACING.m,
  },
  cancelButton: {
    paddingVertical: SPACING.m,
    paddingHorizontal: SPACING.l,
  },
  cancelButtonText: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.medium,
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.m,
    paddingHorizontal: SPACING.l,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.primary,
    gap: SPACING.xs,
  },
  confirmButtonText: {
    color: 'white',
    fontWeight: FONTS.weights.semibold,
    fontSize: FONTS.sizes.md,
  },
});

export default CampaignDetailScreen;



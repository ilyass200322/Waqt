import React, { useMemo, useState } from 'react';
import { Alert, Modal, Pressable, SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CampaignStackParamList } from '../../navigation/AppNavigator';
import { useCampaignStore } from '../../store/campaign.store';
import { useAuthStore } from '../../store/auth.store';
import { COLORS, SPACING } from '../../utils/theme';
import NeedItem from '../../components/NeedItem';
import { CampaignNeed } from '../../types/models';
import { scheduleReminder } from '../../services/notification.service';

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

  const handleConfirmEngagement = () => {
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
  };

  const isCreator = user?.isCreator && user.id === campaign.creatorId;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView contentContainerStyle={{ padding: SPACING.m }}>
        <Text
          style={{
            fontSize: 22,
            fontWeight: '700',
            color: COLORS.text,
            marginBottom: SPACING.s,
          }}
        >
          {campaign.title}
        </Text>
        <Text
          style={{
            color: COLORS.textSecondary,
            marginBottom: SPACING.m,
          }}
        >
          {campaign.description}
        </Text>

        <Text
          style={{
            fontSize: 16,
            fontWeight: '600',
            marginBottom: SPACING.s,
          }}
        >
          Besoins de la campagne
        </Text>

        {campaign.needs.map((need) => (
          <NeedItem
            key={need.id}
            need={need}
            onEngage={() => handleOpenEngage(need)}
          />
        ))}

        {isCreator && (
          <Pressable
            onPress={() =>
              navigation.navigate('AddNeed', {
                campaignId: campaign.id,
              })
            }
            style={({ pressed }) => ({
              marginTop: SPACING.l,
              paddingVertical: 12,
              borderRadius: 999,
              alignItems: 'center',
              borderWidth: 1,
              borderColor: COLORS.primary,
              backgroundColor: pressed ? COLORS.primary : 'transparent',
            })}
          >
            <Text
              style={{
                color: COLORS.primary,
                fontWeight: '600',
              }}
            >
              Ajouter un besoin (créateur)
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
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.3)',
            justifyContent: 'flex-end',
          }}
        >
          <View
            style={{
              backgroundColor: COLORS.surface,
              padding: SPACING.m,
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: '600',
                marginBottom: SPACING.s,
              }}
            >
              Participer à "{selectedNeed?.title}"
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: COLORS.textSecondary,
                marginBottom: SPACING.m,
              }}
            >
              Indiquez la quantité que vous souhaitez couvrir. La quantité sera
              automatiquement limitée au besoin restant.
            </Text>

            <TextInput
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="numeric"
              style={{
                borderWidth: 1,
                borderColor: COLORS.border,
                borderRadius: 12,
                paddingHorizontal: SPACING.m,
                paddingVertical: 10,
                marginBottom: SPACING.m,
              }}
            />

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-end',
                gap: SPACING.s,
              }}
            >
              <Pressable
                onPress={() => setSelectedNeed(null)}
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: SPACING.m,
                }}
              >
                <Text style={{ color: COLORS.textSecondary }}>Annuler</Text>
              </Pressable>
              <Pressable
                onPress={handleConfirmEngagement}
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: SPACING.m,
                  borderRadius: 999,
                  backgroundColor: COLORS.primary,
                }}
              >
                <Text style={{ color: 'white', fontWeight: '600' }}>Confirmer</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default CampaignDetailScreen;



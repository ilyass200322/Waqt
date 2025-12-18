import React from 'react';
import { SafeAreaView, ScrollView, Text, View, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCampaignStore } from '../../store/campaign.store';
import { COLORS, SPACING } from '../../utils/theme';
import { Ionicons } from '@expo/vector-icons';

const HistoryScreen: React.FC = () => {
  const navigation = useNavigation();
  const { campaigns } = useCampaignStore();

  // Mock history data - in real app, this would come from user's contributions
  const historyItems = [
    {
      id: 'h1',
      campaignTitle: 'Iftar Solidaire - Quartier Hassan',
      action: 'Contribution de 5 paniers repas',
      date: '2025-12-15',
      status: 'completed',
    },
    {
      id: 'h2',
      campaignTitle: 'Distribution de vêtements',
      action: 'Participation en tant que bénévole',
      date: '2025-12-10',
      status: 'completed',
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView contentContainerStyle={{ padding: SPACING.l }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.xl }}>
          <Pressable onPress={() => navigation.goBack()} style={{ marginRight: SPACING.m }}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </Pressable>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: COLORS.text }}>
            Historique des contributions
          </Text>
        </View>

        {historyItems.length > 0 ? (
          historyItems.map((item) => (
            <View
              key={item.id}
              style={{
                backgroundColor: COLORS.surface,
                borderRadius: 8,
                padding: SPACING.m,
                marginBottom: SPACING.m,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.s }}>
                {item.campaignTitle}
              </Text>
              <Text style={{ fontSize: 14, color: COLORS.primary, marginBottom: SPACING.s }}>
                {item.action}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 12, color: COLORS.textSecondary }}>
                  {new Date(item.date).toLocaleDateString('fr-FR')}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons
                    name={item.status === 'completed' ? 'checkmark-circle' : 'time-outline'}
                    size={16}
                    color={item.status === 'completed' ? COLORS.success : COLORS.primary}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      color: item.status === 'completed' ? COLORS.success : COLORS.primary,
                      marginLeft: SPACING.s,
                    }}
                  >
                    {item.status === 'completed' ? 'Terminé' : 'En cours'}
                  </Text>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View style={{ alignItems: 'center', padding: SPACING.xl }}>
            <Ionicons name="time-outline" size={64} color={COLORS.textSecondary} />
            <Text style={{ fontSize: 16, color: COLORS.textSecondary, textAlign: 'center', marginTop: SPACING.m }}>
              Aucune contribution trouvée.
              Commencez à aider les campagnes solidaires !
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HistoryScreen;
import React from 'react';
import { SafeAreaView, ScrollView, Text, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AppStackParamList } from '../../navigation/AppNavigator';
import { useAuthStore } from '../../store/auth.store';
import { useCampaignStore } from '../../store/campaign.store';
import { COLORS, SPACING } from '../../utils/theme';
import { Ionicons } from '@expo/vector-icons';

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { user } = useAuthStore();
  const { campaigns } = useCampaignStore();

  const activeCampaigns = campaigns.filter(c => c.status === 'active');
  const totalContributions = campaigns.reduce((sum, c) => 
    sum + c.needs.reduce((nSum, n) => nSum + n.quantityFulfilled, 0), 0);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView contentContainerStyle={{ padding: SPACING.l }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.m }}>
          <Ionicons name="heart-outline" size={32} color={COLORS.primary} />
          <Text style={{ fontSize: 28, fontWeight: 'bold', color: COLORS.text, marginLeft: SPACING.m }}>
            Waqt Lkhair
          </Text>
        </View>
        
        <Text style={{ fontSize: 20, color: COLORS.textSecondary, marginBottom: SPACING.xl }}>
          Bienvenue, {user?.name}!
        </Text>

        <View style={{ backgroundColor: COLORS.surface, borderRadius: 12, padding: SPACING.l, marginBottom: SPACING.l }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.m }}>
            Statistiques
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.s }}>
            <Text style={{ fontSize: 14, color: COLORS.textSecondary }}>Campagnes actives</Text>
            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.primary }}>{activeCampaigns.length}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 14, color: COLORS.textSecondary }}>Contributions totales</Text>
            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.primary }}>{totalContributions}</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate('CreateCampaign')}
          style={{ backgroundColor: COLORS.primary, borderRadius: 12, padding: SPACING.l, marginBottom: SPACING.l }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="add-circle-outline" size={24} color="white" />
            <Text style={{ fontSize: 16, fontWeight: '600', color: 'white', marginLeft: SPACING.m }}>
              Créer une campagne
            </Text>
          </View>
        </TouchableOpacity>

        <View style={{ backgroundColor: COLORS.surface, borderRadius: 12, padding: SPACING.l }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.m }}>
            Historique récent
          </Text>
          <Text style={{ fontSize: 14, color: COLORS.textSecondary }}>
            Aucune contribution récente. Commencez à aider !
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
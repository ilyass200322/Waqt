import React, { useEffect } from 'react';
import { FlatList, RefreshControl, SafeAreaView, Text, View } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { useCampaignStore } from '../../store/campaign.store';
import { COLORS, SPACING } from '../../utils/theme';
import CampaignCard from '../../components/CampaignCard';
import { Campaign } from '../../types/models';
import { CampaignStackParamList } from '../../navigation/AppNavigator';

type NavProp = NativeStackNavigationProp<CampaignStackParamList, 'CampaignList'>;

const CampaignListScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { campaigns, loadCampaigns } = useCampaignStore();

  useEffect(() => {
    if (!campaigns.length) {
      loadCampaigns();
    }
  }, [campaigns.length, loadCampaigns]);

  const renderItem = ({ item }: { item: Campaign }) => (
    <CampaignCard
      campaign={item}
      onPress={() =>
        navigation.navigate('CampaignDetail', {
          campaignId: item.id,
        })
      }
    />
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <FlatList
        contentContainerStyle={{ padding: SPACING.m }}
        data={campaigns}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={loadCampaigns}
            tintColor={COLORS.primary}
          />
        }
        ListHeaderComponent={
          <View style={{ marginBottom: SPACING.m }}>
            <Text
              style={{
                fontSize: 16,
                color: COLORS.textSecondary,
              }}
            >
              Découvrez les campagnes solidaires actives et participez selon vos moyens.
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              paddingTop: SPACING.l,
            }}
          >
            <Text style={{ color: COLORS.textSecondary }}>
              Aucune campagne pour le moment.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default CampaignListScreen;



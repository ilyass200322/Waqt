import React from 'react';
import { SafeAreaView, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useCampaignStore } from '../../store/campaign.store';
import { COLORS } from '../../utils/theme';

const MapScreen: React.FC = () => {
  const { campaigns } = useCampaignStore();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: 34.020882,
          longitude: -6.841650,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        {campaigns.map((campaign) => (
          <Marker
            key={campaign.id}
            coordinate={campaign.location}
            title={campaign.title}
            description={campaign.description}
          />
        ))}
      </MapView>
    </SafeAreaView>
  );
};

export default MapScreen;
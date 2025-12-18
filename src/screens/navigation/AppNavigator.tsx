import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import CampaignListScreen from '../screens/campaigns/CampaignListScreen';
import CampaignDetailScreen from '../screens/campaigns/CampaignDetailScreen';
import AddNeedScreen from '../screens/campaigns/AddNeedScreen';
import HomeScreen from '../screens/home/HomeScreen';
import MapScreen from '../screens/map/MapScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import CreateCampaignScreen from '../screens/home/CreateCampaignScreen';
import HistoryScreen from '../screens/profile/HistoryScreen';
import SettingsScreen from '../screens/profile/SettingsScreen';
import HelpScreen from '../screens/profile/HelpScreen';
import { View, Text } from 'react-native';

export type CampaignStackParamList = {
  CampaignList: undefined;
  CampaignDetail: { campaignId: string };
  AddNeed: { campaignId: string };
};

export type AppTabParamList = {
  Campaigns: undefined;
  Home: undefined;
  Map: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  MainTabs: undefined;
  CreateCampaign: undefined;
  History: undefined;
  Settings: undefined;
  Help: undefined;
};

const CampaignStack = createNativeStackNavigator<CampaignStackParamList>();
const Tab = createBottomTabNavigator<AppTabParamList>();
const Stack = createNativeStackNavigator<AppStackParamList>();

const CampaignStackNavigator = () => (
  <CampaignStack.Navigator>
    <CampaignStack.Screen
      name="CampaignList"
      component={CampaignListScreen}
      options={{ title: 'Campagnes solidaires' }}
    />
    <CampaignStack.Screen
      name="CampaignDetail"
      component={CampaignDetailScreen}
      options={{ title: 'Détails de la campagne' }}
    />
    <CampaignStack.Screen
      name="AddNeed"
      component={AddNeedScreen}
      options={{ title: 'Ajouter un besoin' }}
    />
  </CampaignStack.Navigator>
);

const MainTabNavigator = () => (
  <Tab.Navigator>
    <Tab.Screen
      name="Campaigns"
      component={CampaignStackNavigator}
      options={{
        title: 'Campagnes',
        tabBarIcon: ({ color, size }) => (
          <Ionicons name="heart-outline" color={color} size={size} />
        ),
      }}
    />
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        title: 'Accueil',
        tabBarIcon: ({ color, size }) => (
          <Ionicons name="home-outline" color={color} size={size} />
        ),
      }}
    />
    <Tab.Screen
      name="Map"
      component={MapScreen}
      options={{
        title: 'Carte',
        tabBarIcon: ({ color, size }) => (
          <Ionicons name="map-outline" color={color} size={size} />
        ),
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        title: 'Profil',
        tabBarIcon: ({ color, size }) => (
          <Ionicons name="person-outline" color={color} size={size} />
        ),
      }}
    />
  </Tab.Navigator>
);

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Screen name="CreateCampaign" component={CreateCampaignScreen} />
      <Stack.Screen name="History" component={HistoryScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="Help" component={HelpScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;



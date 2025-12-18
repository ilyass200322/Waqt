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
import { COLORS, FONTS } from '../utils/theme';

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
  <CampaignStack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: COLORS.surface,
      },
      headerTintColor: COLORS.text,
      headerTitleStyle: {
        fontWeight: FONTS.weights.bold,
        fontSize: FONTS.sizes.lg,
      },
      headerShadowVisible: true,
      animation: 'slide_from_right',
    }}
  >
    <CampaignStack.Screen
      name="CampaignList"
      component={CampaignListScreen}
      options={{ 
        title: 'Campagnes solidaires',
        headerLargeTitle: true,
      }}
    />
    <CampaignStack.Screen
      name="CampaignDetail"
      component={CampaignDetailScreen}
      options={{ 
        title: 'Détails',
        headerBackTitleVisible: false,
      }}
    />
    <CampaignStack.Screen
      name="AddNeed"
      component={AddNeedScreen}
      options={{ 
        title: 'Ajouter un besoin',
        headerBackTitleVisible: false,
      }}
    />
  </CampaignStack.Navigator>
);

const MainTabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: COLORS.primary,
      tabBarInactiveTintColor: COLORS.textTertiary,
      tabBarStyle: {
        backgroundColor: COLORS.surface,
        borderTopWidth: 1,
        borderTopColor: COLORS.borderLight,
        paddingBottom: 8,
        paddingTop: 8,
        height: 60,
        elevation: 8,
        shadowColor: COLORS.text,
        shadowOffset: {
          width: 0,
          height: -2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      tabBarLabelStyle: {
        fontSize: FONTS.sizes.xs,
        fontWeight: FONTS.weights.medium,
        marginTop: 2,
      },
      tabBarIconStyle: {
        marginTop: 4,
      },
    }}
  >
    <Tab.Screen
      name="Campaigns"
      component={CampaignStackNavigator}
      options={{
        title: 'Campagnes',
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons 
            name={focused ? 'heart' : 'heart-outline'} 
            color={color} 
            size={size} 
          />
        ),
      }}
    />
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        title: 'Accueil',
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons 
            name={focused ? 'home' : 'home-outline'} 
            color={color} 
            size={size} 
          />
        ),
      }}
    />
    <Tab.Screen
      name="Map"
      component={MapScreen}
      options={{
        title: 'Carte',
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons 
            name={focused ? 'map' : 'map-outline'} 
            color={color} 
            size={size} 
          />
        ),
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        title: 'Profil',
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons 
            name={focused ? 'person' : 'person-outline'} 
            color={color} 
            size={size} 
          />
        ),
      }}
    />
  </Tab.Navigator>
);

const AppNavigator = () => {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        animation: 'slide_from_right',
        presentation: 'card',
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Screen 
        name="CreateCampaign" 
        component={CreateCampaignScreen}
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen name="History" component={HistoryScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="Help" component={HelpScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;



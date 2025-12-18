import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CampaignStackParamList } from '../../navigation/AppNavigator';
import { useCampaignStore } from '../../store/campaign.store';
import { useAuthStore } from '../../store/auth.store';
import { COLORS, SPACING } from '../../utils/theme';
import { CampaignNeed } from '../../types/models';
import { Pressable } from 'react-native';

type AddNeedRoute = RouteProp<CampaignStackParamList, 'AddNeed'>;
type NavProp = NativeStackNavigationProp<CampaignStackParamList, 'AddNeed'>;

const AddNeedScreen: React.FC = () => {
  const route = useRoute<AddNeedRoute>();
  const navigation = useNavigation<NavProp>();
  const { campaigns, addCampaign } = useCampaignStore();
  const { user } = useAuthStore();

  const [title, setTitle] = useState('');
  const [quantityRequired, setQuantityRequired] = useState('10');
  const [unit, setUnit] = useState('unités');

  const campaign = campaigns.find((c) => c.id === route.params.campaignId);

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

  const isCreator = user?.isCreator && user.id === campaign.creatorId;

  const handleSave = () => {
    if (!isCreator) {
      Alert.alert('Non autorisé', 'Seul le créateur peut ajouter un besoin.');
      return;
    }

    if (!title.trim()) {
      Alert.alert('Champ manquant', 'Veuillez saisir un titre.');
      return;
    }

    const required = Number(quantityRequired);
    if (!required || required <= 0) {
      Alert.alert(
        'Quantité invalide',
        'Veuillez saisir une quantité requise strictement positive.',
      );
      return;
    }

    const newNeed: CampaignNeed = {
      id: `need-${Date.now()}`,
      title: title.trim(),
      type: 'material',
      quantityRequired: required,
      quantityFulfilled: 0,
      unit: unit || 'unités',
    };

    const updatedCampaign = {
      ...campaign,
      needs: [...campaign.needs, newNeed],
    };

    addCampaign(updatedCampaign);

    Alert.alert('Besoin ajouté', 'Le besoin a été ajouté à la campagne.', [
      {
        text: 'OK',
        onPress: () => navigation.goBack(),
      },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView contentContainerStyle={{ padding: SPACING.m }}>
        <Text
          style={{
            fontSize: 20,
            fontWeight: '700',
            marginBottom: SPACING.m,
          }}
        >
          Nouveau besoin pour
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: COLORS.textSecondary,
            marginBottom: SPACING.l,
          }}
        >
          {campaign.title}
        </Text>

        <Text
          style={{
            fontSize: 14,
            color: COLORS.textSecondary,
            marginBottom: SPACING.s,
          }}
        >
          Titre du besoin
        </Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Ex: Paniers repas supplémentaires"
          style={{
            borderWidth: 1,
            borderColor: COLORS.border,
            borderRadius: 12,
            paddingHorizontal: SPACING.m,
            paddingVertical: 10,
            marginBottom: SPACING.m,
            backgroundColor: COLORS.surface,
          }}
        />

        <Text
          style={{
            fontSize: 14,
            color: COLORS.textSecondary,
            marginBottom: SPACING.s,
          }}
        >
          Quantité requise
        </Text>
        <TextInput
          value={quantityRequired}
          onChangeText={setQuantityRequired}
          keyboardType="numeric"
          style={{
            borderWidth: 1,
            borderColor: COLORS.border,
            borderRadius: 12,
            paddingHorizontal: SPACING.m,
            paddingVertical: 10,
            marginBottom: SPACING.m,
            backgroundColor: COLORS.surface,
          }}
        />

        <Text
          style={{
            fontSize: 14,
            color: COLORS.textSecondary,
            marginBottom: SPACING.s,
          }}
        >
          Unité (optionnel)
        </Text>
        <TextInput
          value={unit}
          onChangeText={setUnit}
          placeholder="paniers, personnes, etc."
          style={{
            borderWidth: 1,
            borderColor: COLORS.border,
            borderRadius: 12,
            paddingHorizontal: SPACING.m,
            paddingVertical: 10,
            marginBottom: SPACING.l,
            backgroundColor: COLORS.surface,
          }}
        />

        <Pressable
          onPress={handleSave}
          style={({ pressed }) => ({
            backgroundColor: COLORS.primary,
            paddingVertical: 14,
            borderRadius: 999,
            alignItems: 'center',
            opacity: pressed ? 0.8 : 1,
          })}
        >
          <Text style={{ color: 'white', fontWeight: '600' }}>Enregistrer le besoin</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddNeedScreen;



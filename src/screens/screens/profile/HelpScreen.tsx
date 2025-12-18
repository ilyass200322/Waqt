import React from 'react';
import { SafeAreaView, ScrollView, Text, View, Pressable, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING } from '../../utils/theme';
import { Ionicons } from '@expo/vector-icons';

const HelpScreen: React.FC = () => {
  const navigation = useNavigation();

  const faqs = [
    {
      question: 'Comment créer une campagne ?',
      answer: 'Allez dans l\'onglet Accueil et appuyez sur "Créer une campagne". Remplissez les informations et publiez.',
    },
    {
      question: 'Comment contribuer à une campagne ?',
      answer: 'Parcourez les campagnes dans l\'onglet Campagnes, sélectionnez-en une et choisissez comment contribuer.',
    },
    {
      question: 'Comment voir mes contributions ?',
      answer: 'Allez dans Profil > Historique des contributions pour voir votre historique.',
    },
    {
      question: 'Comment modifier mes paramètres ?',
      answer: 'Dans Profil > Paramètres, vous pouvez gérer les notifications, la localisation et l\'apparence.',
    },
  ];

  const handleContact = () => {
    Linking.openURL('mailto:support@waqtlkhair.com');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView contentContainerStyle={{ padding: SPACING.l }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.xl }}>
          <Pressable onPress={() => navigation.goBack()} style={{ marginRight: SPACING.m }}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </Pressable>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: COLORS.text }}>
            Aide & Support
          </Text>
        </View>

        <View style={{ alignItems: 'center', marginBottom: SPACING.xl }}>
          <Ionicons name="help-circle" size={64} color={COLORS.primary} />
          <Text style={{ fontSize: 16, color: COLORS.textSecondary, textAlign: 'center', marginTop: SPACING.m }}>
            Besoin d'aide ? Trouvez des réponses à vos questions ou contactez-nous.
          </Text>
        </View>

        <View style={{ marginBottom: SPACING.xl }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.m }}>
            Questions fréquentes
          </Text>
          {faqs.map((faq, index) => (
            <View
              key={index}
              style={{
                backgroundColor: COLORS.surface,
                borderRadius: 8,
                padding: SPACING.m,
                marginBottom: SPACING.m,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.s }}>
                {faq.question}
              </Text>
              <Text style={{ fontSize: 14, color: COLORS.textSecondary }}>
                {faq.answer}
              </Text>
            </View>
          ))}
        </View>

        <View style={{ marginBottom: SPACING.xl }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.m }}>
            Contactez-nous
          </Text>
          <Pressable
            onPress={handleContact}
            style={{
              backgroundColor: COLORS.primary,
              borderRadius: 8,
              padding: SPACING.l,
              alignItems: 'center',
              flexDirection: 'row',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="mail-outline" size={20} color="white" />
            <Text style={{ color: 'white', fontWeight: '600', marginLeft: SPACING.m }}>
              Envoyer un email
            </Text>
          </Pressable>
        </View>

        <View style={{ marginBottom: SPACING.xl }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.m }}>
            À propos
          </Text>
          <View style={{ backgroundColor: COLORS.surface, borderRadius: 8, padding: SPACING.m }}>
            <Text style={{ fontSize: 14, color: COLORS.textSecondary, marginBottom: SPACING.s }}>
              Waqt Al Khayr - Version 1.0.0
            </Text>
            <Text style={{ fontSize: 14, color: COLORS.textSecondary }}>
              Une plateforme pour connecter les personnes généreuses avec les causes qui comptent.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HelpScreen;
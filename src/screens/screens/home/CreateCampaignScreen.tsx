import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, View, TextInput, Pressable, Alert, TouchableOpacity, Modal, FlatList, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCampaignStore } from '../../store/campaign.store';
import { COLORS, SPACING } from '../../utils/theme';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

const MOROCCAN_CITIES = [
  'Rabat', 'Casablanca', 'Marrakech', 'Fès', 'Tanger', 'Agadir', 'Meknès', 'Oujda',
  'Kénitra', 'Tétouan', 'Safi', 'El Jadida', 'Beni Mellal', 'Nador', 'Settat',
  'Berrechid', 'Khemisset', 'Larache', 'Guelmim', 'Taza', 'Khénifra', 'Ifrane'
];

const CATEGORIES = [
  { label: 'Matériel', value: 'material' },
  { label: 'Bénévolat', value: 'volunteer' },
  { label: 'Financier', value: 'financial' }
];

const CreateCampaignScreen: React.FC = () => {
  const navigation = useNavigation();
  const { addCampaign } = useCampaignStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [needs, setNeeds] = useState([{ title: '', quantity: '', unit: '' }]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const addNeed = () => {
    setNeeds([...needs, { title: '', quantity: '', unit: '' }]);
  };

  const updateNeed = (index: number, field: string, value: string) => {
    const updatedNeeds = [...needs];
    updatedNeeds[index] = { ...updatedNeeds[index], [field]: value };
    setNeeds(updatedNeeds);
  };

  const removeNeed = (index: number) => {
    setNeeds(needs.filter((_, i) => i !== index));
  };

  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission refusée',
          'Nous avons besoin de l\'accès à votre galerie pour sélectionner une image.',
          [
            { text: 'Annuler', style: 'cancel' },
            { text: 'Paramètres', onPress: () => ImagePicker.requestMediaLibraryPermissionsAsync() }
          ]
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [16, 9],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Erreur', 'Une erreur est survenue lors de la sélection de l\'image.');
    }
  };

  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission refusée',
          'Nous avons besoin de l\'accès à votre caméra pour prendre une photo.',
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [16, 9],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Erreur', 'Une erreur est survenue lors de la prise de photo.');
    }
  };

  const getCityCoordinates = (cityName: string) => {
    const coordinates: { [key: string]: { lat: number; lng: number } } = {
      'Rabat': { lat: 34.020882, lng: -6.841650 },
      'Casablanca': { lat: 33.5731, lng: -7.5898 },
      'Marrakech': { lat: 31.6295, lng: -8.0083 },
      'Fès': { lat: 34.0331, lng: -5.0003 },
      'Tanger': { lat: 35.7595, lng: -5.8340 },
      'Agadir': { lat: 30.4278, lng: -9.5981 },
      'Meknès': { lat: 33.8731, lng: -5.5407 },
      'Oujda': { lat: 34.6814, lng: -1.9086 },
      'Kénitra': { lat: 34.2610, lng: -6.5802 },
      'Tétouan': { lat: 35.5784, lng: -5.3684 },
      'Safi': { lat: 32.2994, lng: -9.2372 },
      'El Jadida': { lat: 33.2316, lng: -8.5007 },
      'Beni Mellal': { lat: 32.3373, lng: -6.3498 },
      'Nador': { lat: 35.1681, lng: -2.9335 },
      'Settat': { lat: 33.0010, lng: -7.6166 },
      'Berrechid': { lat: 33.2655, lng: -7.5875 },
      'Khemisset': { lat: 33.8240, lng: -6.0663 },
      'Larache': { lat: 35.1932, lng: -6.1557 },
      'Guelmim': { lat: 28.9880, lng: -10.0574 },
      'Taza': { lat: 34.2158, lng: -4.0088 },
      'Khénifra': { lat: 32.9340, lng: -5.6617 },
      'Ifrane': { lat: 33.5284, lng: -5.1108 }
    };
    return coordinates[cityName] || { lat: 34.020882, lng: -6.841650 };
  };

  const handleCreate = async () => {
    if (!title.trim() || !description.trim() || !location || !category) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    const validNeeds = needs.filter(need => need.title.trim() && need.quantity && need.unit.trim());
    if (validNeeds.length === 0) {
      Alert.alert('Erreur', 'Veuillez ajouter au moins un besoin');
      return;
    }

    const coords = getCityCoordinates(location);

    const newCampaign = {
      title: title.trim(),
      description: description.trim(),
      creatorId: 'u1',
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 86400000 * 30).toISOString(),
      status: 'active' as const,
      location: { latitude: coords.lat, longitude: coords.lng },
      locationName: location,
      imageUrl: selectedImage || 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1000&auto=format&fit=crop',
      needs: validNeeds.map((need, index) => ({
        id: `n${Date.now()}_${index}`,
        type: category as 'material' | 'volunteer' | 'financial',
        title: need.title.trim(),
        quantityRequired: parseInt(need.quantity),
        quantityFulfilled: 0,
        unit: need.unit.trim()
      })),
      updates: []
    };

    try {
      await addCampaign(newCampaign);
      Alert.alert('Succès', 'Campagne créée avec succès!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erreur', 'Erreur lors de la création de la campagne');
      console.error('Error creating campaign:', error);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView contentContainerStyle={{ padding: SPACING.l }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.xl }}>
          <Pressable onPress={() => navigation.goBack()} style={{ marginRight: SPACING.m }}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </Pressable>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: COLORS.text }}>
            Créer une campagne
          </Text>
        </View>

        <View style={{ marginBottom: SPACING.l }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.s }}>
            Titre de la campagne *
          </Text>
          <TextInput
            style={{
              backgroundColor: COLORS.surface,
              borderRadius: 8,
              padding: SPACING.m,
              color: COLORS.text,
            }}
            placeholder="Titre de votre campagne"
            placeholderTextColor={COLORS.textSecondary}
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View style={{ marginBottom: SPACING.l }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.s }}>
            Description *
          </Text>
          <TextInput
            style={{
              backgroundColor: COLORS.surface,
              borderRadius: 8,
              padding: SPACING.m,
              color: COLORS.text,
              height: 100,
              textAlignVertical: 'top',
            }}
            placeholder="Décrivez votre campagne..."
            placeholderTextColor={COLORS.textSecondary}
            value={description}
            onChangeText={setDescription}
            multiline
          />
        </View>

        <View style={{ marginBottom: SPACING.l }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.s }}>
            Image de la campagne
          </Text>
          <View style={{ position: 'relative' }}>
            <TouchableOpacity
              onPress={pickImage}
              activeOpacity={0.8}
              style={{
                backgroundColor: COLORS.surface,
                borderRadius: 12,
                height: 200,
                borderWidth: 2,
                borderColor: selectedImage ? COLORS.primary : COLORS.border,
                borderStyle: selectedImage ? 'solid' : 'dashed',
                overflow: 'hidden',
              }}
            >
              {selectedImage ? (
                <Image
                  source={{ uri: selectedImage }}
                  style={{ width: '100%', height: '100%' }}
                  resizeMode="cover"
                />
              ) : (
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: SPACING.m }}>
                  <View style={{ 
                    width: 64, 
                    height: 64, 
                    borderRadius: 32, 
                    backgroundColor: COLORS.primary + '15',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: SPACING.m,
                  }}>
                    <Ionicons name="image-outline" size={32} color={COLORS.primary} />
                  </View>
                  <Text style={{ color: COLORS.text, fontWeight: '600', marginBottom: SPACING.xs }}>
                    Ajouter une image
                  </Text>
                  <Text style={{ color: COLORS.textSecondary, fontSize: 12, textAlign: 'center' }}>
                    Appuyez pour sélectionner depuis la galerie
                  </Text>
                </View>
              )}
            </TouchableOpacity>
            {selectedImage && (
              <View style={{ flexDirection: 'row', gap: SPACING.s, marginTop: SPACING.s }}>
                <TouchableOpacity
                  onPress={pickImage}
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: COLORS.background,
                    padding: SPACING.s,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: COLORS.border,
                  }}
                >
                  <Ionicons name="image-outline" size={18} color={COLORS.text} />
                  <Text style={{ color: COLORS.text, marginLeft: SPACING.xs, fontSize: 12, fontWeight: '500' }}>
                    Changer
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={takePhoto}
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: COLORS.background,
                    padding: SPACING.s,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: COLORS.border,
                  }}
                >
                  <Ionicons name="camera-outline" size={18} color={COLORS.text} />
                  <Text style={{ color: COLORS.text, marginLeft: SPACING.xs, fontSize: 12, fontWeight: '500' }}>
                    Photo
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setSelectedImage(null)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: COLORS.error + '15',
                    padding: SPACING.s,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: COLORS.error,
                  }}
                >
                  <Ionicons name="trash-outline" size={18} color={COLORS.error} />
                  <Text style={{ color: COLORS.error, marginLeft: SPACING.xs, fontSize: 12, fontWeight: '500' }}>
                    Supprimer
                  </Text>
                </TouchableOpacity>
              </View>
            )}
            {!selectedImage && (
              <TouchableOpacity
                onPress={takePhoto}
                style={{
                  marginTop: SPACING.s,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: COLORS.background,
                  padding: SPACING.s,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: COLORS.border,
                }}
              >
                <Ionicons name="camera" size={18} color={COLORS.primary} />
                <Text style={{ color: COLORS.primary, marginLeft: SPACING.xs, fontSize: 12, fontWeight: '500' }}>
                  Prendre une photo
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={{ marginBottom: SPACING.l }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.s }}>
            Catégorie *
          </Text>
          <TouchableOpacity
            onPress={() => setShowCategoryPicker(true)}
            style={{
              backgroundColor: COLORS.surface,
              borderRadius: 8,
              padding: SPACING.m,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text style={{ color: category ? COLORS.text : COLORS.textSecondary }}>
              {category ? CATEGORIES.find(c => c.value === category)?.label : 'Sélectionner une catégorie'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        <View style={{ marginBottom: SPACING.l }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.s }}>
            Ville *
          </Text>
          <TouchableOpacity
            onPress={() => setShowLocationPicker(true)}
            style={{
              backgroundColor: COLORS.surface,
              borderRadius: 8,
              padding: SPACING.m,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text style={{ color: location ? COLORS.text : COLORS.textSecondary }}>
              {location || 'Sélectionner une ville'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        <View style={{ marginBottom: SPACING.l }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: SPACING.m }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.text }}>
              Besoins spécifiques *
            </Text>
            <TouchableOpacity
              onPress={addNeed}
              style={{
                backgroundColor: COLORS.primary,
                borderRadius: 20,
                paddingHorizontal: SPACING.m,
                paddingVertical: SPACING.s,
              }}
            >
              <Ionicons name="add" size={20} color="white" />
            </TouchableOpacity>
          </View>

          {needs.map((need, index) => (
            <View key={index} style={{ marginBottom: SPACING.m }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.s }}>
                <Text style={{ fontSize: 14, color: COLORS.textSecondary, flex: 1 }}>
                  Besoin {index + 1}
                </Text>
                {needs.length > 1 && (
                  <TouchableOpacity onPress={() => removeNeed(index)}>
                    <Ionicons name="trash-outline" size={20} color={COLORS.error} />
                  </TouchableOpacity>
                )}
              </View>
              <View style={{ flexDirection: 'row', marginBottom: SPACING.s }}>
                <TextInput
                  style={{
                    flex: 1,
                    backgroundColor: COLORS.surface,
                    borderRadius: 8,
                    padding: SPACING.m,
                    color: COLORS.text,
                    marginRight: SPACING.s,
                  }}
                  placeholder="Nom de l'article"
                  placeholderTextColor={COLORS.textSecondary}
                  value={need.title}
                  onChangeText={(value) => updateNeed(index, 'title', value)}
                />
                <TextInput
                  style={{
                    width: 80,
                    backgroundColor: COLORS.surface,
                    borderRadius: 8,
                    padding: SPACING.m,
                    color: COLORS.text,
                    marginRight: SPACING.s,
                  }}
                  placeholder="Qté"
                  placeholderTextColor={COLORS.textSecondary}
                  value={need.quantity}
                  onChangeText={(value) => updateNeed(index, 'quantity', value)}
                  keyboardType="numeric"
                />
                <TextInput
                  style={{
                    width: 80,
                    backgroundColor: COLORS.surface,
                    borderRadius: 8,
                    padding: SPACING.m,
                    color: COLORS.text,
                  }}
                  placeholder="Unité"
                  placeholderTextColor={COLORS.textSecondary}
                  value={need.unit}
                  onChangeText={(value) => updateNeed(index, 'unit', value)}
                />
              </View>
            </View>
          ))}
        </View>

        <Pressable
          onPress={handleCreate}
          style={{
            backgroundColor: COLORS.primary,
            paddingVertical: SPACING.l,
            borderRadius: 8,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>
            Créer la campagne
          </Text>
        </Pressable>

        {/* Category Picker Modal */}
        <Modal visible={showCategoryPicker} transparent animationType="slide">
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
            <View style={{ backgroundColor: COLORS.background, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: SPACING.l }}>
              <Text style={{ fontSize: 18, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.l }}>
                Sélectionner une catégorie
              </Text>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat.value}
                  onPress={() => {
                    setCategory(cat.value);
                    setShowCategoryPicker(false);
                  }}
                  style={{
                    padding: SPACING.m,
                    borderBottomWidth: 1,
                    borderBottomColor: COLORS.border,
                  }}
                >
                  <Text style={{ fontSize: 16, color: COLORS.text }}>{cat.label}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                onPress={() => setShowCategoryPicker(false)}
                style={{ padding: SPACING.m, marginTop: SPACING.m }}
              >
                <Text style={{ fontSize: 16, color: COLORS.primary, textAlign: 'center' }}>Annuler</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Location Picker Modal */}
        <Modal visible={showLocationPicker} transparent animationType="slide">
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
            <View style={{ backgroundColor: COLORS.background, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: SPACING.l }}>
              <Text style={{ fontSize: 18, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.l }}>
                Sélectionner une ville
              </Text>
              <FlatList
                data={MOROCCAN_CITIES}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() => {
                      setLocation(item);
                      setShowLocationPicker(false);
                    }}
                    style={{
                      padding: SPACING.m,
                      borderBottomWidth: 1,
                      borderBottomColor: COLORS.border,
                    }}
                  >
                    <Text style={{ fontSize: 16, color: COLORS.text }}>{item}</Text>
                  </TouchableOpacity>
                )}
                style={{ maxHeight: 300 }}
              />
              <TouchableOpacity
                onPress={() => setShowLocationPicker(false)}
                style={{ padding: SPACING.m, marginTop: SPACING.m }}
              >
                <Text style={{ fontSize: 16, color: COLORS.primary, textAlign: 'center' }}>Annuler</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CreateCampaignScreen;
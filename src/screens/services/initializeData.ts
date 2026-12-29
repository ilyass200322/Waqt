import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '../services/firebase';

// This script helps initialize your Firebase database with sample data
// Run this once after setting up Firebase

export const initializeSampleData = async () => {
  try {
    console.log('Initializing sample data...');

    // Sample user
    const userRef = await addDoc(collection(db, 'users'), {
      id: 'sample-user-1',
      name: 'Ahmed Bennani',
      email: 'ahmed@example.com',
      isCreator: true,
      avatar: 'https://i.pravatar.cc/150?u=sample-user-1'
    });
    console.log('Sample user created:', userRef.id);

    // Sample campaigns
    const campaigns = [
      {
        title: 'Iftar Solidaire - Quartier Hassan',
        description: 'Distribution de paniers repas pour les familles nécessiteuses du quartier durant le mois de Ramadan.',
        creatorId: userRef.id,
        startDate: Timestamp.now(),
        endDate: Timestamp.fromDate(new Date(Date.now() + 86400000 * 30)), // 30 days from now
        status: 'active',
        location: { latitude: 34.020882, longitude: -6.841650 },
        locationName: 'Place Hassan',
        imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1000&auto=format&fit=crop',
        needs: [
          {
            id: 'need-1',
            type: 'material',
            title: 'Paniers Repas',
            quantityRequired: 100,
            quantityFulfilled: 45,
            unit: 'paniers'
          },
          {
            id: 'need-2',
            type: 'volunteer',
            title: 'Distributeurs',
            quantityRequired: 10,
            quantityFulfilled: 3,
            unit: 'personnes'
          }
        ],
        updates: [
          {
            id: 'update-1',
            date: Timestamp.now(),
            content: 'Début de la collecte, merci à tous !'
          }
        ]
      },
      {
        title: 'Vêtements Hiver - Atlas',
        description: 'Collecte de vêtements chauds pour les villages de l\'Atlas.',
        creatorId: userRef.id,
        startDate: Timestamp.now(),
        endDate: Timestamp.fromDate(new Date(Date.now() + 86400000 * 10)),
        status: 'active',
        location: { latitude: 31.629472, longitude: -7.981084 },
        locationName: 'Point de collecte Gueliz',
        imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop',
        needs: [
          {
            id: 'need-3',
            type: 'material',
            title: 'Manteaux',
            quantityRequired: 50,
            quantityFulfilled: 12,
            unit: 'manteaux'
          }
        ],
        updates: []
      }
    ];

    for (const campaign of campaigns) {
      const campaignRef = await addDoc(collection(db, 'campaigns'), campaign);
      console.log('Sample campaign created:', campaignRef.id);
    }

    console.log('Sample data initialization complete!');
  } catch (error) {
    console.error('Error initializing sample data:', error);
  }
};

// Uncomment the line below and run this file to initialize sample data
// initializeSampleData();
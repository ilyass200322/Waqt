
import { Campaign, User } from '../types/models';

export const MOCK_USER: User = {
    id: 'u1',
    name: 'Ahmed Bennani',
    email: 'ahmed@example.com',
    isCreator: true,
    avatar: 'https://i.pravatar.cc/150?u=u1',
};

export const MOCK_CAMPAIGNS: Campaign[] = [
    {
        id: 'c1',
        title: 'Iftar Solidaire - Quartier Hassan',
        description: 'Distribution de paniers repas pour les familles nécessiteuses du quartier durant le mois de Ramadan.',
        creatorId: 'u1',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000 * 30).toISOString(),
        status: 'active',
        location: { latitude: 34.020882, longitude: -6.841650 }, // Rabat approx center
        locationName: 'Place Hassan',
        imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1000&auto=format&fit=crop',
        needs: [
            { id: 'n1', type: 'material', title: 'Paniers Repas', quantityRequired: 100, quantityFulfilled: 45, unit: 'paniers' },
            { id: 'n2', type: 'volunteer', title: 'Distributeurs', quantityRequired: 10, quantityFulfilled: 3, unit: 'personnes' },
        ],
        updates: [
            { id: 'up1', date: new Date().toISOString(), content: 'Début de la collecte, merci à tous !' }
        ]
    },
    {
        id: 'c2',
        title: 'Vêtements Hiver - Atlas',
        description: 'Collecte de vêtements chauds pour les villages de l\'Atlas.',
        creatorId: 'u2',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000 * 10).toISOString(),
        status: 'active',
        location: { latitude: 31.629472, longitude: -7.981084 }, // Marrakech/Atlas direction
        locationName: 'Point de collecte Gueliz',
        imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop',
        needs: [
            { id: 'n3', type: 'material', title: 'Manteaux', quantityRequired: 50, quantityFulfilled: 12, unit: 'manteaux' },
        ],
        updates: []
    }
];

export const fakeLogin = async (email: string): Promise<User> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_USER), 1000));
};

export const fetchCampaigns = async (): Promise<Campaign[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_CAMPAIGNS), 500));
};

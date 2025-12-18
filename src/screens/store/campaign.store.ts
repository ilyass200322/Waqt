
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Campaign, Engagement } from '../types/models';
import { fetchCampaigns, addCampaign as firebaseAddCampaign, addEngagement, fetchUserEngagements } from '../services/firebaseApi';

interface CampaignState {
    campaigns: Campaign[];
    myEngagements: Engagement[];
    isLoading: boolean;
    isInitialized: boolean;
    loadCampaigns: () => Promise<void>;
    addCampaign: (campaign: Omit<Campaign, 'id'>) => Promise<void>;
    engage: (engagement: Omit<Engagement, 'id'>) => Promise<void>;
    loadUserEngagements: (userId: string) => Promise<void>;
    initializeStore: () => Promise<void>;
}

export const useCampaignStore = create<CampaignState>()(
    persist(
        (set, get) => ({
            campaigns: [],
            myEngagements: [],
            isLoading: false,
            isInitialized: false,
            loadCampaigns: async () => {
                set({ isLoading: true });
                try {
                    const data = await fetchCampaigns();
                    set({ campaigns: data, isLoading: false });
                } catch (error) {
                    console.error('Error loading campaigns:', error);
                    set({ isLoading: false });
                }
            },
            addCampaign: async (campaign) => {
                try {
                    const campaignId = await firebaseAddCampaign(campaign);
                    const newCampaign: Campaign = { ...campaign, id: campaignId };
                    set((state) => ({ campaigns: [newCampaign, ...state.campaigns] }));
                } catch (error) {
                    console.error('Error adding campaign:', error);
                    throw error;
                }
            },
            engage: async (engagement) => {
                try {
                    const engagementId = await addEngagement(engagement);
                    const newEngagement: Engagement = { ...engagement, id: engagementId };

                    // Update local campaign progress
                    set((state) => {
                        const updatedCampaigns = state.campaigns.map((c) => {
                            if (c.id === engagement.campaignId) {
                                const updatedNeeds = c.needs.map((n) => {
                                    if (n.id === engagement.needId) {
                                        return { ...n, quantityFulfilled: n.quantityFulfilled + engagement.quantity };
                                    }
                                    return n;
                                });
                                return { ...c, needs: updatedNeeds };
                            }
                            return c;
                        });
                        return {
                            campaigns: updatedCampaigns,
                            myEngagements: [...state.myEngagements, newEngagement]
                        };
                    });
                } catch (error) {
                    console.error('Error adding engagement:', error);
                    throw error;
                }
            },
            loadUserEngagements: async (userId) => {
                try {
                    const engagements = await fetchUserEngagements(userId);
                    set({ myEngagements: engagements });
                } catch (error) {
                    console.error('Error loading user engagements:', error);
                }
            },
            initializeStore: async () => {
                if (get().isInitialized) return;

                try {
                    await get().loadCampaigns();
                    set({ isInitialized: true });
                } catch (error) {
                    console.error('Error initializing campaign store:', error);
                    set({ isInitialized: true }); // Mark as initialized even on error
                }
            },
        }),
        {
            name: 'campaign-storage',
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({
                campaigns: state.campaigns,
                myEngagements: state.myEngagements,
                isInitialized: state.isInitialized
            }),
        }
    )
);

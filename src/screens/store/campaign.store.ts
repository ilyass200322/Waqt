
import { create } from 'zustand';
import { Campaign, Engagement } from '../types/models';
import { fetchCampaigns, MOCK_CAMPAIGNS } from '../services/fakeApi';

interface CampaignState {
    campaigns: Campaign[];
    myEngagements: Engagement[];
    loadCampaigns: () => Promise<void>;
    addCampaign: (campaign: Campaign) => void;
    engage: (engagement: Engagement) => void;
}

export const useCampaignStore = create<CampaignState>((set, get) => ({
    campaigns: [],
    myEngagements: [],
    loadCampaigns: async () => {
        // Simulate loading
        const data = await fetchCampaigns();
        set({ campaigns: data });
    },
    addCampaign: (campaign) => set((state) => ({ campaigns: [campaign, ...state.campaigns] })),
    engage: (engagement) => {
        set((state) => {
            // Update local campaign progress locally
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
                myEngagements: [...state.myEngagements, engagement]
            };
        });
    },
}));

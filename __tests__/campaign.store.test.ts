import { MOCK_CAMPAIGNS } from '../src/screens/services/fakeApi';
import { useCampaignStore } from '../src/screens/store/campaign.store';

const initial = useCampaignStore.getState();

beforeEach(() => useCampaignStore.setState(initial, true));

it('loads campaigns', async () => {
  await useCampaignStore.getState().loadCampaigns();
  expect(useCampaignStore.getState().campaigns).toHaveLength(MOCK_CAMPAIGNS.length);
});

it('adds a campaign at the top of the list', () => {
  useCampaignStore.setState({ campaigns: [MOCK_CAMPAIGNS[0]] });
  useCampaignStore.getState().addCampaign(MOCK_CAMPAIGNS[1]);
  expect(useCampaignStore.getState().campaigns[0].id).toBe(MOCK_CAMPAIGNS[1].id);
});

it('records an engagement and updates only the targeted need', () => {
  useCampaignStore.setState({ campaigns: MOCK_CAMPAIGNS });
  useCampaignStore.getState().engage({
    id: 'e1', campaignId: 'c1', userId: 'u1', needId: 'n1',
    quantity: 5, date: new Date().toISOString(), status: 'pending',
  });
  const state = useCampaignStore.getState();
  expect(state.campaigns[0].needs[0].quantityFulfilled).toBe(50);
  expect(state.campaigns[0].needs[1].quantityFulfilled).toBe(3);
  expect(state.myEngagements).toHaveLength(1);
});

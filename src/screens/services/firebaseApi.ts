import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile
} from 'firebase/auth';
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { auth, db, isFirebaseReady, isDevelopment } from './firebase';
import { User, Campaign, Engagement, CampaignNeed, CampaignUpdate } from '../types/models';
import { MOCK_USER, MOCK_CAMPAIGNS } from './fakeApi';

// Authentication functions
export const firebaseLogin = async (email: string, password: string): Promise<User> => {
  if (isDevelopment) {
    console.log('🔧 Development mode: Using mock login');
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return MOCK_USER;
  }

  if (!isFirebaseReady) {
    throw new Error('Firebase not configured');
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;

    // Get user data from Firestore
    const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
    if (userDoc.exists()) {
      return userDoc.data() as User;
    } else {
      // Create user profile if it doesn't exist
      const newUser: User = {
        id: firebaseUser.uid,
        name: firebaseUser.displayName || email.split('@')[0],
        email: firebaseUser.email || email,
        isCreator: true,
        avatar: firebaseUser.photoURL || undefined
      };

      await addDoc(collection(db, 'users'), newUser);
      return newUser;
    }
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

export const firebaseRegister = async (email: string, password: string, name: string): Promise<User> => {
  if (isDevelopment) {
    console.log('🔧 Development mode: Using mock registration');
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { ...MOCK_USER, name, email };
  }

  if (!isFirebaseReady) {
    throw new Error('Firebase not configured');
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;

    // Update display name
    await updateProfile(firebaseUser, { displayName: name });

    // Create user profile in Firestore
    const newUser: User = {
      id: firebaseUser.uid,
      name: name,
      email: email,
      isCreator: true,
      avatar: firebaseUser.photoURL || undefined
    };

    await addDoc(collection(db, 'users'), newUser);
    return newUser;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

export const firebaseLogout = async (): Promise<void> => {
  if (isDevelopment) {
    console.log('🔧 Development mode: Mock logout');
    return;
  }

  if (!isFirebaseReady) {
    throw new Error('Firebase not configured');
  }

  try {
    await signOut(auth);
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};

export const getCurrentUser = (): Promise<User | null> => {
  if (isDevelopment) {
    console.log('🔧 Development mode: Returning mock user');
    return Promise.resolve(MOCK_USER);
  }

  if (!isFirebaseReady) {
    throw new Error('Firebase not configured');
  }

  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      unsubscribe();
      if (firebaseUser) {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          resolve(userDoc.data() as User);
        } else {
          resolve(null);
        }
      } else {
        resolve(null);
      }
    });
  });
};

// Campaign functions
export const fetchCampaigns = async (): Promise<Campaign[]> => {
  if (isDevelopment) {
    console.log('🔧 Development mode: Using mock campaigns');
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_CAMPAIGNS;
  }

  if (!isFirebaseReady) {
    throw new Error('Firebase not configured');
  }

  try {
    const campaignsQuery = query(collection(db, 'campaigns'), orderBy('startDate', 'desc'));
    const querySnapshot = await getDocs(campaignsQuery);

    const campaigns: Campaign[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      campaigns.push({
        ...data,
        id: doc.id,
        startDate: data.startDate?.toDate?.()?.toISOString() || data.startDate,
        endDate: data.endDate?.toDate?.()?.toISOString() || data.endDate,
        updates: data.updates?.map((update: any) => ({
          ...update,
          date: update.date?.toDate?.()?.toISOString() || update.date
        })) || []
      } as Campaign);
    });

    return campaigns;
  } catch (error) {
    console.error('Error fetching campaigns:', error);
    throw error;
  }
};

export const addCampaign = async (campaign: Omit<Campaign, 'id'>): Promise<string> => {
  if (isDevelopment) {
    console.log('🔧 Development mode: Mock campaign creation');
    await new Promise(resolve => setTimeout(resolve, 500));
    return `c${Date.now()}`;
  }

  if (!isFirebaseReady) {
    throw new Error('Firebase not configured');
  }

  try {
    const docRef = await addDoc(collection(db, 'campaigns'), {
      ...campaign,
      startDate: Timestamp.fromDate(new Date(campaign.startDate)),
      endDate: Timestamp.fromDate(new Date(campaign.endDate)),
      updates: campaign.updates.map(update => ({
        ...update,
        date: Timestamp.fromDate(new Date(update.date))
      }))
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding campaign:', error);
    throw error;
  }
};

export const updateCampaign = async (campaignId: string, updates: Partial<Campaign>): Promise<void> => {
  try {
    const campaignRef = doc(db, 'campaigns', campaignId);
    await updateDoc(campaignRef, {
      ...updates,
      ...(updates.startDate && { startDate: Timestamp.fromDate(new Date(updates.startDate)) }),
      ...(updates.endDate && { endDate: Timestamp.fromDate(new Date(updates.endDate)) }),
      ...(updates.updates && {
        updates: updates.updates.map(update => ({
          ...update,
          date: Timestamp.fromDate(new Date(update.date))
        }))
      })
    });
  } catch (error) {
    console.error('Error updating campaign:', error);
    throw error;
  }
};

// Engagement functions
export const addEngagement = async (engagement: Omit<Engagement, 'id'>): Promise<string> => {
  if (!isFirebaseReady) {
    console.log('Firebase not configured, using mock engagement');
    await new Promise(resolve => setTimeout(resolve, 300));
    return `e${Date.now()}`;
  }

  try {
    const docRef = await addDoc(collection(db, 'engagements'), {
      ...engagement,
      date: Timestamp.fromDate(new Date(engagement.date))
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding engagement:', error);
    throw error;
  }
};

export const fetchUserEngagements = async (userId: string): Promise<Engagement[]> => {
  if (!isFirebaseReady) {
    console.log('Firebase not configured, returning empty engagements');
    return [];
  }

  try {
    const engagementsQuery = query(
      collection(db, 'engagements'),
      where('userId', '==', userId),
      orderBy('date', 'desc')
    );
    const querySnapshot = await getDocs(engagementsQuery);

    const engagements: Engagement[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      engagements.push({
        ...data,
        id: doc.id,
        date: data.date?.toDate?.()?.toISOString() || data.date
      } as Engagement);
    });

    return engagements;
  } catch (error) {
    console.error('Error fetching user engagements:', error);
    throw error;
  }
};

// User functions
export const updateUserProfile = async (userId: string, updates: Partial<User>): Promise<void> => {
  if (!isFirebaseReady) {
    console.log('Firebase not configured, mock profile update');
    return;
  }

  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, updates);
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};
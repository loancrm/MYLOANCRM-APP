import AsyncStorage from "@react-native-async-storage/async-storage";
import { DrawerActions, useNavigation, useNavigationContainerRef, useNavigationState, useRoute } from '@react-navigation/native';
import { jwtDecode } from "jwt-decode";
import React, { ReactNode, useEffect, useMemo, useState } from 'react';
import {
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { Appbar } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomNavigationComponent from '../components/bottomTabs/bottomTabs';
import { showSnackbar } from "../features/snackBar/slice";
import { getSubs, resetSubs } from '../features/subscriptions/slice';
import { useAppDispatch, useAppSelector } from '../hooks/hook';
import SubscriptionScreen from '../screens/authenticated/subscription/noSubscription';
import { logout } from "../store/authActions";
import { RootState } from '../store/store';
import DashboardShimmer from "../ui/DashboardShimmer";
import HeaderBar from "./header";
import NotificationPopover from "./NotificationPopover";
import { useSmartBack } from "./useSmartBack";

type Props = {
  children: ReactNode;
  title?: string;
  breadcrumbs?: { label: string; onPress?: () => void }[];
};

export default function AuthenticatedLayout({ children, title, breadcrumbs }: Props) {
  const dispatch = useAppDispatch();
  const { activeSubscription, loading, activeSubscriptionError } = useAppSelector(
    (state: RootState) => state?.subscription
  );
const insets = useSafeAreaInsets();

  const route = useRoute();
  const navigation: any = useNavigation();
  const navigationRef = useNavigationContainerRef();
  
  // Function to open drawer
  const openDrawer = React.useCallback(() => {
    try {
      console.log('=== Attempting to open drawer ===');
      console.log('Current navigation:', navigation);
      console.log('Navigation ref:', navigationRef);
      
      // Check navigation state to understand the hierarchy
      const state = navigation.getState?.();
      console.log('Navigation state:', state);
      console.log('State type:', state?.type);
      
      // Try multiple approaches to get the drawer navigator
      let drawerNav = null;
      
      // Approach 1: Get parent with 'drawer' type
      if (navigation.getParent) {
        drawerNav = navigation.getParent('drawer');
        console.log('getParent("drawer"):', drawerNav);
      }
      
      // Approach 2: Get any parent
      if (!drawerNav && navigation.getParent) {
        const parent = navigation.getParent();
        console.log('getParent():', parent);
        // Check if parent is drawer type
        const parentState = parent?.getState?.();
        if (parentState?.type === 'drawer') {
          drawerNav = parent;
        }
      }
      
      // Approach 3: Check if current navigation is the drawer
      if (state?.type === 'drawer') {
        drawerNav = navigation;
        console.log('Current navigation is drawer');
      }
      
      // Approach 4: Use navigation ref to find drawer
      if (!drawerNav && navigationRef) {
        const rootState = navigationRef.getRootState();
        console.log('Root state:', rootState);
        // Try to find drawer in the navigation tree
        const findDrawer = (navState: any): any => {
          if (navState?.type === 'drawer') {
            return navState;
          }
          if (navState?.routes) {
            for (const route of navState.routes) {
              const found = findDrawer(route.state);
              if (found) return found;
            }
          }
          return null;
        };
        const drawerState = findDrawer(rootState);
        console.log('Found drawer state:', drawerState);
      }
      
      // Try to open drawer
      if (drawerNav && drawerNav.dispatch) {
        console.log('✅ Dispatching DrawerActions.openDrawer() via drawerNav');
        drawerNav.dispatch(DrawerActions.openDrawer());
      } else if (navigation.dispatch) {
        console.log('⚠️ Using current navigation to dispatch (may not work)');
        navigation.dispatch(DrawerActions.openDrawer());
      } else {
        console.error('❌ No way to dispatch drawer action');
      }
    } catch (error) {
      console.error('❌ Error opening drawer:', error);
    }
  }, [navigation, navigationRef]);

  useSmartBack();

  const isFirst = useNavigationState(state => state.index === 0);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (!isFirst) {
          navigation.goBack();
          return true;
        }
        return false;
      }
    );

    return () => backHandler.remove();
  }, [isFirst]);

  const [userData, setUserData] = useState<any>({});
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const fetchAccountId = async () => {
      try {
        const token: any = await AsyncStorage.getItem("token");
        if (!token) return;

        const decodedToken: any = jwtDecode(token);
        setUserData(decodedToken?.user);
      } catch (error) {
        console.log("Error decoding token:", error);
      }
    };

    fetchAccountId();
  }, []);

  let showScreens = useMemo(() => {
    return activeSubscription?.status === 'Active';
  }, [activeSubscription?.status]);

  const getActiveSub = async () => {
    const tkn: any = await AsyncStorage.getItem('token');
    const decodedToken: any = jwtDecode(tkn);
    const accountId = decodedToken?.user?.accountId || '';

    dispatch(getSubs(accountId));
  };

  useEffect(() => {
    if (!activeSubscription) {
      getActiveSub();
    }
  }, []);

  useEffect(() => {

    if (activeSubscriptionError?.message) {
      dispatch(resetSubs())
      dispatch(showSnackbar({message:'session expired',type:'error'}))
      dispatch(logout())

    }

  },[activeSubscriptionError])

  console.log('activeSubscriptionError',activeSubscriptionError);
  

  const keyboardVerticalOffset = Platform.OS === 'ios' ? 60 : 0;

return (
  <SafeAreaView style={styles.safeArea}>
    <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

    {/* HEADER ALWAYS FIXED */}
    <Appbar.Header style={styles.header}>
      <View style={{ width: '100%' }}>
        <HeaderBar
          handler={openDrawer}
          showScreens={showScreens}
          onNotificationPress={() => setShowNotifications(true)}
        />
      </View>
    </Appbar.Header>

    {/* MAIN + KEYBOARD HANDLING */}
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
    >
      <View style={styles.content}>

        {loading ? (
          <DashboardShimmer />
        ) : activeSubscription?.status === 'Active' ? (
          <View style={styles.contentInner}>
            {children}
          </View>
        ) : activeSubscriptionError?.message === 'noPlan' ? (
          <SubscriptionScreen />
        ) : (
          <DashboardShimmer />
        )}

      </View>
    </KeyboardAvoidingView>

    {/* BOTTOM NAV FIX — ALWAYS FIXED & OUTSIDE KAV */}
   <View style={[styles.bottomWrapper, { paddingBottom: insets.bottom }]}>
  {activeSubscription ? (
    <BottomNavigationComponent />
  ) : (
    <View style={styles.footer}>
      <Text style={styles.footerText}>My Loan CRM</Text>
    </View>
  )}
</View>

    {/* NOTIFICATION POPOVER - Rendered at root level */}
    {showNotifications && (
      <NotificationPopover onClose={() => setShowNotifications(false)} />
    )}
  </SafeAreaView>
);

}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  container: {
    flex: 1,
  
  },
  bottomWrapper: {
  backgroundColor: '#fff',
}
,
  header: {
    height: 60,
    backgroundColor: '#E4E4E7',
    elevation: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 100,
  },

  /** 🔥 FIXED FLEX LAYOUT HERE */
  content: {
    flex: 1,               // <-- Main fix
  },
  contentInner: {
    flex: 1,
   
  
     
    
    // <-- Leaves space for bottom nav
  },

  footer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  footerText: {
    fontSize: 18,
  },
});

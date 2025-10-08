import { useAuth } from '@/context/AuthContext';

import { usePermissions } from '@/context/PermissionContext';

import { router, usePathname } from 'expo-router';

import { useEffect, useRef } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Index() {
  const { user, loading } = useAuth();
  const { allPermissionsGranted, loading: permissionLoading } = usePermissions();
  const pathname = usePathname();
  const hasRedirected = useRef(false);

  useEffect(() => {
    const checkFirstTimeUser = async () => {
      if (loading || permissionLoading) return;
      if (hasRedirected.current) return;
      if (pathname !== '/') return;

      try {
        const hasVisitedPermissions = await AsyncStorage.getItem('has_visited_permissions');
        const hasVisitedAuth = await AsyncStorage.getItem('has_visited_auth');

        if (user) {
          hasRedirected.current = true;
          router.replace('/(tabs)/properties');
        }
        else if (hasVisitedPermissions !== 'true') {
          hasRedirected.current = true;
          router.replace('/permissions');
        } else if (hasVisitedAuth !== 'true') {
          hasRedirected.current = true;
          router.replace('/auth');
        } else {
          hasRedirected.current = true;
          router.replace('/(tabs)/properties');
        }
      } catch {
        hasRedirected.current = true;
        router.replace('/permissions');
      }
    };

    checkFirstTimeUser();
  }, [user, loading, permissionLoading, allPermissionsGranted, pathname]);

  useEffect(() => {
    hasRedirected.current = false;
  }, [pathname]);

  return null;
}
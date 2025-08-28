import { AuthProvider } from '../src/contexts/AuthContext';
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <AuthProvider>
  <Stack screenOptions={{ headerShown: false }} initialRouteName='_index' />
  </AuthProvider>
     );
}

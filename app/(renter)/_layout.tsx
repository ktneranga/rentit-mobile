import { Stack } from 'expo-router';

export default function RenterLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="vehicle/[id]"
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="booking/[id]"
        options={{ animation: 'slide_from_right' }}
      />
    </Stack>
  );
}

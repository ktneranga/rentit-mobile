import { Stack } from 'expo-router';

export default function OwnerLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="vehicle/add"
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="vehicle/[id]"
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="subscription/index"
        options={{ animation: 'slide_from_bottom' }}
      />
    </Stack>
  );
}

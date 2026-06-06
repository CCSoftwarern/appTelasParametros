import { Stack } from 'expo-router';

export default function StackLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerTitle: "Início" }} />
      <Stack.Screen name="/user/[id]" options={{ headerShown: false }} />
    </Stack>
  );
}
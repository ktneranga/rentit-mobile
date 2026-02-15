import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER: 'user_data',
  ONBOARDED: 'has_onboarded',
};

export async function getStoredUser(): Promise<string | null> {
  return AsyncStorage.getItem(KEYS.USER);
}

export async function storeUser(userData: string): Promise<void> {
  await AsyncStorage.setItem(KEYS.USER, userData);
}

export async function removeUser(): Promise<void> {
  await AsyncStorage.removeItem(KEYS.USER);
}

export async function getStoredToken(): Promise<string | null> {
  return AsyncStorage.getItem(KEYS.AUTH_TOKEN);
}

export async function storeToken(token: string): Promise<void> {
  await AsyncStorage.setItem(KEYS.AUTH_TOKEN, token);
}

export async function removeToken(): Promise<void> {
  await AsyncStorage.removeItem(KEYS.AUTH_TOKEN);
}

export async function clearAll(): Promise<void> {
  await AsyncStorage.multiRemove([KEYS.AUTH_TOKEN, KEYS.USER]);
}

export { KEYS };

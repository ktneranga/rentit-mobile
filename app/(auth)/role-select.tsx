import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@/store/authStore';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius, Shadows } from '@/constants/theme';

export default function RoleSelectScreen() {
  const { login, phoneNumber } = useAuthStore();

  const handleSelect = async (role: 'renter' | 'owner') => {
    // Mock: create user and login
    await login({
      id: `user_${Date.now()}`,
      phone: phoneNumber || '+94771234567',
      name: role === 'renter' ? 'Kasun Perera' : 'Amara Silva',
      role,
    });

    if (role === 'owner') {
      router.replace('/(owner)/(tabs)');
    } else {
      router.replace('/(renter)/(tabs)');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>How will you use RentIt?</Text>
        <Text style={styles.subtitle}>
          You can always switch between roles later
        </Text>

        <View style={styles.cards}>
          <TouchableOpacity
            style={styles.roleCard}
            onPress={() => handleSelect('renter')}
            activeOpacity={0.7}
          >
            <View style={styles.iconCircle}>
              <Ionicons name="search" size={32} color={Colors.accent} />
            </View>
            <Text style={styles.roleTitle}>I want to rent</Text>
            <Text style={styles.roleDesc}>
              Find and book vehicles near you from verified owners
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.roleCard}
            onPress={() => handleSelect('owner')}
            activeOpacity={0.7}
          >
            <View style={styles.iconCircle}>
              <Ionicons name="car" size={32} color={Colors.accent} />
            </View>
            <Text style={styles.roleTitle}>I want to list vehicles</Text>
            <Text style={styles.roleDesc}>
              Rent out your vehicles and earn money from your garage
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xxl,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.white,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.gray[400],
    textAlign: 'center',
    marginBottom: Spacing.huge,
  },
  cards: {
    gap: Spacing.lg,
  },
  roleCard: {
    backgroundColor: Colors.primaryLight,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xxl,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
    ...Shadows.md,
  },
  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  roleTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.white,
    marginBottom: Spacing.sm,
  },
  roleDesc: {
    fontSize: FontSize.md,
    color: Colors.gray[400],
    textAlign: 'center',
    lineHeight: 20,
  },
});

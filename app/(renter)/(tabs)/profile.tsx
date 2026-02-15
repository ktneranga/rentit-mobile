import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@/store/authStore';
import Avatar from '@/components/ui/Avatar';
import Card from '@/components/ui/Card';
import { formatPhone } from '@/utils/formatters';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius } from '@/constants/theme';

export default function RenterProfileScreen() {
  const { user, logout, setRole } = useAuthStore();

  const handleSwitchRole = () => {
    Alert.alert('Switch to Owner', 'You will be redirected to the owner dashboard.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Switch',
        onPress: () => {
          setRole('owner');
          router.replace('/(owner)/(tabs)');
        },
      },
    ]);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/(auth)/welcome');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.screenTitle}>Profile</Text>

      {/* User Info */}
      <Card style={styles.userCard}>
        <Avatar name={user?.name || 'User'} size={64} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user?.name || 'User'}</Text>
          <Text style={styles.userPhone}>
            {formatPhone(user?.phone || '+94771234567')}
          </Text>
          <Text style={styles.userRole}>Renter</Text>
        </View>
      </Card>

      {/* Menu Items */}
      <View style={styles.menu}>
        <MenuItem
          icon="person-outline"
          label="Edit Profile"
          onPress={() => Alert.alert('Coming Soon', 'Profile editing will be available soon.')}
        />
        <MenuItem
          icon="swap-horizontal"
          label="Switch to Owner Mode"
          onPress={handleSwitchRole}
          accent
        />
        <MenuItem
          icon="help-circle-outline"
          label="Help & Support"
          onPress={() => Alert.alert('Help', 'Contact us at support@rentit.lk')}
        />
        <MenuItem
          icon="information-circle-outline"
          label="About RentIt"
          onPress={() => Alert.alert('RentIt', 'Version 1.0.0\nFind your perfect ride nearby.')}
        />
        <MenuItem
          icon="log-out-outline"
          label="Logout"
          onPress={handleLogout}
          destructive
        />
      </View>
    </SafeAreaView>
  );
}

function MenuItem({
  icon,
  label,
  onPress,
  accent = false,
  destructive = false,
}: {
  icon: string;
  label: string;
  onPress: () => void;
  accent?: boolean;
  destructive?: boolean;
}) {
  const iconColor = destructive
    ? Colors.error
    : accent
    ? Colors.accent
    : Colors.gray[700];

  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <Ionicons name={icon as any} size={22} color={iconColor} />
      <Text
        style={[
          styles.menuLabel,
          destructive && { color: Colors.error },
          accent && { color: Colors.accent },
        ]}
      >
        {label}
      </Text>
      <Ionicons name="chevron-forward" size={18} color={Colors.gray[400]} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  screenTitle: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    gap: Spacing.lg,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  userPhone: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  userRole: {
    fontSize: FontSize.sm,
    color: Colors.accent,
    fontWeight: FontWeight.semibold,
    marginTop: 2,
  },
  menu: {
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  menuLabel: {
    flex: 1,
    fontSize: FontSize.lg,
    color: Colors.text,
  },
});

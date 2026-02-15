import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@/store/authStore';
import { useVehicleStore } from '@/store/vehicleStore';
import { useBookingStore } from '@/store/bookingStore';
import Card from '@/components/ui/Card';
import BookingCard from '@/components/booking/BookingCard';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius } from '@/constants/theme';

export default function OwnerDashboard() {
  const user = useAuthStore((s) => s.user);
  // const vehicles = useVehicleStore((s) => s.getOwnerVehicles(user?.id || 'u2'));
  // const bookings = useBookingStore((s) => s.getOwnerBookings(user?.id || 'u2'));

  const userId = user?.id;

  const allVehicles = useVehicleStore((s) => s.vehicles);
  const allBookings = useBookingStore((s) => s.bookings);

  const vehicles = userId ? allVehicles.filter((v) => v.ownerId === userId) : [];
  const bookings = userId ? allBookings.filter((b) => b.ownerId === userId) : [];


  const activeListings = vehicles.filter((v) => v.isAvailable).length;
  const pendingBookings = bookings.filter((b) => b.status === 'pending');
  const monthBookings = bookings.filter((b) => {
    const d = new Date(b.createdAt);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello,</Text>
            <Text style={styles.name}>{user?.name || 'Owner'}</Text>
          </View>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => router.push('/(owner)/vehicle/add')}
          >
            <Ionicons name="add" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <StatCard
            icon="car"
            label="Listings"
            value={vehicles.length.toString()}
            subtitle={`${activeListings} active`}
            color={Colors.accent}
          />
          <StatCard
            icon="time"
            label="Pending"
            value={pendingBookings.length.toString()}
            subtitle="requests"
            color={Colors.status.pending}
          />
          <StatCard
            icon="trending-up"
            label="This Month"
            value={monthBookings.length.toString()}
            subtitle="bookings"
            color={Colors.info}
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsRow}>
            <QuickAction
              icon="add-circle"
              label="Add Vehicle"
              onPress={() => router.push('/(owner)/vehicle/add')}
            />
            <QuickAction
              icon="diamond"
              label="Subscription"
              onPress={() => router.push('/(owner)/subscription')}
            />
            <QuickAction
              icon="stats-chart"
              label="My Vehicles"
              onPress={() => router.push('/(owner)/(tabs)/vehicles')}
            />
          </View>
        </View>

        {/* Recent Booking Requests */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Requests</Text>
          {pendingBookings.length > 0 ? (
            pendingBookings.slice(0, 3).map((b) => (
              <View key={b.id} style={styles.bookingWrapper}>
                <BookingCard
                  booking={b}
                  onPress={() => router.push('/(owner)/(tabs)/bookings')}
                  showRenter
                />
              </View>
            ))
          ) : (
            <Card>
              <View style={styles.emptyState}>
                <Ionicons name="checkmark-circle" size={40} color={Colors.gray[300]} />
                <Text style={styles.emptyText}>No pending requests</Text>
              </View>
            </Card>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({
  icon,
  label,
  value,
  subtitle,
  color,
}: {
  icon: string;
  label: string;
  value: string;
  subtitle: string;
  color: string;
}) {
  return (
    <Card style={styles.statCard}>
      <Ionicons name={icon as any} size={22} color={color} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statSubtitle}>{subtitle}</Text>
    </Card>
  );
}

function QuickAction({
  icon,
  label,
  onPress,
}: {
  icon: string;
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.actionItem} onPress={onPress}>
      <View style={styles.actionIcon}>
        <Ionicons name={icon as any} size={24} color={Colors.accent} />
      </View>
      <Text style={styles.actionLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
  greeting: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  name: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  addBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  statValue: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginTop: Spacing.xs,
  },
  statLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  statSubtitle: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionItem: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  actionLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.text,
  },
  bookingWrapper: {
    marginBottom: Spacing.sm,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    gap: Spacing.sm,
  },
  emptyText: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
});

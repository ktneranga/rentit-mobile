import { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBookingStore } from '@/store/bookingStore';
import { useAuthStore } from '@/store/authStore';
import BookingCard from '@/components/booking/BookingCard';
import { Colors, FontSize, FontWeight, Spacing } from '@/constants/theme';

type Tab = 'active' | 'past';

export default function RenterBookingsScreen() {
  const [tab, setTab] = useState<Tab>('active');
    const userId = useAuthStore((s) => s.user?.id);
  const allBookings = useBookingStore((s) => s.bookings); // ✅ raw state

  const bookings = useMemo(() => {
    if (!userId) return [];
    return allBookings.filter((b) => b.renterId === userId);
  }, [allBookings, userId]);

  const filtered = useMemo(() => {
    if (tab === 'active') {
      return bookings.filter((b) =>
        ['pending', 'confirmed', 'active'].includes(b.status)
      );
    }
    return bookings.filter((b) =>
      ['completed', 'cancelled'].includes(b.status)
    );
  }, [bookings, tab]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.screenTitle}>My Bookings</Text>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, tab === 'active' && styles.tabActive]}
          onPress={() => setTab('active')}
        >
          <Text style={[styles.tabText, tab === 'active' && styles.tabTextActive]}>
            Active
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, tab === 'past' && styles.tabActive]}
          onPress={() => setTab('past')}
        >
          <Text style={[styles.tabText, tab === 'past' && styles.tabTextActive]}>
            Past
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <BookingCard
              booking={item}
              onPress={() =>
                router.push(`/(renter)/vehicle/${item.vehicleId}`)
              }
            />
          </View>
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="calendar-outline" size={64} color={Colors.gray[300]} />
            <Text style={styles.emptyText}>
              {tab === 'active' ? 'No active bookings' : 'No past bookings'}
            </Text>
            <Text style={styles.emptySubtext}>
              {tab === 'active'
                ? 'Find a vehicle and book your first ride!'
                : 'Completed bookings will appear here'}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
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
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm + 2,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Colors.gray[100],
  },
  tabActive: {
    backgroundColor: Colors.accent,
  },
  tabText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.gray[600],
  },
  tabTextActive: {
    color: Colors.white,
  },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.huge,
  },
  cardWrapper: {
    marginBottom: Spacing.md,
  },
  empty: {
    alignItems: 'center',
    paddingTop: Spacing.huge * 2,
  },
  emptyText: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.semibold,
    color: Colors.gray[500],
    marginTop: Spacing.lg,
  },
  emptySubtext: {
    fontSize: FontSize.md,
    color: Colors.gray[400],
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
});

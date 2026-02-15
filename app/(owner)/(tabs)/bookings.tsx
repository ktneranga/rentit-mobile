import { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBookingStore } from '@/store/bookingStore';
import { useAuthStore } from '@/store/authStore';
import BookingCard from '@/components/booking/BookingCard';
import Button from '@/components/ui/Button';
import { Booking, BookingStatus } from '@/types/booking';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius, Shadows } from '@/constants/theme';

type Tab = 'pending' | 'active' | 'past';

export default function OwnerBookingsScreen() {
  const [tab, setTab] = useState<Tab>('pending');
  // const user = useAuthStore((s) => s.user);
  // const bookings = useBookingStore((s) => s.getOwnerBookings(user?.id || 'u2'));
  // const updateStatus = useBookingStore((s) => s.updateBookingStatus);

  const userId = useAuthStore((s) => s.user?.id);
  const allBookings = useBookingStore((s) => s.bookings);
  const updateStatus = useBookingStore((s) => s.updateBookingStatus);

  const bookings = useMemo(() => {
    if (!userId) return [];
    return allBookings.filter((b) => b.ownerId === userId);
  }, [allBookings, userId]);


  const filtered = useMemo(() => {
    switch (tab) {
      case 'pending':
        return bookings.filter((b) => b.status === 'pending');
      case 'active':
        return bookings.filter((b) =>
          ['confirmed', 'active'].includes(b.status)
        );
      case 'past':
        return bookings.filter((b) =>
          ['completed', 'cancelled'].includes(b.status)
        );
    }
  }, [bookings, tab]);

  const handleAction = (booking: Booking, action: 'confirm' | 'reject') => {
    const msg =
      action === 'confirm'
        ? `Confirm booking for ${booking.renterName}?`
        : `Reject booking from ${booking.renterName}?`;

    Alert.alert(action === 'confirm' ? 'Confirm Booking' : 'Reject Booking', msg, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: action === 'confirm' ? 'Confirm' : 'Reject',
        style: action === 'reject' ? 'destructive' : 'default',
        onPress: () => {
          updateStatus(
            booking.id,
            action === 'confirm' ? 'confirmed' : 'cancelled'
          );
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.screenTitle}>Bookings</Text>

      <View style={styles.tabs}>
        {(['pending', 'active', 'past'] as Tab[]).map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, tab === t && styles.tabActive]}
            onPress={() => setTab(t)}
          >
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.bookingItem}>
            <BookingCard booking={item} onPress={() => {}} showRenter />
            {item.status === 'pending' && (
              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.rejectBtn}
                  onPress={() => handleAction(item, 'reject')}
                >
                  <Ionicons name="close" size={18} color={Colors.error} />
                  <Text style={styles.rejectText}>Reject</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.confirmBtn}
                  onPress={() => handleAction(item, 'confirm')}
                >
                  <Ionicons name="checkmark" size={18} color={Colors.white} />
                  <Text style={styles.confirmText}>Confirm</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="calendar-outline" size={64} color={Colors.gray[300]} />
            <Text style={styles.emptyText}>No {tab} bookings</Text>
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
  bookingItem: {
    marginBottom: Spacing.md,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  rejectBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.error,
  },
  rejectText: {
    color: Colors.error,
    fontWeight: FontWeight.semibold,
    fontSize: FontSize.md,
  },
  confirmBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.accent,
  },
  confirmText: {
    color: Colors.white,
    fontWeight: FontWeight.semibold,
    fontSize: FontSize.md,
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
});

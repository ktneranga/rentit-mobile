import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Booking } from '@/types/booking';
import BookingStatusBadge from './BookingStatusBadge';
import { formatPrice, formatDateRange } from '@/utils/formatters';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius, Shadows } from '@/constants/theme';

interface BookingCardProps {
  booking: Booking;
  onPress: () => void;
  showRenter?: boolean;
}

export default function BookingCard({ booking, onPress, showRenter = false }: BookingCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Image
        source={
          booking.vehicle.images[0]
            ? { uri: booking.vehicle.images[0] }
            : require('@/assets/icon.png')
        }
        style={styles.image}
      />
      <View style={styles.info}>
        <View style={styles.topRow}>
          <Text style={styles.title} numberOfLines={1}>
            {booking.vehicle.title}
          </Text>
          <BookingStatusBadge status={booking.status} />
        </View>
        <View style={styles.dateRow}>
          <Ionicons name="calendar-outline" size={14} color={Colors.textSecondary} />
          <Text style={styles.dateText}>
            {formatDateRange(booking.startDate, booking.endDate)}
          </Text>
        </View>
        <View style={styles.bottomRow}>
          <Text style={styles.price}>{formatPrice(booking.totalPrice)}</Text>
          {showRenter && (
            <Text style={styles.personName}>{booking.renterName}</Text>
          )}
          {booking.withDriver && (
            <View style={styles.driverTag}>
              <Ionicons name="person" size={12} color={Colors.info} />
              <Text style={styles.driverText}>With driver</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.sm,
  },
  image: {
    width: 90,
    height: 100,
    backgroundColor: Colors.gray[200],
  },
  info: {
    flex: 1,
    padding: Spacing.md,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  title: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
    flex: 1,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  price: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.accent,
  },
  personName: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  driverTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  driverText: {
    fontSize: FontSize.xs,
    color: Colors.info,
  },
});

import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Switch,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVehicleStore } from '@/store/vehicleStore';
import { useBookingStore } from '@/store/bookingStore';
import { useAuthStore } from '@/store/authStore';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { formatPrice, calculateDays } from '@/utils/formatters';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius } from '@/constants/theme';

export default function BookingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const vehicle = useVehicleStore((s) => s.getVehicleById(id));
  const addBooking = useBookingStore((s) => s.addBooking);
  const user = useAuthStore((s) => s.user);

  const [startDate, setStartDate] = useState('2026-02-20');
  const [endDate, setEndDate] = useState('2026-02-22');
  const [withDriver, setWithDriver] = useState(false);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  if (!vehicle) {
    return (
      <SafeAreaView style={styles.notFound}>
        <Text style={styles.notFoundText}>Vehicle not found</Text>
        <Button title="Go Back" onPress={() => router.back()} variant="outline" />
      </SafeAreaView>
    );
  }

  const days = calculateDays(startDate, endDate);
  const vehicleCost = vehicle.pricePerDay * days;
  const driverCost = withDriver && vehicle.driverPricePerDay ? vehicle.driverPricePerDay * days : 0;
  const totalPrice = vehicleCost + driverCost;

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      addBooking({
        id: `b_${Date.now()}`,
        vehicleId: vehicle.id,
        vehicle,
        renterId: user?.id || 'u1',
        renterName: user?.name || 'User',
        renterPhone: user?.phone || '',
        ownerId: vehicle.ownerId,
        startDate,
        endDate,
        withDriver,
        totalPrice,
        status: 'pending',
        renterNote: note || undefined,
        createdAt: new Date().toISOString(),
      });
      setLoading(false);
      Alert.alert(
        'Booking Requested',
        'Your booking request has been sent to the owner. You will be notified once confirmed.',
        [{ text: 'OK', onPress: () => router.replace('/(renter)/(tabs)/bookings') }]
      );
    }, 800);
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Book Vehicle</Text>
          <View style={{ width: 24 }} />
        </View>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Vehicle Summary */}
        <Card>
          <Text style={styles.vehicleTitle}>{vehicle.title}</Text>
          <Text style={styles.vehiclePrice}>
            {formatPrice(vehicle.pricePerDay)} / day
          </Text>
        </Card>

        {/* Date Selection */}
        <Card style={{ marginTop: Spacing.md }}>
          <Text style={styles.sectionTitle}>Rental Period</Text>
          <View style={styles.dateRow}>
            <View style={styles.dateField}>
              <Text style={styles.dateLabel}>Start Date</Text>
              <TextInput
                style={styles.dateInput}
                value={startDate}
                onChangeText={setStartDate}
                placeholder="YYYY-MM-DD"
              />
            </View>
            <Ionicons name="arrow-forward" size={20} color={Colors.gray[400]} />
            <View style={styles.dateField}>
              <Text style={styles.dateLabel}>End Date</Text>
              <TextInput
                style={styles.dateInput}
                value={endDate}
                onChangeText={setEndDate}
                placeholder="YYYY-MM-DD"
              />
            </View>
          </View>
          <Text style={styles.daysText}>{days} day{days !== 1 ? 's' : ''}</Text>
        </Card>

        {/* Driver Option */}
        {vehicle.driverAvailable && (
          <Card style={{ marginTop: Spacing.md }}>
            <View style={styles.driverRow}>
              <View>
                <Text style={styles.sectionTitle}>With Driver</Text>
                <Text style={styles.driverPrice}>
                  +{formatPrice(vehicle.driverPricePerDay || 0)}/day
                </Text>
              </View>
              <Switch
                value={withDriver}
                onValueChange={setWithDriver}
                trackColor={{ false: Colors.gray[300], true: Colors.accentLight }}
                thumbColor={withDriver ? Colors.accent : Colors.gray[100]}
              />
            </View>
          </Card>
        )}

        {/* Note */}
        <Card style={{ marginTop: Spacing.md }}>
          <Text style={styles.sectionTitle}>Note to Owner (Optional)</Text>
          <TextInput
            style={styles.noteInput}
            value={note}
            onChangeText={setNote}
            placeholder="E.g., purpose of rental, pick-up time..."
            placeholderTextColor={Colors.gray[400]}
            multiline
            numberOfLines={3}
          />
        </Card>

        {/* Price Breakdown */}
        <Card style={{ marginTop: Spacing.md }}>
          <Text style={styles.sectionTitle}>Price Summary</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>
              Vehicle ({days} day{days !== 1 ? 's' : ''})
            </Text>
            <Text style={styles.priceValue}>{formatPrice(vehicleCost)}</Text>
          </View>
          {withDriver && (
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Driver ({days} day{days !== 1 ? 's' : ''})</Text>
              <Text style={styles.priceValue}>{formatPrice(driverCost)}</Text>
            </View>
          )}
          <View style={[styles.priceRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(totalPrice)}</Text>
          </View>
        </Card>

        <Text style={styles.disclaimer}>
          Payment is handled directly between you and the owner. RentIt does not process rental payments.
        </Text>
      </ScrollView>

      <SafeAreaView style={styles.bottomBar} edges={['bottom']}>
        <Button
          title="Confirm Booking"
          onPress={handleConfirm}
          loading={loading}
          size="lg"
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xxl,
    backgroundColor: Colors.background,
  },
  notFoundText: {
    fontSize: FontSize.xl,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: 100,
  },
  vehicleTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  vehiclePrice: {
    fontSize: FontSize.md,
    color: Colors.accent,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  dateField: {
    flex: 1,
  },
  dateLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  dateInput: {
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: FontSize.md,
    color: Colors.text,
  },
  daysText: {
    fontSize: FontSize.sm,
    color: Colors.accent,
    fontWeight: FontWeight.semibold,
    marginTop: Spacing.sm,
  },
  driverRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  driverPrice: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  noteInput: {
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: FontSize.md,
    color: Colors.text,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xs,
  },
  priceLabel: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  priceValue: {
    fontSize: FontSize.md,
    color: Colors.text,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
  },
  totalLabel: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  totalValue: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.accent,
  },
  disclaimer: {
    fontSize: FontSize.sm,
    color: Colors.gray[500],
    textAlign: 'center',
    marginTop: Spacing.lg,
    lineHeight: 18,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});

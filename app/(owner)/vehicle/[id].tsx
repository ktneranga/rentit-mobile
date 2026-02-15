import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVehicleStore } from '@/store/vehicleStore';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatPrice, formatRating } from '@/utils/formatters';
import { VEHICLE_TYPE_MAP } from '@/constants/vehicleTypes';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius, Shadows } from '@/constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function OwnerVehicleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const vehicle = useVehicleStore((s) => s.getVehicleById(id));
  const toggleAvailability = useVehicleStore((s) => s.toggleAvailability);

  if (!vehicle) {
    return (
      <SafeAreaView style={styles.notFound}>
        <Text style={styles.notFoundText}>Vehicle not found</Text>
        <Button title="Go Back" onPress={() => router.back()} variant="outline" />
      </SafeAreaView>
    );
  }

  const typeInfo = VEHICLE_TYPE_MAP[vehicle.type];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          source={vehicle.images[0] ? { uri: vehicle.images[0] } : require('@/assets/icon.png')}
          style={styles.image}
        />
        <SafeAreaView style={styles.backOverlay} edges={['top']}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color={Colors.white} />
          </TouchableOpacity>
        </SafeAreaView>

        <View style={styles.content}>
          <Text style={styles.title}>{vehicle.title}</Text>
          <View style={styles.tagsRow}>
            <Badge label={typeInfo?.label || vehicle.type} size="md" />
            <Badge
              label={vehicle.isAvailable ? 'Available' : 'Unavailable'}
              backgroundColor={vehicle.isAvailable ? Colors.accent : Colors.error}
              size="md"
            />
          </View>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Ionicons name="star" size={18} color={Colors.warning} />
              <Text style={styles.statValue}>{formatRating(vehicle.rating)}</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons name="car" size={18} color={Colors.info} />
              <Text style={styles.statValue}>{vehicle.totalBookings}</Text>
              <Text style={styles.statLabel}>Trips</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons name="cash" size={18} color={Colors.accent} />
              <Text style={styles.statValue}>{formatPrice(vehicle.pricePerDay)}</Text>
              <Text style={styles.statLabel}>Per Day</Text>
            </View>
          </View>

          <View style={styles.detailsSection}>
            <Text style={styles.sectionTitle}>Details</Text>
            <DetailRow label="Brand" value={vehicle.brand} />
            <DetailRow label="Model" value={vehicle.model} />
            <DetailRow label="Year" value={vehicle.year.toString()} />
            <DetailRow label="Color" value={vehicle.color} />
            <DetailRow label="Area" value={vehicle.area} />
            <DetailRow label="Driver" value={vehicle.driverAvailable ? 'Available' : 'Not available'} />
            {vehicle.driverPricePerDay && (
              <DetailRow label="Driver Price" value={`${formatPrice(vehicle.driverPricePerDay)}/day`} />
            )}
          </View>

          {vehicle.description && (
            <View style={styles.descSection}>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.description}>{vehicle.description}</Text>
            </View>
          )}
        </View>
      </ScrollView>

      <SafeAreaView style={styles.bottomBar} edges={['bottom']}>
        <Button
          title={vehicle.isAvailable ? 'Mark Unavailable' : 'Mark Available'}
          onPress={() => toggleAvailability(vehicle.id)}
          variant={vehicle.isAvailable ? 'outline' : 'primary'}
          size="md"
        />
      </SafeAreaView>
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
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
  image: {
    width: SCREEN_WIDTH,
    height: 240,
    backgroundColor: Colors.gray[200],
  },
  backOverlay: {
    position: 'absolute',
    top: 0,
    left: Spacing.lg,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
  },
  content: {
    padding: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    ...Shadows.sm,
  },
  stat: {
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  statLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },
  detailsSection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  detailLabel: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  detailValue: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.text,
  },
  descSection: {
    marginBottom: Spacing.xl,
  },
  description: {
    fontSize: FontSize.md,
    color: Colors.gray[700],
    lineHeight: 22,
  },
  bottomBar: {
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});

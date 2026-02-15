import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Vehicle } from '@/types/vehicle';
import { VEHICLE_TYPE_MAP } from '@/constants/vehicleTypes';
import { formatPrice, formatRating } from '@/utils/formatters';
import Badge from '@/components/ui/Badge';
import { Colors, BorderRadius, FontSize, FontWeight, Spacing, Shadows } from '@/constants/theme';

interface VehicleCardProps {
  vehicle: Vehicle;
  onPress: () => void;
  compact?: boolean;
}

export default function VehicleCard({ vehicle, onPress, compact = false }: VehicleCardProps) {
  const typeInfo = VEHICLE_TYPE_MAP[vehicle.type];

  if (compact) {
    return (
      <TouchableOpacity style={styles.compactCard} onPress={onPress} activeOpacity={0.7}>
        <Image
          source={{ uri: vehicle.images[0] }}
          style={styles.compactImage}
          defaultSource={require('@/assets/icon.png')}
        />
        <View style={styles.compactInfo}>
          <Text style={styles.compactTitle} numberOfLines={1}>{vehicle.title}</Text>
          <Text style={styles.compactPrice}>{formatPrice(vehicle.pricePerDay)}/day</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Image
        source={{ uri: vehicle.images[0] }}
        style={styles.image}
        defaultSource={require('@/assets/icon.png')}
      />
      {!vehicle.isAvailable && (
        <View style={styles.unavailableOverlay}>
          <Text style={styles.unavailableText}>Unavailable</Text>
        </View>
      )}
      <View style={styles.info}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Text style={styles.title} numberOfLines={1}>{vehicle.title}</Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color={Colors.warning} />
              <Text style={styles.rating}>{formatRating(vehicle.rating)}</Text>
            </View>
          </View>
          <View style={styles.tagsRow}>
            <Badge label={typeInfo?.label || vehicle.type} />
            {vehicle.driverAvailable && (
              <Badge
                label="Driver"
                backgroundColor={Colors.info}
              />
            )}
          </View>
        </View>
        <View style={styles.footer}>
          <View>
            <Text style={styles.price}>{formatPrice(vehicle.pricePerDay)}</Text>
            <Text style={styles.priceLabel}>per day</Text>
          </View>
          <View style={styles.areaRow}>
            <Ionicons name="location-outline" size={14} color={Colors.textSecondary} />
            <Text style={styles.area}>{vehicle.area}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.md,
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: Colors.gray[200],
  },
  unavailableOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    height: 160,
  },
  unavailableText: {
    color: Colors.white,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
  },
  info: {
    padding: Spacing.md,
  },
  header: {
    marginBottom: Spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  title: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    flex: 1,
    marginRight: Spacing.sm,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  rating: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  price: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.accent,
  },
  priceLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },
  areaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  area: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  // Compact styles
  compactCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
    width: 200,
    ...Shadows.sm,
  },
  compactImage: {
    width: 70,
    height: 70,
    backgroundColor: Colors.gray[200],
  },
  compactInfo: {
    flex: 1,
    padding: Spacing.sm,
    justifyContent: 'center',
  },
  compactTitle: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
    marginBottom: 2,
  },
  compactPrice: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.accent,
  },
});

import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  Linking,
  Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVehicleStore } from '@/store/vehicleStore';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import { formatPrice, formatRating } from '@/utils/formatters';
import { VEHICLE_TYPE_MAP } from '@/constants/vehicleTypes';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius, Shadows } from '@/constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function VehicleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const vehicle = useVehicleStore((s) => s.getVehicleById(id));
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!vehicle) {
    return (
      <SafeAreaView style={styles.notFound}>
        <Text style={styles.notFoundText}>Vehicle not found</Text>
        <Button title="Go Back" onPress={() => router.back()} variant="outline" />
      </SafeAreaView>
    );
  }

  const typeInfo = VEHICLE_TYPE_MAP[vehicle.type];

  const handleContact = () => {
    const phone = vehicle.ownerPhone;
    Alert.alert('Contact Owner', `Call ${vehicle.ownerName}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Call', onPress: () => Linking.openURL(`tel:${phone}`) },
      {
        text: 'WhatsApp',
        onPress: () =>
          Linking.openURL(`https://wa.me/${phone.replace('+', '')}`),
      },
    ]);
  };

  const handleBookNow = () => {
    router.push(`/(renter)/booking/${vehicle.id}`);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Carousel */}
        <View style={styles.imageContainer}>
          <FlatList
            data={vehicle.images.length > 0 ? vehicle.images : ['placeholder']}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
              setActiveImageIndex(index);
            }}
            keyExtractor={(_, i) => i.toString()}
            renderItem={({ item }) => (
              <Image
                source={item === 'placeholder' ? require('@/assets/icon.png') : { uri: item }}
                style={styles.image}
                resizeMode="cover"
              />
            )}
          />
          {vehicle.images.length > 1 && (
            <View style={styles.dots}>
              {vehicle.images.map((_, i) => (
                <View
                  key={i}
                  style={[styles.dot, i === activeImageIndex && styles.dotActive]}
                />
              ))}
            </View>
          )}
          <SafeAreaView style={styles.backBtnOverlay} edges={['top']}>
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color={Colors.white} />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        <View style={styles.content}>
          {/* Title & Rating */}
          <View style={styles.titleRow}>
            <Text style={styles.title}>{vehicle.title}</Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={18} color={Colors.warning} />
              <Text style={styles.rating}>{formatRating(vehicle.rating)}</Text>
              <Text style={styles.bookings}>({vehicle.totalBookings} trips)</Text>
            </View>
          </View>

          {/* Tags */}
          <View style={styles.tagsRow}>
            <Badge label={typeInfo?.label || vehicle.type} size="md" />
            <Badge label={vehicle.brand} backgroundColor={Colors.primaryLight} size="md" />
            {vehicle.driverAvailable && (
              <Badge label="Driver Available" backgroundColor={Colors.info} size="md" />
            )}
          </View>

          {/* Price Section */}
          <View style={styles.priceSection}>
            <View style={styles.priceItem}>
              <Text style={styles.priceValue}>{formatPrice(vehicle.pricePerDay)}</Text>
              <Text style={styles.priceLabel}>per day</Text>
            </View>
            {vehicle.pricePerHour && (
              <View style={styles.priceItem}>
                <Text style={styles.priceValue}>{formatPrice(vehicle.pricePerHour)}</Text>
                <Text style={styles.priceLabel}>per hour</Text>
              </View>
            )}
            {vehicle.driverAvailable && vehicle.driverPricePerDay && (
              <View style={styles.priceItem}>
                <Text style={styles.priceValue}>
                  +{formatPrice(vehicle.driverPricePerDay)}
                </Text>
                <Text style={styles.priceLabel}>driver/day</Text>
              </View>
            )}
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{vehicle.description}</Text>
          </View>

          {/* Vehicle Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Details</Text>
            <View style={styles.detailGrid}>
              <DetailItem icon="color-palette" label="Color" value={vehicle.color} />
              <DetailItem icon="calendar" label="Year" value={vehicle.year.toString()} />
              <DetailItem icon="speedometer" label="Model" value={vehicle.model} />
              <DetailItem icon="location" label="Area" value={vehicle.area} />
            </View>
          </View>

          {/* Owner Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Owner</Text>
            <TouchableOpacity style={styles.ownerCard} onPress={handleContact}>
              <Avatar name={vehicle.ownerName} size={48} />
              <View style={styles.ownerInfo}>
                <Text style={styles.ownerName}>{vehicle.ownerName}</Text>
                <Text style={styles.ownerPhone}>Tap to contact</Text>
              </View>
              <Ionicons name="chatbubble-ellipses" size={24} color={Colors.accent} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <SafeAreaView style={styles.bottomBar} edges={['bottom']}>
        <View style={styles.bottomPrice}>
          <Text style={styles.bottomPriceValue}>{formatPrice(vehicle.pricePerDay)}</Text>
          <Text style={styles.bottomPriceLabel}>per day</Text>
        </View>
        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.contactBtn} onPress={handleContact}>
            <Ionicons name="call" size={22} color={Colors.accent} />
          </TouchableOpacity>
          <Button
            title="Book Now"
            onPress={handleBookNow}
            size="md"
            fullWidth={false}
            style={{ paddingHorizontal: 32 }}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

function DetailItem({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={styles.detailItem}>
      <Ionicons name={icon as any} size={18} color={Colors.accent} />
      <View>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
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
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: SCREEN_WIDTH,
    height: 280,
    backgroundColor: Colors.gray[200],
  },
  dots: {
    position: 'absolute',
    bottom: 12,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  dotActive: {
    backgroundColor: Colors.white,
    width: 20,
  },
  backBtnOverlay: {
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
  titleRow: {
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  bookings: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
    flexWrap: 'wrap',
  },
  priceSection: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    gap: Spacing.xl,
    ...Shadows.sm,
  },
  priceItem: {
    alignItems: 'center',
  },
  priceValue: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.accent,
  },
  priceLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: FontSize.md,
    color: Colors.gray[700],
    lineHeight: 22,
  },
  detailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    width: '45%',
    backgroundColor: Colors.card,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    ...Shadows.sm,
  },
  detailLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },
  detailValue: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  ownerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
  },
  ownerInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  ownerName: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  ownerPhone: {
    fontSize: FontSize.sm,
    color: Colors.accent,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    ...Shadows.lg,
  },
  bottomPrice: {},
  bottomPriceValue: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  bottomPriceLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },
  bottomActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  contactBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

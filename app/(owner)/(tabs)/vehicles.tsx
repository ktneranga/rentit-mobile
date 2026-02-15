import { View, Text, StyleSheet, FlatList, TouchableOpacity, Switch, Image } from 'react-native';
import { useMemo } from 'react';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@/store/authStore';
import { useVehicleStore } from '@/store/vehicleStore';
import Badge from '@/components/ui/Badge';
import { formatPrice } from '@/utils/formatters';
import { VEHICLE_TYPE_MAP } from '@/constants/vehicleTypes';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius, Shadows } from '@/constants/theme';

export default function OwnerVehiclesScreen() {
  // const user = useAuthStore((s) => s.user);
  // const vehicles = useVehicleStore((s) => s.getOwnerVehicles(user?.id || 'u2'));
  // const toggleAvailability = useVehicleStore((s) => s.toggleAvailability);
    const userId = useAuthStore((s) => s.user?.id);

    const allVehicles = useVehicleStore((s) => s.vehicles); // ✅ raw state only
    const toggleAvailability = useVehicleStore((s) => s.toggleAvailability);

    const vehicles = useMemo(() => {
      if (!userId) return [];
      return allVehicles.filter((v) => v.ownerId === userId);
    }, [allVehicles, userId]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>My Vehicles</Text>
        <Text style={styles.count}>{vehicles.length} listed</Text>
      </View>

      <FlatList
        data={vehicles}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const typeInfo = VEHICLE_TYPE_MAP[item.type];
          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/(owner)/vehicle/${item.id}`)}
              activeOpacity={0.7}
            >
              <Image
                source={
                  item.images[0]
                    ? { uri: item.images[0] }
                    : require('@/assets/icon.png')
                }
                style={styles.image}
              />
              <View style={styles.info}>
                <Text style={styles.vehicleTitle} numberOfLines={1}>{item.title}</Text>
                <View style={styles.tagsRow}>
                  <Badge label={typeInfo?.label || item.type} />
                  <Text style={styles.price}>{formatPrice(item.pricePerDay)}/day</Text>
                </View>
                <View style={styles.bottomRow}>
                  <View style={styles.statsRow}>
                    <Ionicons name="star" size={12} color={Colors.warning} />
                    <Text style={styles.statText}>{item.rating}</Text>
                    <Text style={styles.statDivider}>|</Text>
                    <Text style={styles.statText}>{item.totalBookings} trips</Text>
                  </View>
                  <View style={styles.toggleRow}>
                    <Text style={[styles.toggleLabel, { color: item.isAvailable ? Colors.accent : Colors.error }]}>
                      {item.isAvailable ? 'Available' : 'Unavailable'}
                    </Text>
                    <Switch
                      value={item.isAvailable}
                      onValueChange={() => toggleAvailability(item.id)}
                      trackColor={{ false: Colors.gray[300], true: Colors.accentLight }}
                      thumbColor={item.isAvailable ? Colors.accent : Colors.gray[100]}
                      style={{ transform: [{ scale: 0.8 }] }}
                    />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="car-outline" size={64} color={Colors.gray[300]} />
            <Text style={styles.emptyText}>No vehicles listed</Text>
            <Text style={styles.emptySubtext}>Add your first vehicle to start earning</Text>
          </View>
        }
      />

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/(owner)/vehicle/add')}
      >
        <Ionicons name="add" size={28} color={Colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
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
    paddingVertical: Spacing.md,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  count: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  image: {
    width: 100,
    height: 110,
    backgroundColor: Colors.gray[200],
  },
  info: {
    flex: 1,
    padding: Spacing.md,
    justifyContent: 'space-between',
  },
  vehicleTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  price: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.accent,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },
  statDivider: {
    color: Colors.gray[300],
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  toggleLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: Spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.lg,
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
  },
});

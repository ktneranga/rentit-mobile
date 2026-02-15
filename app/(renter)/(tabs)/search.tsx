import { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVehicleStore } from '@/store/vehicleStore';
import { useFilterStore } from '@/store/filterStore';
import VehicleCard from '@/components/vehicle/VehicleCard';
import FilterSheet from '@/components/vehicle/FilterSheet';
import { Vehicle } from '@/types/vehicle';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius, Shadows } from '@/constants/theme';

export default function SearchScreen() {
  const [showFilters, setShowFilters] = useState(false);
  const vehicles = useVehicleStore((s) => s.vehicles);
  const {
    searchQuery,
    setSearchQuery,
    selectedType,
    selectedBrand,
    selectedArea,
    driverAvailable,
    sortBy,
    setSortBy,
    hasActiveFilters,
  } = useFilterStore();

  const filteredVehicles = useMemo(() => {
    let result = vehicles.filter((v) => v.isAvailable);

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          v.brand.toLowerCase().includes(q) ||
          v.model.toLowerCase().includes(q) ||
          v.area.toLowerCase().includes(q)
      );
    }
    if (selectedType) result = result.filter((v) => v.type === selectedType);
    if (selectedBrand) result = result.filter((v) => v.brand === selectedBrand);
    if (selectedArea) result = result.filter((v) => v.area === selectedArea);
    if (driverAvailable !== null)
      result = result.filter((v) => v.driverAvailable === driverAvailable);

    switch (sortBy) {
      case 'price_low':
        result.sort((a, b) => a.pricePerDay - b.pricePerDay);
        break;
      case 'price_high':
        result.sort((a, b) => b.pricePerDay - a.pricePerDay);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [vehicles, searchQuery, selectedType, selectedBrand, selectedArea, driverAvailable, sortBy]);

  const activeFilterCount = [selectedType, selectedBrand, selectedArea, driverAvailable].filter(
    (f) => f !== null
  ).length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Search Bar */}
      <View style={styles.searchRow}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={Colors.gray[500]} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search vehicles, brands, areas..."
            placeholderTextColor={Colors.gray[400]}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={Colors.gray[400]} />
            </TouchableOpacity>
          ) : null}
        </View>
        <TouchableOpacity
          style={[styles.filterBtn, activeFilterCount > 0 && styles.filterBtnActive]}
          onPress={() => setShowFilters(true)}
        >
          <Ionicons
            name="options"
            size={22}
            color={activeFilterCount > 0 ? Colors.white : Colors.gray[700]}
          />
          {activeFilterCount > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Sort Options */}
      <View style={styles.sortRow}>
        {(['distance', 'price_low', 'price_high', 'rating'] as const).map((sort) => (
          <TouchableOpacity
            key={sort}
            style={[styles.sortChip, sortBy === sort && styles.sortChipActive]}
            onPress={() => setSortBy(sort)}
          >
            <Text style={[styles.sortText, sortBy === sort && styles.sortTextActive]}>
              {sort === 'distance'
                ? 'Nearby'
                : sort === 'price_low'
                ? 'Price: Low'
                : sort === 'price_high'
                ? 'Price: High'
                : 'Rating'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Results */}
      <Text style={styles.resultCount}>
        {filteredVehicles.length} vehicle{filteredVehicles.length !== 1 ? 's' : ''} found
      </Text>

      <FlatList
        data={filteredVehicles}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <VehicleCard
              vehicle={item}
              onPress={() => router.push(`/(renter)/vehicle/${item.id}`)}
            />
          </View>
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="car-outline" size={64} color={Colors.gray[300]} />
            <Text style={styles.emptyText}>No vehicles found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
          </View>
        }
      />

      <FilterSheet visible={showFilters} onClose={() => setShowFilters(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    height: 46,
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.text,
  },
  filterBtn: {
    width: 46,
    height: 46,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
  },
  filterBtnActive: {
    backgroundColor: Colors.accent,
  },
  filterBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: Colors.error,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBadgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  sortRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  sortChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  sortChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  sortText: {
    fontSize: FontSize.sm,
    color: Colors.gray[600],
  },
  sortTextActive: {
    color: Colors.white,
    fontWeight: FontWeight.semibold,
  },
  resultCount: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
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
  },
});

import { useEffect, useCallback, useRef, useMemo } from 'react';
import { View, Text, StyleSheet, Dimensions, FlatList } from 'react-native';
import MapView, { Marker, UrlTile, Region } from 'react-native-maps';
import * as Location from 'expo-location';
import BottomSheet from '@gorhom/bottom-sheet';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocationStore } from '@/store/locationStore';
import { useVehicleStore } from '@/store/vehicleStore';
import { useFilterStore } from '@/store/filterStore';
import VehicleTypeFilter from '@/components/vehicle/VehicleTypeFilter';
import VehicleCard from '@/components/vehicle/VehicleCard';
import { Vehicle } from '@/types/vehicle';
import { Colors, Spacing, FontSize, FontWeight } from '@/constants/theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function RenterHomeScreen() {
  const mapRef = useRef<MapView>(null);
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['25%', '50%', '85%'], []);

  const { latitude, longitude, setLocation, setPermission } = useLocationStore();
  const vehicles = useVehicleStore((s) => s.vehicles);
  const { selectedType, setType } = useFilterStore();

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermission(status === 'granted');
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setLocation(loc.coords.latitude, loc.coords.longitude);
      }
    })();
  }, []);

  const filteredVehicles = useMemo(() => {
    let result = vehicles.filter((v) => v.isAvailable);
    if (selectedType) {
      result = result.filter((v) => v.type === selectedType);
    }
    return result;
  }, [vehicles, selectedType]);

  const handleMarkerPress = useCallback((vehicle: Vehicle) => {
    router.push(`/(renter)/vehicle/${vehicle.id}`);
  }, []);

  const renderVehicleItem = useCallback(
    ({ item }: { item: Vehicle }) => (
      <View style={styles.cardWrapper}>
        <VehicleCard
          vehicle={item}
          onPress={() => router.push(`/(renter)/vehicle/${item.id}`)}
        />
      </View>
    ),
    []
  );

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        showsUserLocation
        showsMyLocationButton
        mapType="standard"
      >
        <UrlTile
          urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={19}
          flipY={false}
        />
        {filteredVehicles.map((vehicle) => (
          <Marker
            key={vehicle.id}
            coordinate={vehicle.location}
            title={vehicle.title}
            description={`Rs. ${vehicle.pricePerDay}/day`}
            onCalloutPress={() => handleMarkerPress(vehicle)}
            pinColor={Colors.accent}
          />
        ))}
      </MapView>

      {/* Vehicle type filter overlay */}
      <SafeAreaView style={styles.filterOverlay} edges={['top']}>
        <VehicleTypeFilter selected={selectedType} onSelect={setType} />
      </SafeAreaView>

      {/* Bottom sheet with vehicle list */}
      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        backgroundStyle={styles.sheetBackground}
        handleIndicatorStyle={styles.handleIndicator}
      >
        <View style={styles.sheetHeader}>
          <Text style={styles.sheetTitle}>
            {filteredVehicles.length} vehicles nearby
          </Text>
        </View>
        <FlatList
          data={filteredVehicles}
          keyExtractor={(item) => item.id}
          renderItem={renderVehicleItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: SCREEN_HEIGHT,
  },
  filterOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  sheetBackground: {
    backgroundColor: Colors.background,
  },
  handleIndicator: {
    backgroundColor: Colors.gray[400],
    width: 40,
  },
  sheetHeader: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  sheetTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.huge,
    gap: Spacing.md,
  },
  cardWrapper: {
    marginBottom: Spacing.md,
  },
});

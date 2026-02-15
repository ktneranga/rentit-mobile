import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VEHICLE_TYPES, VehicleType } from '@/constants/vehicleTypes';
import { VEHICLE_BRANDS, AREAS } from '@/constants/vehicleTypes';
import { useFilterStore } from '@/store/filterStore';
import Button from '@/components/ui/Button';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius } from '@/constants/theme';

interface FilterSheetProps {
  visible: boolean;
  onClose: () => void;
}

export default function FilterSheet({ visible, onClose }: FilterSheetProps) {
  const {
    selectedType,
    selectedBrand,
    selectedArea,
    driverAvailable,
    setType,
    setBrand,
    setArea,
    setDriverFilter,
    clearFilters,
  } = useFilterStore();

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Filters</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={Colors.text} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Vehicle Type */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Vehicle Type</Text>
              <View style={styles.chipGrid}>
                {VEHICLE_TYPES.map((type) => (
                  <TouchableOpacity
                    key={type.key}
                    style={[
                      styles.chip,
                      selectedType === type.key && styles.chipActive,
                    ]}
                    onPress={() =>
                      setType(selectedType === type.key ? null : type.key)
                    }
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selectedType === type.key && styles.chipTextActive,
                      ]}
                    >
                      {type.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Brand */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Brand</Text>
              <View style={styles.chipGrid}>
                {VEHICLE_BRANDS.slice(0, 8).map((brand) => (
                  <TouchableOpacity
                    key={brand}
                    style={[
                      styles.chip,
                      selectedBrand === brand && styles.chipActive,
                    ]}
                    onPress={() =>
                      setBrand(selectedBrand === brand ? null : brand)
                    }
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selectedBrand === brand && styles.chipTextActive,
                      ]}
                    >
                      {brand}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Area */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Area</Text>
              <View style={styles.chipGrid}>
                {AREAS.slice(0, 8).map((area) => (
                  <TouchableOpacity
                    key={area}
                    style={[
                      styles.chip,
                      selectedArea === area && styles.chipActive,
                    ]}
                    onPress={() =>
                      setArea(selectedArea === area ? null : area)
                    }
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selectedArea === area && styles.chipTextActive,
                      ]}
                    >
                      {area}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Driver */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Driver</Text>
              <View style={styles.chipGrid}>
                <TouchableOpacity
                  style={[
                    styles.chip,
                    driverAvailable === true && styles.chipActive,
                  ]}
                  onPress={() =>
                    setDriverFilter(driverAvailable === true ? null : true)
                  }
                >
                  <Text
                    style={[
                      styles.chipText,
                      driverAvailable === true && styles.chipTextActive,
                    ]}
                  >
                    With Driver
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.chip,
                    driverAvailable === false && styles.chipActive,
                  ]}
                  onPress={() =>
                    setDriverFilter(driverAvailable === false ? null : false)
                  }
                >
                  <Text
                    style={[
                      styles.chipText,
                      driverAvailable === false && styles.chipTextActive,
                    ]}
                  >
                    Without Driver
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <Button
              title="Clear All"
              onPress={() => {
                clearFilters();
              }}
              variant="ghost"
              size="md"
              fullWidth={false}
            />
            <Button
              title="Apply Filters"
              onPress={onClose}
              size="md"
              fullWidth={false}
              style={{ paddingHorizontal: 32 }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    maxHeight: '85%',
    padding: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.gray[100],
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  chipActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  chipText: {
    fontSize: FontSize.md,
    color: Colors.gray[700],
  },
  chipTextActive: {
    color: Colors.white,
    fontWeight: FontWeight.semibold,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});

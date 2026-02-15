import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VEHICLE_TYPES, VehicleType } from '@/constants/vehicleTypes';
import { Colors, BorderRadius, FontSize, Spacing, Shadows } from '@/constants/theme';

interface VehicleTypeFilterProps {
  selected: VehicleType | null;
  onSelect: (type: VehicleType | null) => void;
}

export default function VehicleTypeFilter({
  selected,
  onSelect,
}: VehicleTypeFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <TouchableOpacity
        style={[styles.chip, !selected && styles.chipActive]}
        onPress={() => onSelect(null)}
      >
        <Ionicons
          name="apps"
          size={16}
          color={!selected ? Colors.white : Colors.gray[700]}
        />
        <Text style={[styles.chipText, !selected && styles.chipTextActive]}>
          All
        </Text>
      </TouchableOpacity>
      {VEHICLE_TYPES.map((type) => (
        <TouchableOpacity
          key={type.key}
          style={[styles.chip, selected === type.key && styles.chipActive]}
          onPress={() => onSelect(selected === type.key ? null : type.key)}
        >
          <Ionicons
            name={type.icon as any}
            size={16}
            color={selected === type.key ? Colors.white : Colors.gray[700]}
          />
          <Text
            style={[
              styles.chipText,
              selected === type.key && styles.chipTextActive,
            ]}
          >
            {type.label}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.white,
    ...Shadows.sm,
  },
  chipActive: {
    backgroundColor: Colors.accent,
  },
  chipText: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    color: Colors.gray[700],
  },
  chipTextActive: {
    color: Colors.white,
  },
});

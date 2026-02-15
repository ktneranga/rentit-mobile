export type VehicleType = 'flex' | 'mini' | 'car' | 'van' | 'tuk-tuk' | 'bike' | 'vip';

export interface VehicleTypeInfo {
  key: VehicleType;
  label: string;
  icon: string; // Ionicons name
}

export const VEHICLE_TYPES: VehicleTypeInfo[] = [
  { key: 'flex', label: 'Flex', icon: 'car-outline' },
  { key: 'mini', label: 'Mini', icon: 'car-sport-outline' },
  { key: 'car', label: 'Car', icon: 'car' },
  { key: 'van', label: 'Van', icon: 'bus-outline' },
  { key: 'tuk-tuk', label: 'Tuk-Tuk', icon: 'bicycle-outline' },
  { key: 'bike', label: 'Bike', icon: 'bicycle' },
  { key: 'vip', label: 'VIP', icon: 'diamond-outline' },
];

export const VEHICLE_TYPE_MAP = Object.fromEntries(
  VEHICLE_TYPES.map((t) => [t.key, t])
) as Record<VehicleType, VehicleTypeInfo>;

export const VEHICLE_BRANDS = [
  'Toyota',
  'Honda',
  'Suzuki',
  'Nissan',
  'Mitsubishi',
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'Hyundai',
  'Kia',
  'Tata',
  'Bajaj',
  'Mahindra',
  'Micro',
  'Perodua',
  'Other',
];

export const AREAS = [
  'Colombo',
  'Kandy',
  'Galle',
  'Negombo',
  'Matara',
  'Jaffna',
  'Batticaloa',
  'Kurunegala',
  'Anuradhapura',
  'Ratnapura',
  'Badulla',
  'Trincomalee',
  'Nuwara Eliya',
  'Hambantota',
  'Kalutara',
];

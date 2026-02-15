import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Switch,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { useAuthStore } from '@/store/authStore';
import { useVehicleStore } from '@/store/vehicleStore';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { VEHICLE_TYPES, VEHICLE_BRANDS, AREAS, VehicleType } from '@/constants/vehicleTypes';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius, Shadows } from '@/constants/theme';

export default function AddVehicleScreen() {
  const user = useAuthStore((s) => s.user);
  const addVehicle = useVehicleStore((s) => s.addVehicle);

  const [images, setImages] = useState<string[]>([]);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<VehicleType | null>(null);
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [color, setColor] = useState('');
  const [pricePerDay, setPricePerDay] = useState('');
  const [pricePerHour, setPricePerHour] = useState('');
  const [driverAvailable, setDriverAvailable] = useState(false);
  const [driverPrice, setDriverPrice] = useState('');
  const [area, setArea] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      quality: 0.7,
    });
    if (!result.canceled) {
      setImages((prev) => [...prev, ...result.assets.map((a) => a.uri)]);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!title || !type || !brand || !pricePerDay || !area) {
      Alert.alert('Missing Fields', 'Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      addVehicle({
        id: `v_${Date.now()}`,
        ownerId: user?.id || 'u2',
        ownerName: user?.name || 'Owner',
        ownerPhone: user?.phone || '',
        title,
        description,
        type,
        brand,
        model,
        year: parseInt(year) || 2024,
        color,
        images:
          images.length > 0
            ? images
            : ['https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=400'],
        pricePerDay: parseInt(pricePerDay),
        pricePerHour: pricePerHour ? parseInt(pricePerHour) : undefined,
        driverAvailable,
        driverPricePerDay: driverPrice ? parseInt(driverPrice) : undefined,
        location: { latitude: 6.9271, longitude: 79.8612 },
        area,
        isAvailable: true,
        rating: 0,
        totalBookings: 0,
      });
      setLoading(false);
      Alert.alert('Vehicle Added', 'Your vehicle has been listed successfully!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    }, 800);
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={24} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add Vehicle</Text>
          <View style={{ width: 24 }} />
        </View>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Images */}
        <Text style={styles.label}>Photos</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imageScroll}>
          <TouchableOpacity style={styles.addImageBtn} onPress={pickImage}>
            <Ionicons name="camera" size={28} color={Colors.gray[400]} />
            <Text style={styles.addImageText}>Add Photos</Text>
          </TouchableOpacity>
          {images.map((uri, index) => (
            <View key={index} style={styles.imageWrapper}>
              <Image source={{ uri }} style={styles.imagePreview} />
              <TouchableOpacity
                style={styles.removeImageBtn}
                onPress={() => removeImage(index)}
              >
                <Ionicons name="close" size={16} color={Colors.white} />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        {/* Basic Info */}
        <Input
          label="Title *"
          placeholder="e.g., Toyota Prius 2020"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Vehicle Type *</Text>
        <View style={styles.typeGrid}>
          {VEHICLE_TYPES.map((t) => (
            <TouchableOpacity
              key={t.key}
              style={[styles.typeChip, type === t.key && styles.typeChipActive]}
              onPress={() => setType(t.key)}
            >
              <Ionicons
                name={t.icon as any}
                size={18}
                color={type === t.key ? Colors.white : Colors.gray[600]}
              />
              <Text style={[styles.typeText, type === t.key && styles.typeTextActive]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Input
          label="Brand *"
          placeholder="e.g., Toyota"
          value={brand}
          onChangeText={setBrand}
        />
        <View style={styles.row}>
          <View style={styles.halfInput}>
            <Input label="Model" placeholder="e.g., Prius" value={model} onChangeText={setModel} />
          </View>
          <View style={styles.halfInput}>
            <Input
              label="Year"
              placeholder="e.g., 2020"
              value={year}
              onChangeText={setYear}
              keyboardType="numeric"
            />
          </View>
        </View>
        <Input label="Color" placeholder="e.g., White" value={color} onChangeText={setColor} />

        {/* Pricing */}
        <Text style={styles.sectionTitle}>Pricing</Text>
        <View style={styles.row}>
          <View style={styles.halfInput}>
            <Input
              label="Price per Day (Rs.) *"
              placeholder="5000"
              value={pricePerDay}
              onChangeText={setPricePerDay}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.halfInput}>
            <Input
              label="Price per Hour (Rs.)"
              placeholder="800"
              value={pricePerHour}
              onChangeText={setPricePerHour}
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Driver */}
        <View style={styles.driverRow}>
          <Text style={styles.label}>Driver Available</Text>
          <Switch
            value={driverAvailable}
            onValueChange={setDriverAvailable}
            trackColor={{ false: Colors.gray[300], true: Colors.accentLight }}
            thumbColor={driverAvailable ? Colors.accent : Colors.gray[100]}
          />
        </View>
        {driverAvailable && (
          <Input
            label="Driver Price per Day (Rs.)"
            placeholder="2500"
            value={driverPrice}
            onChangeText={setDriverPrice}
            keyboardType="numeric"
          />
        )}

        {/* Area */}
        <Text style={styles.label}>Area *</Text>
        <View style={styles.areaGrid}>
          {AREAS.map((a) => (
            <TouchableOpacity
              key={a}
              style={[styles.areaChip, area === a && styles.areaChipActive]}
              onPress={() => setArea(a)}
            >
              <Text style={[styles.areaText, area === a && styles.areaTextActive]}>{a}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Input
          label="Description"
          placeholder="Describe your vehicle..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
          containerStyle={{ marginTop: Spacing.md }}
        />

        <View style={{ height: 100 }} />
      </ScrollView>

      <SafeAreaView style={styles.bottomBar} edges={['bottom']}>
        <Button title="List Vehicle" onPress={handleSubmit} loading={loading} size="lg" />
      </SafeAreaView>
    </View>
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
  headerTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  content: {
    padding: Spacing.lg,
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: '500',
    color: Colors.gray[700],
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  imageScroll: {
    marginBottom: Spacing.lg,
  },
  addImageBtn: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.gray[300],
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  addImageText: {
    fontSize: FontSize.xs,
    color: Colors.gray[400],
    marginTop: 4,
  },
  imageWrapper: {
    position: 'relative',
    marginRight: Spacing.sm,
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.md,
  },
  removeImageBtn: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.error,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  typeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.gray[100],
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  typeChipActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  typeText: {
    fontSize: FontSize.sm,
    color: Colors.gray[600],
  },
  typeTextActive: {
    color: Colors.white,
    fontWeight: FontWeight.semibold,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  halfInput: {
    flex: 1,
  },
  driverRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  areaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  areaChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.gray[100],
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  areaChipActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  areaText: {
    fontSize: FontSize.sm,
    color: Colors.gray[600],
  },
  areaTextActive: {
    color: Colors.white,
    fontWeight: FontWeight.semibold,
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

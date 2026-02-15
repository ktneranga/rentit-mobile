import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useAuthStore } from '@/store/authStore';
import { Colors, FontSize, FontWeight, Spacing } from '@/constants/theme';

export default function PhoneLoginScreen() {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const setPhoneNumber = useAuthStore((s) => s.setPhoneNumber);

  const handleSendOtp = () => {
    if (phone.length < 9) return;
    setLoading(true);
    const fullPhone = phone.startsWith('+94') ? phone : `+94${phone.replace(/^0/, '')}`;
    setPhoneNumber(fullPhone);
    // Mock: simulate OTP send delay
    setTimeout(() => {
      setLoading(false);
      router.push('/(auth)/otp-verify');
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color={Colors.white} />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Enter your phone number</Text>
        <Text style={styles.subtitle}>
          We'll send you a verification code via SMS
        </Text>

        <View style={styles.phoneRow}>
          <View style={styles.countryCode}>
            <Text style={styles.countryFlag}>🇱🇰</Text>
            <Text style={styles.countryText}>+94</Text>
          </View>
          <View style={styles.phoneInputWrapper}>
            <Input
              placeholder="77 123 4567"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              maxLength={12}
              containerStyle={{ marginBottom: 0 }}
            />
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Send OTP"
          onPress={handleSendOtp}
          loading={loading}
          disabled={phone.length < 9}
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xxl,
  },
  backBtn: {
    marginTop: Spacing.md,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingTop: Spacing.huge,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.white,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.gray[400],
    marginBottom: Spacing.xxxl,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md + 3,
    borderRadius: 10,
    gap: Spacing.sm,
    marginTop: 1,
  },
  countryFlag: {
    fontSize: 20,
  },
  countryText: {
    color: Colors.white,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.medium,
  },
  phoneInputWrapper: {
    flex: 1,
  },
  footer: {
    paddingBottom: Spacing.xxxl,
  },
});

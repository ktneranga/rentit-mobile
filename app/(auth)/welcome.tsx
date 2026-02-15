import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/ui/Button';
import { Colors, FontSize, FontWeight, Spacing, BorderRadius } from '@/constants/theme';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logoSection}>
          <View style={styles.logoOuter}>
            <View style={styles.logoInner}>
              <View style={styles.logoIconRow}>
                <View style={styles.logoKeyHole} />
                <View style={styles.logoDot} />
              </View>
            </View>
            <View style={styles.logoAccentRing} />
          </View>
          <View style={styles.brandRow}>
            <Text style={styles.brandRent}>Rent</Text>
            <Text style={styles.brandIt}>It</Text>
          </View>
          <Text style={styles.tagline}>Rent anything, anywhere nearby</Text>
        </View>

        {/* Category Icons */}
        <View style={styles.categories}>
          <CategoryBubble icon="car-sport" label="Vehicles" />
          <CategoryBubble icon="home" label="Houses" />
          <CategoryBubble icon="restaurant" label="Restaurants" />
          <CategoryBubble icon="construct" label="Tools" />
        </View>

        {/* Features */}
        <View style={styles.features}>
          <FeatureItem
            icon="location"
            title="Nearby Rentals"
            desc="Find what you need right around you"
          />
          <FeatureItem
            icon="shield-checkmark"
            title="Verified Owners"
            desc="All listings are verified for safety"
          />
          <FeatureItem
            icon="flash"
            title="Quick Booking"
            desc="Book in seconds, contact directly"
          />
        </View>
      </View>

      <View style={styles.buttons}>
        <Button
          title="Continue with Phone"
          onPress={() => router.push('/(auth)/phone-login')}
          variant="primary"
          size="lg"
          icon={<Ionicons name="call" size={20} color={Colors.white} />}
        />
        <Button
          title="Continue with Google"
          onPress={() => router.push('/(auth)/role-select')}
          variant="outline"
          size="lg"
          icon={<Ionicons name="logo-google" size={20} color={Colors.accent} />}
        />
        <Text style={styles.terms}>
          By continuing, you agree to our Terms of Service
        </Text>
      </View>
    </SafeAreaView>
  );
}

function CategoryBubble({ icon, label }: { icon: string; label: string }) {
  return (
    <View style={styles.categoryItem}>
      <View style={styles.categoryCircle}>
        <Ionicons name={icon as any} size={22} color={Colors.accent} />
      </View>
      <Text style={styles.categoryLabel}>{label}</Text>
    </View>
  );
}

function FeatureItem({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <View style={styles.featureRow}>
      <View style={styles.featureIcon}>
        <Ionicons name={icon as any} size={18} color={Colors.accent} />
      </View>
      <View style={styles.featureTextWrap}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDesc}>{desc}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xxl,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },

  // ── Logo ──
  logoSection: {
    alignItems: 'center',
    marginBottom: Spacing.xxxl,
  },
  logoOuter: {
    width: 110,
    height: 110,
    borderRadius: 30,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    position: 'relative',
  },
  logoInner: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIconRow: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoKeyHole: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    marginBottom: 4,
  },
  logoDot: {
    width: 10,
    height: 18,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  logoAccentRing: {
    position: 'absolute',
    width: 124,
    height: 124,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: Colors.accent,
    opacity: 0.3,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  brandRent: {
    fontSize: 38,
    fontWeight: FontWeight.bold,
    color: Colors.white,
    letterSpacing: -1,
  },
  brandIt: {
    fontSize: 38,
    fontWeight: FontWeight.bold,
    color: Colors.accent,
    letterSpacing: -1,
  },
  tagline: {
    fontSize: FontSize.md,
    color: Colors.gray[400],
    marginTop: Spacing.xs,
    letterSpacing: 0.5,
  },

  // ── Categories ──
  categories: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.xl,
    marginBottom: Spacing.xxxl,
  },
  categoryItem: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  categoryCircle: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: 'rgba(0,184,148,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryLabel: {
    fontSize: FontSize.xs,
    color: Colors.gray[400],
    fontWeight: FontWeight.medium,
  },

  // ── Features ──
  features: {
    gap: Spacing.lg,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(0,184,148,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTextWrap: {
    flex: 1,
  },
  featureTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.white,
  },
  featureDesc: {
    fontSize: FontSize.sm,
    color: Colors.gray[500],
    marginTop: 1,
  },

  // ── Buttons ──
  buttons: {
    gap: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  terms: {
    fontSize: FontSize.xs,
    color: Colors.gray[600],
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
});

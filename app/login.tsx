import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { useAuth } from '@/hooks/useAuth';
import AppLogo from '@/components/ui/AppLogo';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setError(null);
    setLoading(true);
    try {
      const ok = await login(email.trim().toLowerCase(), password);
      if (!ok) {
        setError('Email ou mot de passe incorrect.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Decorative Background Orbs */}
        <View style={styles.bgOrbTop} />
        <View style={styles.bgOrbBottom} />

        {/* Hero Section with Logo */}
        <View style={styles.heroSection}>
          <View style={styles.logoBg}>
            <AppLogo size={96} />
          </View>
          <Text style={styles.brandName}>CampusEvents</Text>
          <Text style={styles.brandSub}>AI Assistant</Text>
        </View>

        {/* Quick Access Credentials */}
        <View style={styles.quickSection}>
          <Text style={styles.sectionLabel}>DEMO ACCOUNTS</Text>
          <Text style={styles.sectionHint}>Tap to auto-fill credentials</Text>
          
          <View style={styles.credentialsContainer}>
            <TouchableOpacity
              style={styles.credentialBadge}
              onPress={() => {
                setEmail('admin@campus.ma');
                setPassword('admin123');
                setError(null);
              }}
              activeOpacity={0.75}
            >
              <Text style={styles.badgeLabel}>Admin</Text>
              <Text style={styles.badgeEmail}>admin@campus.ma</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.credentialBadge}
              onPress={() => {
                setEmail('etudiant@campus.ma');
                setPassword('etudiant123');
                setError(null);
              }}
              activeOpacity={0.75}
            >
              <Text style={styles.badgeLabel}>Student</Text>
              <Text style={styles.badgeEmail}>etudiant@campus.ma</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Login Form */}
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Sign In</Text>

          {error && (
            <View style={styles.errorAlert}>
              <View style={styles.errorDot} />
              <Text style={styles.errorMessage}>{error}</Text>
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <TextInput
              style={styles.textInput}
              placeholder="name@campus.ma"
              placeholderTextColor={COLORS.muted}
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              editable={!loading}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              style={styles.textInput}
              placeholder="••••••••"
              placeholderTextColor={COLORS.muted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              editable={!loading}
            />
          </View>

          <TouchableOpacity
            style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.submitBtnText}>Sign In</Text>
            )}
          </TouchableOpacity>

          <Text style={styles.disclaimer}>
            Demo credentials for testing only
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    paddingBottom: 60,
  },

  /* Background Orbs */
  bgOrbTop: {
    position: 'absolute',
    top: -120,
    right: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: COLORS.accentSoft,
    opacity: 0.4,
  },
  bgOrbBottom: {
    position: 'absolute',
    bottom: -140,
    left: -110,
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: COLORS.secondarySoft,
    opacity: 0.35,
  },

  /* Hero Section */
  heroSection: {
    alignItems: 'center',
    marginBottom: 48,
    marginTop: 20,
  },
  logoBg: {
    marginBottom: 24,
    padding: 20,
    borderRadius: RADII.xl,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  brandName: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.ink,
    letterSpacing: -0.8,
    marginBottom: 6,
  },
  brandSub: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.accent,
    letterSpacing: 0.5,
  },

  /* Quick Access */
  quickSection: {
    marginBottom: 40,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.muted,
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  sectionHint: {
    fontSize: 13,
    color: COLORS.muted,
    marginBottom: 16,
    fontWeight: '500',
  },
  credentialsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  credentialBadge: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: RADII.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  badgeLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.accent,
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  badgeEmail: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.ink,
  },

  /* Form Card */
  formCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.ink,
    marginBottom: 24,
    letterSpacing: -0.5,
  },

  /* Error Alert */
  errorAlert: {
    backgroundColor: COLORS.dangerSoft,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.danger,
  },
  errorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.danger,
  },
  errorMessage: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },

  /* Input Group */
  inputGroup: {
    marginBottom: 18,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.ink,
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  textInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    backgroundColor: COLORS.backgroundAlt,
    color: COLORS.ink,
    fontWeight: '500',
  },

  /* Submit Button */
  submitBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: RADII.md,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
    ...SHADOW,
  },
  submitBtnDisabled: {
    opacity: 0.65,
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },

  /* Disclaimer */
  disclaimer: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 16,
    fontWeight: '500',
  },
});
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { MotiView } from 'moti';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONTS, SHADOWS } from '../../constants/theme';

export default function LoginScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [focusedInput, setFocusedInput] = useState<string | null>(null);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Missing Info', 'Please fill in both email and password.');
            return;
        }

        setLoading(true);
        try {
            const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';
            const response = await axios.post(`${API_URL}/api/auth/login`, {
                email,
                password
            });

            const { token, user } = response.data;
            await SecureStore.setItemAsync('userToken', token);
            await SecureStore.setItemAsync('userData', JSON.stringify(user));

            router.replace('/');
        } catch (error: any) {
            console.error(error);
            Alert.alert('Login Failed', error.response?.data?.error || 'Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={COLORS.gradients.primary}
                style={styles.background}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />

            <MotiView
                from={{ translateY: -50, opacity: 0.5 }}
                animate={{ translateY: 0, opacity: 0.8 }}
                transition={{ type: 'timing', duration: 4000, loop: true }}
                style={[styles.orb, { top: 50, right: -50, backgroundColor: COLORS.primary }]}
            />
            <MotiView
                from={{ translateY: 50, opacity: 0.5 }}
                animate={{ translateY: 0, opacity: 0.8 }}
                transition={{ type: 'timing', duration: 5000, loop: true }}
                style={[styles.orb, { bottom: 100, left: -50, backgroundColor: COLORS.secondary }]}
            />

            <SafeAreaView style={{ flex: 1 }}>
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
                    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

                        <MotiView
                            from={{ opacity: 0, translateY: 20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 1000 }}
                        >
                            <Text style={styles.title}>Welcome Back</Text>
                            <Text style={styles.subtitle}>Sign in to continue your journey.</Text>
                        </MotiView>

                        <MotiView
                            from={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'spring', delay: 300 }}
                            style={styles.cardContainer}
                        >
                            <BlurView intensity={30} tint="dark" style={styles.glassCard}>
                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Email Address</Text>
                                    <View style={[
                                        styles.inputContainer,
                                        focusedInput === 'email' && styles.inputFocused
                                    ]}>
                                        <Ionicons name="mail-outline" size={20} color={COLORS.text.secondary} style={{ marginRight: 10 }} />
                                        <TextInput
                                            style={styles.input}
                                            placeholder="hello@example.com"
                                            placeholderTextColor={COLORS.text.secondary}
                                            value={email}
                                            onChangeText={setEmail}
                                            autoCapitalize="none"
                                            keyboardType="email-address"
                                            onFocus={() => setFocusedInput('email')}
                                            onBlur={() => setFocusedInput(null)}
                                        />
                                    </View>
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Password</Text>
                                    <View style={[
                                        styles.inputContainer,
                                        focusedInput === 'password' && styles.inputFocused
                                    ]}>
                                        <Ionicons name="lock-closed-outline" size={20} color={COLORS.text.secondary} style={{ marginRight: 10 }} />
                                        <TextInput
                                            style={styles.input}
                                            placeholder="••••••••"
                                            placeholderTextColor={COLORS.text.secondary}
                                            value={password}
                                            onChangeText={setPassword}
                                            secureTextEntry
                                            onFocus={() => setFocusedInput('password')}
                                            onBlur={() => setFocusedInput(null)}
                                        />
                                    </View>
                                </View>

                                <TouchableOpacity
                                    onPress={handleLogin}
                                    disabled={loading}
                                    activeOpacity={0.8}
                                >
                                    <LinearGradient
                                        colors={COLORS.gradients.accent}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.button}
                                    >
                                        {loading ? (
                                            <ActivityIndicator color="#fff" />
                                        ) : (
                                            <Text style={styles.buttonText}>Log In</Text>
                                        )}
                                    </LinearGradient>
                                </TouchableOpacity>

                                <TouchableOpacity onPress={() => router.push('/auth/signup')} style={styles.linkButton}>
                                    <Text style={styles.linkText}>Don't have an account? <Text style={styles.linkBold}>Sign Up</Text></Text>
                                </TouchableOpacity>
                            </BlurView>
                        </MotiView>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background.darker,
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    orb: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        opacity: 0.5,
        // blurRadius: 100 // Managed via Moti/styling
    },
    keyboardView: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 24,
    },
    title: {
        fontFamily: FONTS.bold,
        fontSize: 32,
        color: COLORS.text.primary,
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontFamily: FONTS.medium,
        fontSize: 16,
        color: COLORS.text.secondary,
        textAlign: 'center',
        marginBottom: 40,
    },
    cardContainer: {
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        ...SHADOWS.medium,
    },
    glassCard: {
        padding: 24,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontFamily: FONTS.medium,
        color: COLORS.text.primary,
        marginBottom: 8,
        fontSize: 14,
        marginLeft: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    inputFocused: {
        borderColor: COLORS.secondary,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    input: {
        flex: 1,
        fontFamily: FONTS.regular,
        fontSize: 16,
        color: COLORS.text.primary,
    },
    button: {
        borderRadius: 16,
        padding: 18,
        alignItems: 'center',
        marginTop: 10,
        ...SHADOWS.glow,
    },
    buttonText: {
        fontFamily: FONTS.bold,
        color: '#fff',
        fontSize: 16,
        letterSpacing: 0.5,
    },
    linkButton: {
        marginTop: 24,
        alignItems: 'center',
    },
    linkText: {
        fontFamily: FONTS.regular,
        color: COLORS.text.secondary,
        fontSize: 14,
    },
    linkBold: {
        fontFamily: FONTS.bold,
        color: COLORS.text.accent,
    },
});

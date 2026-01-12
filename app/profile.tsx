import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { MotiView } from 'moti';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';

export default function ProfileScreen() {
    const router = useRouter();
    const [profile, setProfile] = useState<any>({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useFocusEffect(
        useCallback(() => {
            fetchProfile();
        }, [])
    );

    const fetchProfile = async () => {
        try {
            const token = await SecureStore.getItemAsync('userToken');
            if (!token) {
                router.replace('/auth/login');
                return;
            }

            const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';
            const response = await axios.get(`${API_URL}/api/auth/profile`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProfile(response.data);
        } catch (error) {
            console.error("Profile Fetch Error", error);
            Alert.alert("Error", "Could not fetch profile");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async () => {
        setSaving(true);
        try {
            const token = await SecureStore.getItemAsync('userToken');
            const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';

            const response = await axios.put(`${API_URL}/api/auth/profile`, profile, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setProfile(response.data);
            Alert.alert("Success", "Profile updated successfully!");
        } catch (error) {
            console.error("Profile Update Error", error);
            Alert.alert("Error", "Could not update profile");
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = async () => {
        await SecureStore.deleteItemAsync('userToken');
        await SecureStore.deleteItemAsync('userData');
        router.replace('/auth/login');
    };

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <LinearGradient colors={COLORS.gradients.primary} style={styles.background} />
                <ActivityIndicator size="large" color={COLORS.secondary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <LinearGradient colors={COLORS.gradients.primary} style={styles.background} />

            <ScrollView contentContainerStyle={styles.scroll}>
                <MotiView
                    from={{ opacity: 0, translateY: -20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 800 }}
                >
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
                            <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Profile</Text>
                        <TouchableOpacity onPress={() => router.push('/history')} style={styles.iconButton}>
                            <Ionicons name="time-outline" size={24} color={COLORS.text.primary} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.profileSummary}>
                        <View style={styles.avatarContainer}>
                            <LinearGradient colors={COLORS.gradients.accent} style={styles.avatarGradient}>
                                <Text style={styles.avatarText}>{profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}</Text>
                            </LinearGradient>
                        </View>
                        <Text style={styles.userName}>{profile.name || 'User'}</Text>
                        <Text style={styles.userEmail}>{profile.email || 'email@example.com'}</Text>

                        <BlurView intensity={20} style={styles.coinBadge}>
                            <Ionicons name="star" size={14} color="#FFD700" style={{ marginRight: 5 }} />
                            <Text style={styles.coinText}>{profile.coins || 0} Coins</Text>
                        </BlurView>
                    </View>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, translateY: 50 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'spring', delay: 300 }}
                    style={styles.formContainer}
                >
                    {/* Physical Stats */}
                    <BlurView intensity={20} tint="dark" style={styles.sectionCard}>
                        <View style={styles.sectionHeader}>
                            <Ionicons name="body-outline" size={20} color={COLORS.secondary} />
                            <Text style={styles.sectionTitle}>Physical Stats</Text>
                        </View>
                        <View style={styles.row}>
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Age</Text>
                                <TextInput
                                    style={styles.input}
                                    keyboardType="numeric"
                                    placeholderTextColor={COLORS.text.secondary}
                                    value={profile.age ? String(profile.age) : ''}
                                    onChangeText={(text) => setProfile({ ...profile, age: Number(text) })}
                                />
                            </View>
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Height (cm)</Text>
                                <TextInput
                                    style={styles.input}
                                    keyboardType="numeric"
                                    placeholderTextColor={COLORS.text.secondary}
                                    value={profile.height ? String(profile.height) : ''}
                                    onChangeText={(text) => setProfile({ ...profile, height: Number(text) })}
                                />
                            </View>
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Weight (kg)</Text>
                                <TextInput
                                    style={styles.input}
                                    keyboardType="numeric"
                                    placeholderTextColor={COLORS.text.secondary}
                                    value={profile.weight ? String(profile.weight) : ''}
                                    onChangeText={(text) => setProfile({ ...profile, weight: Number(text) })}
                                />
                            </View>
                        </View>
                    </BlurView>

                    {/* Fitness Goal */}
                    <BlurView intensity={20} tint="dark" style={styles.sectionCard}>
                        <View style={styles.sectionHeader}>
                            <Ionicons name="trophy-outline" size={20} color={COLORS.secondary} />
                            <Text style={styles.sectionTitle}>Fitness Goal</Text>
                        </View>
                        <View style={styles.selectionGrid}>
                            {['Weight Loss', 'Muscle Gain', 'Endurance', 'General Health'].map((goal) => (
                                <TouchableOpacity
                                    key={goal}
                                    style={[styles.selectButton, profile.fitnessGoal === goal && styles.selectButtonActive]}
                                    onPress={() => setProfile({ ...profile, fitnessGoal: goal })}
                                >
                                    <Text style={[styles.selectText, profile.fitnessGoal === goal && styles.selectTextActive]}>{goal}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </BlurView>

                    <TouchableOpacity onPress={handleUpdate} disabled={saving}>
                        <LinearGradient colors={COLORS.gradients.accent} style={styles.saveButton}>
                            {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveButtonText}>Save Changes</Text>}
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                        <Text style={styles.logoutText}>Log Out</Text>
                    </TouchableOpacity>
                </MotiView>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background.darker },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    scroll: {
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: FONTS.bold,
        color: COLORS.text.primary,
    },
    iconButton: {
        padding: 8,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 20,
    },
    profileSummary: { alignItems: 'center', marginBottom: 30 },
    avatarContainer: {
        marginBottom: 12,
        ...SHADOWS.medium,
    },
    avatarGradient: {
        width: 100,
        height: 100,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#fff',
    },
    avatarText: { fontSize: 40, fontFamily: FONTS.bold, color: '#fff' },
    userName: { fontSize: 24, fontFamily: FONTS.bold, color: COLORS.text.primary },
    userEmail: { fontSize: 14, fontFamily: FONTS.regular, color: COLORS.text.secondary, marginBottom: 12 },
    coinBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    coinText: {
        fontFamily: FONTS.bold,
        color: '#FFD700',
        fontSize: 12,
    },
    formContainer: { paddingHorizontal: 20 },
    sectionCard: {
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
    sectionTitle: { fontSize: 16, fontFamily: FONTS.bold, color: COLORS.text.primary, marginLeft: 10 },

    row: { flexDirection: 'row', justifyContent: 'space-between' },
    inputGroup: { flex: 1, marginRight: 10 },
    label: { fontSize: 12, fontFamily: FONTS.medium, color: COLORS.text.secondary, marginBottom: 6 },
    input: {
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 12,
        padding: 12,
        fontSize: 16,
        color: COLORS.text.primary,
        fontFamily: FONTS.regular,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        textAlign: 'center',
    },

    selectionGrid: { flexDirection: 'row', flexWrap: 'wrap' },
    selectButton: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        marginRight: 10,
        marginBottom: 10,
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
    selectButtonActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    selectText: { color: COLORS.text.secondary, fontSize: 12, fontFamily: FONTS.medium },
    selectTextActive: { color: 'white', fontFamily: FONTS.bold },

    saveButton: {
        padding: 18,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 10,
        ...SHADOWS.glow,
    },
    saveButtonText: { color: 'white', fontSize: 16, fontFamily: FONTS.bold },
    logoutButton: { marginTop: 24, alignItems: 'center', padding: 10 },
    logoutText: { color: '#ef4444', fontSize: 14, fontFamily: FONTS.bold }
});

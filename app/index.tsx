import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { MotiView } from 'moti';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { personalities } from '../constants/mockData';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
    const router = useRouter();
    const [selectedPersonality, setSelectedPersonality] = useState(personalities[0]);
    const [checkingAuth, setCheckingAuth] = useState(true);

    useFocusEffect(
        useCallback(() => {
            checkAuth();
        }, [])
    );

    const checkAuth = async () => {
        try {
            const token = await SecureStore.getItemAsync('userToken');
            if (!token) {
                router.replace('/auth/login');
            } else {
                setCheckingAuth(false);
            }
        } catch (error) {
            console.error("Auth Check Error", error);
            router.replace('/auth/login');
        }
    };

    const handleStart = () => {
        router.push({
            pathname: '/chat',
            params: { personality: JSON.stringify(selectedPersonality) }
        });
    };

    if (checkingAuth) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <LinearGradient colors={COLORS.gradients.primary} style={styles.background} />
                <ActivityIndicator size="large" color={COLORS.secondary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={COLORS.gradients.primary}
                style={styles.background}
            />

            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

                    <MotiView
                        from={{ opacity: 0, translateY: -20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 1000 }}
                        style={styles.header}
                    >
                        <View />
                        <TouchableOpacity
                            style={styles.profileIcon}
                            onPress={() => router.push('/profile')}
                        >
                            <BlurView intensity={20} style={styles.profileBlur}>
                                <Ionicons name="person-circle-outline" size={24} color={COLORS.text.primary} style={{ marginRight: 6 }} />
                                <Text style={styles.profileIconText}>Profile</Text>
                            </BlurView>
                        </TouchableOpacity>
                    </MotiView>

                    <MotiView
                        from={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', delay: 300 }}
                    >
                        <Text style={styles.title}>Adaptive Fitness</Text>
                        <Text style={styles.subtitle}>Your AI-powered wellness guide.</Text>
                    </MotiView>

                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', delay: 500 }}
                        style={styles.glassContainer}
                    >
                        <BlurView intensity={20} tint="dark" style={styles.glassInner}>
                            <Text style={styles.sectionTitle}>I specialize in:</Text>
                            <View style={styles.row}>
                                {['Workouts', 'Nutrition', 'Mindset'].map((tag, index) => (
                                    <LinearGradient
                                        key={tag}
                                        colors={index === 0 ? COLORS.gradients.accent : [COLORS.secondary, COLORS.primary]}
                                        style={styles.badge}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                    >
                                        <Text style={styles.badgeText}>{tag}</Text>
                                    </LinearGradient>
                                ))}
                            </View>
                        </BlurView>
                    </MotiView>

                    <View style={styles.section}>
                        <Text style={styles.sectionHeader}>Choose Your Coach Style</Text>
                        {personalities.map((p, index) => (
                            <MotiView
                                key={p.id}
                                from={{ opacity: 0, translateX: -50 }}
                                animate={{ opacity: 1, translateX: 0 }}
                                transition={{ type: 'timing', delay: 700 + (index * 100) }}
                            >
                                <TouchableOpacity
                                    style={[
                                        styles.card,
                                        selectedPersonality.id === p.id && styles.selectedCard,
                                    ]}
                                    onPress={() => setSelectedPersonality(p)}
                                    activeOpacity={0.9}
                                >
                                    <BlurView intensity={selectedPersonality.id === p.id ? 40 : 10} tint="dark" style={styles.cardBlur}>
                                        <View style={styles.cardHeader}>
                                            <View style={[styles.radioCircle, selectedPersonality.id === p.id && styles.radioSelected]} />
                                            <Text style={[styles.cardTitle, selectedPersonality.id === p.id && styles.selectedText]}>
                                                {p.name}
                                            </Text>
                                        </View>
                                        <Text style={[styles.cardDesc, selectedPersonality.id === p.id && styles.selectedText]}>
                                            {p.description}
                                        </Text>
                                    </BlurView>
                                </TouchableOpacity>
                            </MotiView>
                        ))}
                    </View>

                    <MotiView
                        from={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', delay: 1200 }}
                    >
                        <TouchableOpacity style={styles.startButton} onPress={handleStart}>
                            <LinearGradient
                                colors={COLORS.gradients.accent}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.gradientButton}
                            >
                                <Text style={styles.startText}>Start Chat</Text>
                                <Ionicons name="arrow-forward" size={24} color="#fff" style={{ marginLeft: 10 }} />
                            </LinearGradient>
                        </TouchableOpacity>
                    </MotiView>

                    <Text style={styles.disclaimer}>* I do not provide medical advice.</Text>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background.dark,
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    safeArea: {
        flex: 1,
    },
    content: {
        padding: 24,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginBottom: 20,
    },
    profileIcon: {
        borderRadius: 20,
        overflow: 'hidden',
    },
    profileBlur: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    profileIconText: {
        color: COLORS.text.primary,
        fontFamily: FONTS.bold,
        fontSize: 14,
    },
    title: {
        fontFamily: FONTS.extraBold,
        fontSize: 40,
        color: COLORS.text.primary,
        textAlign: 'center',
        marginTop: 10,
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 4 },
        textShadowRadius: 10,
    },
    subtitle: {
        fontFamily: FONTS.medium,
        fontSize: 18,
        color: COLORS.text.secondary,
        textAlign: 'center',
        marginBottom: 30,
    },
    glassContainer: {
        borderRadius: 20,
        marginBottom: 30,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        ...SHADOWS.medium,
    },
    glassInner: {
        padding: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    sectionTitle: {
        fontFamily: FONTS.bold,
        fontSize: 14,
        color: COLORS.text.primary,
        marginBottom: 12,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    badge: {
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 20,
        marginRight: 10,
        marginBottom: 8,
    },
    badgeText: {
        color: '#fff',
        fontFamily: FONTS.bold,
        fontSize: 12,
    },
    sectionHeader: {
        fontFamily: FONTS.bold,
        fontSize: 20,
        color: COLORS.text.primary,
        marginBottom: 15,
    },
    section: {
        marginBottom: 20,
    },
    card: {
        borderRadius: 16,
        marginBottom: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
        ...SHADOWS.small,
    },
    cardBlur: {
        padding: 18,
        backgroundColor: 'rgba(25, 30, 60, 0.6)',
    },
    selectedCard: {
        borderColor: COLORS.primary,
        borderWidth: 1,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    cardTitle: {
        fontFamily: FONTS.bold,
        fontSize: 18,
        color: COLORS.text.primary,
    },
    radioCircle: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: COLORS.text.secondary,
        marginRight: 10,
        backgroundColor: 'transparent',
    },
    radioSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    cardDesc: {
        fontFamily: FONTS.regular,
        fontSize: 14,
        color: COLORS.text.secondary,
        lineHeight: 20,
    },
    selectedText: {
        color: '#fff',
    },
    startButton: {
        marginTop: 10,
        borderRadius: 30,
        ...SHADOWS.glow,
    },
    gradientButton: {
        paddingVertical: 18,
        borderRadius: 30,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    startText: {
        color: '#fff',
        fontFamily: FONTS.bold,
        fontSize: 18,
        letterSpacing: 1,
    },
    disclaimer: {
        marginTop: 20,
        textAlign: 'center',
        color: 'rgba(255, 255, 255, 0.3)',
        fontSize: 12,
        fontFamily: FONTS.regular,
    },
});

import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { MotiView } from 'moti';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Markdown from 'react-native-markdown-display';
import { lifestyleData } from '../constants/mockData';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';

export default function ChatScreen() {
    const params = useLocalSearchParams();
    const defaultPersonality = { id: 'general', name: 'fitness' };

    let personality = defaultPersonality;
    try {
        if (params.personality) {
            personality = JSON.parse(params.personality as string);
        }
    } catch (e) {
        console.error("Error parsing personality", e);
    }

    const [messages, setMessages] = useState([
        { id: '1', text: `Hello! I'm your ${personality.name} fitness companion. How can I help you today?`, sender: 'ai' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now().toString(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';
            const token = await SecureStore.getItemAsync('userToken');

            const payload = {
                message: input,
                userContext: {
                    personality: personality.id,
                    lifestyleData
                }
            };

            const response = await axios.post(`${API_URL}/api/chat`, payload, {
                headers: { Authorization: `Bearer ${token}` }
            });

            const aiResponse = response.data.response || "I didn't understand that.";
            const aiMsg = { id: (Date.now() + 1).toString(), text: aiResponse, sender: 'ai', type: response.data.type };

            setMessages(prev => [...prev, aiMsg]);

        } catch (error) {
            console.error("API Error", error);
            const errorMsg = { id: (Date.now() + 1).toString(), text: "Sorry, I'm having trouble connecting to the server.", sender: 'ai' };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setLoading(false);
        }
    };

    const markdownStyles = {
        body: {
            color: COLORS.text.primary,
            fontSize: 16,
            fontFamily: FONTS.regular,
        },
        strong: {
            fontFamily: FONTS.bold,
            color: COLORS.text.accent,
        },
    };

    const renderItem = ({ item }: { item: any }) => (
        <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300 }}
            style={[styles.messageBubble, item.sender === 'user' ? styles.userBubble : styles.aiBubble]}
        >
            {item.sender === 'user' ? (
                <LinearGradient
                    colors={COLORS.gradients.accent}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradientBubble}
                >
                    <Text style={styles.userText}>{item.text}</Text>
                </LinearGradient>
            ) : (
                <View style={styles.aiContent}>
                    <Markdown style={markdownStyles}>
                        {item.text}
                    </Markdown>
                </View>
            )}
        </MotiView>
    );

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={COLORS.gradients.primary}
                style={styles.background}
            />

            <BlurView intensity={50} tint="dark" style={styles.header}>
                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>{personality.name === 'fitness' ? 'Fitness Companion' : personality.name}</Text>
                    <Text style={styles.headerSubtitle}>AI Assistant</Text>
                </View>
            </BlurView>

            <FlatList
                data={messages}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
            />

            {loading && <ActivityIndicator size="small" color={COLORS.secondary} style={{ margin: 10 }} />}

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
                <BlurView intensity={80} tint="dark" style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        value={input}
                        onChangeText={setInput}
                        placeholder="Ask about fitness..."
                        placeholderTextColor={COLORS.text.secondary}
                    />
                    <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
                        <LinearGradient
                            colors={COLORS.gradients.accent}
                            style={styles.sendGradient}
                        >
                            <Ionicons name="send" size={20} color="#fff" />
                        </LinearGradient>
                    </TouchableOpacity>
                </BlurView>
            </KeyboardAvoidingView>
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
    header: {
        paddingTop: 60,
        paddingBottom: 20,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        overflow: 'hidden',
        borderBottomWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    headerContent: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontFamily: FONTS.bold,
        color: COLORS.text.primary,
        textTransform: 'capitalize'
    },
    headerSubtitle: {
        fontSize: 12,
        fontFamily: FONTS.medium,
        color: COLORS.text.accent,
    },
    listContent: {
        padding: 20,
        paddingBottom: 40,
    },
    messageBubble: {
        maxWidth: '85%',
        marginBottom: 16,
    },
    userBubble: {
        alignSelf: 'flex-end',
    },
    aiBubble: {
        alignSelf: 'flex-start',
    },
    gradientBubble: {
        padding: 16,
        borderRadius: 20,
        borderBottomRightRadius: 4,
    },
    aiContent: {
        backgroundColor: 'rgba(255,255,255,0.08)',
        padding: 16,
        borderRadius: 20,
        borderBottomLeftRadius: 4,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    userText: {
        color: '#fff',
        fontFamily: FONTS.regular,
        fontSize: 16,
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 16,
        paddingBottom: 30, // For home indicator
        alignItems: 'center',
        borderTopWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    input: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingVertical: 12,
        marginRight: 10,
        fontSize: 16,
        color: COLORS.text.primary,
        fontFamily: FONTS.regular,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    sendButton: {
        borderRadius: 25,
        ...SHADOWS.glow,
    },
    sendGradient: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        justifyContent: 'center',
        alignItems: 'center',
    }
});

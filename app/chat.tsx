import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type Message = {
    id: string;
    text: string;
    sender: 'user' | 'bot';
};

export default function ChatScreen() {
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: "Messages will appear here.", sender: 'bot' }
    ]);
    const [inputText, setInputText] = useState('');

    // Simulation State
    const [personality, setPersonality] = useState<'A' | 'B' | 'C'>('A');
    const [daysUsed, setDaysUsed] = useState(1);
    const [showDebug, setShowDebug] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    const sendMessage = async () => {
        if (inputText.trim().length === 0) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: inputText,
            sender: 'user',
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputText('');
        setIsLoading(true);

        try {
            const history = messages.map(msg => ({
                role: msg.sender === 'user' ? 'user' : 'assistant',
                content: msg.text
            }));

            // Mock Lifestyle Data (Randomized slightly for demo variance)
            const mockLifestyle = {
                steps: 5000 + Math.floor(Math.random() * 5000), // 5k-10k
                exercise_minutes: 30 + Math.floor(Math.random() * 30), // 30-60
                sleep_hours: 6 + Math.floor(Math.random() * 3), // 6-9
            };

            // NOTE: Use 127.0.0.1 for iOS Simulator. Use 10.0.2.2 for Android Emulator.
            const response = await fetch('http://127.0.0.1:5001/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMessage.text,
                    history: history.slice(-10),
                    context: {
                        personality,
                        daysUsed,
                        lifestyle: mockLifestyle
                    }
                }),
            });

            const data = await response.json();
            if (data.error) throw new Error(data.error);

            const botResponse: Message = {
                id: (Date.now() + 1).toString(),
                text: data.response,
                sender: 'bot',
            };
            setMessages((prev) => [...prev, botResponse]);
        } catch (error) {
            console.error('Error sending message:', error);
            const errorMsg: Message = { id: Date.now().toString(), text: "Error connecting to AI.", sender: 'bot' };
            setMessages((prev) => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    const renderItem = ({ item }: { item: Message }) => (
        <View style={[styles.bubble, item.sender === 'user' ? styles.userBubble : styles.botBubble]}>
            <Text style={[styles.messageText, item.sender === 'user' ? styles.userText : styles.botText]}>{item.text}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Debug / Simulation Controls */}
            <TouchableOpacity onPress={() => setShowDebug(!showDebug)} style={styles.header}>
                <Text style={styles.debugTitle}>⚙️ Simulator Config ({personality}, Day {daysUsed})</Text>
            </TouchableOpacity>

            {showDebug && (
                <View style={styles.debugPanel}>
                    <Text style={styles.label}>Personality:</Text>
                    <View style={styles.row}>
                        {(['A', 'B', 'C'] as const).map(p => (
                            <TouchableOpacity key={p} onPress={() => setPersonality(p)} style={[styles.choice, personality === p && styles.activeChoice]}>
                                <Text style={[styles.choiceText, personality === p && styles.activeText]}>{p}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text style={styles.label}>Days Used (Stage):</Text>
                    <View style={styles.row}>
                        {[1, 5, 10].map(d => (
                            <TouchableOpacity key={d} onPress={() => setDaysUsed(d)} style={[styles.choice, daysUsed === d && styles.activeChoice]}>
                                <Text style={[styles.choiceText, daysUsed === d && styles.activeText]}>{d}d</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            )}

            <FlatList
                data={messages}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={100}
                style={styles.inputContainer}
            >
                <TextInput
                    style={styles.input}
                    value={inputText}
                    onChangeText={setInputText}
                    placeholder="Type your message..."
                    placeholderTextColor="#95a5a6"
                />
                <TouchableOpacity onPress={sendMessage} style={styles.sendButton} disabled={isLoading}>
                    <Ionicons name="send" size={24} color="#fff" />
                </TouchableOpacity>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f6fa' },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
        backgroundColor: '#2c3e50'
    },
    debugTitle: { color: '#fff', fontWeight: 'bold' },
    coinContainer: { backgroundColor: '#f1c40f', paddingVertical: 5, paddingHorizontal: 10, borderRadius: 15 },
    coinText: { fontWeight: 'bold', color: '#2c3e50' },
    debugPanel: { backgroundColor: '#34495e', padding: 10 },
    label: { color: '#bdc3c7', fontSize: 12, marginTop: 5 },
    row: { flexDirection: 'row', marginTop: 5 },
    choice: { padding: 5, marginRight: 10, borderRadius: 5, backgroundColor: '#7f8c8d' },
    activeChoice: { backgroundColor: '#27ae60' },
    choiceText: { color: '#fff', fontSize: 12 },
    activeText: { fontWeight: 'bold' },
    listContent: { padding: 20, paddingBottom: 80 },
    bubble: { maxWidth: '80%', padding: 12, borderRadius: 20, marginBottom: 10 },
    userBubble: { alignSelf: 'flex-end', backgroundColor: '#3498db', borderBottomRightRadius: 4 },
    botBubble: { alignSelf: 'flex-start', backgroundColor: '#fff', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#e0e0e0' },
    messageText: { fontSize: 16 },
    userText: { color: '#fff' },
    botText: { color: '#2c3e50' },
    inputContainer: { flexDirection: 'row', alignItems: 'center', padding: 10, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#eee' },
    input: { flex: 1, height: 44, backgroundColor: '#f5f6fa', borderRadius: 22, paddingHorizontal: 15, marginRight: 10, fontSize: 16 },
    sendButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#3498db', alignItems: 'center', justifyContent: 'center' },
});

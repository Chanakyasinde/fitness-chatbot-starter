import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Fitness Companion</Text>
            <Text style={styles.subtitle}>
                Your personal AI coach that adapts to you.
            </Text>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>What I can do:</Text>
                <Text style={styles.cardText}>• Provide daily workout plans</Text>
                <Text style={styles.cardText}>• Offer diet & wellness tips</Text>
                <Text style={styles.cardText}>• Adapt to your mood & progress</Text>
            </View>

            <Text style={styles.disclaimer}>
                * I cannot provide medical advice. Consult a doctor for health issues.
            </Text>

            <Link href="/chat" asChild>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Start Chat</Text>
                </TouchableOpacity>
            </Link>
            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#2c3e50',
    },
    subtitle: {
        fontSize: 16,
        color: '#7f8c8d',
        textAlign: 'center',
        marginBottom: 40,
    },
    card: {
        backgroundColor: '#f8f9fa',
        padding: 20,
        borderRadius: 12,
        width: '100%',
        marginBottom: 40,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 10,
        color: '#34495e',
    },
    cardText: {
        fontSize: 16,
        color: '#555',
        marginBottom: 5,
    },
    disclaimer: {
        fontSize: 12,
        color: '#95a5a6',
        textAlign: 'center',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#3498db',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

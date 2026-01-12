import { Link, router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function ModalScreen() {
  const isPresented = router.canGoBack();
  return (
    <View style={styles.container}>
      {/* Example modal content - could be used for settings etc later */}
      <Text>Modal</Text>
      {!isPresented && <Link href="../">Dismiss</Link>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

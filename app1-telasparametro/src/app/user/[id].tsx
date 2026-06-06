import { useLocalSearchParams } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

export default function Users() {
  const { id, limit } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>ID: {id}</Text>
      <Text style={styles.text}>Limite: {limit}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  text: {
    fontSize: 20,
    marginBottom: 10,

  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Movies from "./src/Movies";

export default function App() {
  return (
    <View style={styles.container}>
      <Movies nome="Dracula" ano={1942} />
      <Movies nome="Frankenstein" ano={1938} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
  },
});

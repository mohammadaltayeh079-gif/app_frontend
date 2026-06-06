import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { Colors } from '../constants/colors';

export default function RegisterScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create Account</Text>
      <Text style={styles.subheading}>
        Start with a simple and secure account setup.
      </Text>

      <View style={styles.form}>
        <AppInput placeholder="Full Name" icon="person-outline" />
        <AppInput placeholder="Email" icon="mail-outline" />
        <AppInput
          placeholder="Password"
          icon="lock-closed-outline"
          secureTextEntry
        />

        <AppButton title="Register" onPress={() => router.replace('/patient/home')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    padding: 24,
    justifyContent: 'center',
  },
  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.light.text,
    marginBottom: 8,
  },
  subheading: {
    fontSize: 16,
    color: Colors.light.subtext,
    marginBottom: 24,
  },
  form: {
    gap: 14,
  },
});
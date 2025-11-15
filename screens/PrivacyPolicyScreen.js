import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Switch } from 'react-native';

export default function PrivacyPolicyScreen({ navigation }) {
  const [checked, setChecked] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Privacy Policy</Text>

      <ScrollView style={styles.policyBox} showsVerticalScrollIndicator={false}>
        <Text style={styles.policyText}>
          <Text style={styles.bold}>Privacy Policy – Home Doctor{"\n"}</Text>

          Home Doctor respects and protects your privacy. We only collect essential
          information needed to provide healthcare services. This may include your
          name, contact information, medical history, and appointment details.{"\n\n"}

          All data is securely stored and never shared with third parties without
          your consent. Your information is used only for:{"\n"}
          • Booking doctor appointments{"\n"}
          • Managing online consultations{"\n"}
          • Providing safe medicine recommendations{"\n"}
          • Improving healthcare services{"\n\n"}

          We do not sell or misuse your data. You may request deletion of your account
          and data anytime by contacting our support.{"\n\n"}

          By accepting, you confirm that you understand and agree to our use of data
          for healthcare purposes.
        </Text>
      </ScrollView>

      <View style={styles.checkboxRow}>
        <Switch
          value={checked}
          onValueChange={setChecked}
          trackColor={{ false: '#ccc', true: '#2563eb' }}
          thumbColor={checked ? '#fff' : '#f4f3f4'}
        />
        <Text style={styles.label}>I agree to the Privacy Policy</Text>
      </View>

      <TouchableOpacity
        style={[styles.button, !checked && styles.buttonDisabled]}
        disabled={!checked}
        onPress={() => navigation.replace('Home')}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9fafb' },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 18,
    textAlign: 'center',
  },
  policyBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 16,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  policyText: { fontSize: 15, color: '#374151', lineHeight: 22 },
  bold: { fontWeight: '700', fontSize: 16, color: '#111827' },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  label: { marginLeft: 10, fontSize: 15, color: '#1f2937' },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom:18,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#9ca3af',
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '600', },
});

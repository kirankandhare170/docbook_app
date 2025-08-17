import React, { useState } from "react";
import { View } from "react-native";
import { Text, TextInput, Button, HelperText } from "react-native-paper";
import { signup } from "../services/storage";
import { theme } from "../theme/theme";

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSignup = async () => {
    setError("");
    try {
      await signup({ name, email, password });
      navigation.replace("Home");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, padding: 20, justifyContent: "center" }}>
      <Text variant="headlineLarge" style={{ fontWeight: "700", marginBottom: 8 }}>Create account 🩺</Text>
      <TextInput label="Full name" mode="outlined" value={name} onChangeText={setName} style={{ marginBottom: 10 }} />
      <TextInput label="Email" mode="outlined" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" style={{ marginBottom: 10 }} />
      <TextInput label="Password" mode="outlined" value={password} onChangeText={setPassword} secureTextEntry style={{ marginBottom: 6 }} />
      {!!error && <HelperText type="error">{error}</HelperText>}
      <Button mode="contained" onPress={onSignup} style={{ marginTop: 8 }}>Sign Up</Button>
      <Button onPress={() => navigation.goBack()} style={{ marginTop: 8 }}>Back to Login</Button>
    </View>
  );
}

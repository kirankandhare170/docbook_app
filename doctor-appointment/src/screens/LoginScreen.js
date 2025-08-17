import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Text, TextInput, Button, HelperText } from "react-native-paper";
import { login, currentUser, seedIfNeeded } from "../services/storage";
import { theme } from "../theme/theme";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    seedIfNeeded();
    currentUser().then(u => { if (u) navigation.replace("Home"); });
  }, []);

  const onLogin = async () => {
    setError("");
    try {
      await login({ email, password });
      navigation.replace("Home");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, padding: 20, justifyContent: "center" }}>
      <Text variant="headlineLarge" style={{ fontWeight: "700", marginBottom: 8 }}>Welcome 👋</Text>
      <Text variant="bodyMedium" style={{ marginBottom: 16, color: theme.colors.muted }}>Sign in to book your appointment</Text>

      <TextInput
        label="Email"
        mode="outlined"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{ marginBottom: 10 }}
      />
      <TextInput
        label="Password"
        mode="outlined"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ marginBottom: 6 }}
      />
      {!!error && <HelperText type="error">{error}</HelperText>}
      <Button mode="contained" onPress={onLogin} style={{ marginTop: 8 }}>Login</Button>
      <Button onPress={() => navigation.navigate("Signup")} style={{ marginTop: 8 }}>Create an account</Button>
    </View>
  );
}

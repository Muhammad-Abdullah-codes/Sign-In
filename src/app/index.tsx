import React from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignInScreen = () => {
  const BRAND_GREEN = "#76de33";

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/822/822143.png",
            }}
            style={styles.logo}
          />

          <Text style={styles.title}>Sign In</Text>
          <Text style={styles.subtitle}>
            Let's experience the joy of telecare AI.
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={[styles.inputBox]}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/542/542689.png",
                }}
                style={styles.inputIcon}
              />
              <TextInput
                placeholder="elementary221b@gmail.com"
                style={styles.textInput}
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputBox}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/2889/2889676.png",
                }}
                style={styles.inputIcon}
              />
              <TextInput
                placeholder="Enter your password..."
                secureTextEntry
                style={styles.textInput}
              />
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/709/709612.png",
                }}
                style={[styles.inputIcon, { opacity: 0.3 }]}
              />
            </View>
          </View>

          <Pressable
            style={[styles.mainButton, { backgroundColor: BRAND_GREEN }]}
          >
            <Text style={styles.buttonText}>Sign In →</Text>
          </Pressable>

          <View style={styles.socialRow}>
            {["facebook", "google", "instagram"].map((provider, index) => (
              <Pressable key={index} style={styles.socialBtn}>
                <Image
                  source={{
                    uri: `https://cdn-icons-png.flaticon.com/128/${provider === "google" ? "300/300221" : provider === "facebook" ? "5968/5968764" : "2111/2111463"}.png`,
                  }}
                  style={styles.socialIcon}
                />
              </Pressable>
            ))}
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <Pressable>
              <Text style={{ color: BRAND_GREEN, fontWeight: "bold" }}>
                Sign Up.
              </Text>
            </Pressable>
          </View>

          <Pressable style={{ marginTop: 10 }}>
            <Text style={{ color: BRAND_GREEN, fontWeight: "500" }}>
              Forgot your password?
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f9f9f9" },
  container: {
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 25,
  },
  logo: { width: 80, height: 80, marginBottom: 20 },
  title: { fontSize: 32, fontWeight: "800", color: "#333" },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginVertical: 10,
    marginBottom: 30,
  },
  inputGroup: { width: "100%", marginBottom: 20 },
  label: { fontWeight: "700", color: "#444", marginBottom: 8 },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 60,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  activeInput: {
    borderWidth: 2,
    borderColor: "#76de33",
  },
  inputIcon: { width: 20, height: 20, marginRight: 10 },
  textInput: { flex: 1, fontSize: 16, color: "#333" },
  mainButton: {
    width: "100%",
    height: 60,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  socialRow: { flexDirection: "row", gap: 15, marginTop: 40, marginBottom: 30 },
  socialBtn: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#eee",
  },
  socialIcon: { width: 25, height: 25 },
  footer: { flexDirection: "row", alignItems: "center" },
  footerText: { color: "#666" },
});

export default SignInScreen;

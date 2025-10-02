import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const SplashScreen = () => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const router = useRouter();

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 4,
      tension: 60,
    }).start();
  }, [scaleAnim]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[styles.logoContainer, { transform: [{ scale: scaleAnim }] }]}
      >
        <Text style={styles.logoText}>💬</Text>
      </Animated.View>
      <Text style={styles.appName}>Chatly</Text>
      <Text style={styles.tagline}>Connect. Chat. Share.</Text>
      {/* <Link href="/(auth)/login"> */}
      <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
        <Text style={styles.getStartedText}>Get Started</Text>
      </TouchableOpacity>
      {/* </Link> */}
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827", // modern dark background
    alignItems: "center",
    justifyContent: "center",
  },
  logoContainer: {
    backgroundColor: "#1F2937",
    borderRadius: 60,
    padding: 25,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  logoText: {
    fontSize: 40,
  },
  appName: {
    fontSize: 26,
    fontWeight: "700",
    color: "#F9FAFB", // light text
    marginBottom: 6,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 14,
    color: "#9CA3AF", // muted gray
    letterSpacing: 0.5,
  },
  getStartedText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});

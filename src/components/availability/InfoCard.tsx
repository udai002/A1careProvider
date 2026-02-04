import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function InfoCard() {
  return (
    <View style={styles.card}>
      <Ionicons name="calendar-outline" size={18} color="#9333EA" />
      <View style={{ marginLeft: 10 }}>
        <Text style={styles.title}>Set Your Availability</Text>
        <Text style={styles.desc}>
          Choose the days and times you're available to provide services.
          You can add multiple time slots for each day.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    margin: 16,
    padding: 14,
    borderRadius: 14,
    flexDirection: "row",
    elevation: 2
  },
  title: {
    fontWeight: "600",
    marginBottom: 4
  },
  desc: {
    fontSize: 12,
    color: "#6B7280"
  }
});

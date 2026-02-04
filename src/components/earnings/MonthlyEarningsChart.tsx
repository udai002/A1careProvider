import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function MonthlyEarningsChart() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Monthly Earnings (2024)</Text>

      <View style={styles.chartPlaceholder}>
        <Text style={styles.placeholderText}>
          Chart goes here
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    margin: 16,
    borderRadius: 16,
    padding: 16,
    top:-40 , 
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 }
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12
  },
  chartPlaceholder: {
    height: 140,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center"
  },
  placeholderText: {
    color: "#9CA3AF",
    fontSize: 12
  }
});

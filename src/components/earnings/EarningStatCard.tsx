import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

interface EarningsStatCardProps {
  icon: string;
  iconColor: string;
  value: string;
  label: string;
}

export default function EarningsStatCard({
  icon,
  iconColor,
  value,
  label
}: EarningsStatCardProps) {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={18} color={iconColor} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",

    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 }
  },
  value: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 6
  },
  label: {
    fontSize: 12,
    color: "#6B7280"
  }
});

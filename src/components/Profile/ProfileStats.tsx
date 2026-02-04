import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

interface StatItemProps {
  icon: string;
  value: string;
  label: string;
}

function StatItem({ icon, value, label }: StatItemProps) {
  return (
    <View style={styles.item}>
      <Ionicons name={icon} size={18} color="#FFFFFF" />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

export default function ProfileStats() {
  return (
    <View style={styles.container}>
      <StatItem icon="star" value="4.8" label="Rating" />
      <StatItem icon="medal-outline" value="124" label="Services" />
      <StatItem icon="cash-outline" value="₹1,24,500" label="Earned" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  item: {
    alignItems: "center",
    flex: 1
  },
  value: {
    color: "#FFFFFF",
    fontWeight: "700",
    marginTop: 4
  },
  label: {
    color: "#DBEAFE",
    fontSize: 12
  }
});

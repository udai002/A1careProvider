import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface DetailRowProps {
  label: string;
  value: string;
  valueColor?: string;
}

function DetailRow({ label, value, valueColor }: DetailRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color: valueColor || "#111827" }]}>
        {value}
      </Text>
    </View>
  );
}

export default function ProfessionalDetailsCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Professional Details</Text>

      <DetailRow label="License Number" value="MED123456" />
      <DetailRow
        label="Verification Status"
        value="Verified"
        valueColor="#22C55E"
      />
      <DetailRow label="Total Reviews" value="245" />
      <DetailRow label="Member Since" value="Jan 2023" />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    margin: 16,

    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 }
  },
  heading: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10
  },
  label: {
    color: "#6B7280",
    fontSize: 13
  },
  value: {
    fontSize: 13,
    fontWeight: "500"
  }
});

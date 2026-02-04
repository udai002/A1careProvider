import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function LifetimeSummaryCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Lifetime Summary</Text>

      <Row label="Total Earned" value="₹12,45,000" />
      <Row label="Total Withdrawn" value="₹11,00,000" />

      <View style={styles.divider} />

      <Row
        label="Available Balance"
        value="₹1,45,000"
        highlight
      />
    </View>
  );
}

interface RowProps {
  label: string;
  value: string;
  highlight?: boolean;
}

function Row({ label, value, highlight }: RowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text
        style={[
          styles.value,
          highlight && styles.highlight
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F5F7FF",
    borderRadius: 16,
    padding: 16,
    marginTop: 16,

    borderWidth: 1,
    borderColor: "#E0E7FF"
  },
  heading: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8
  },
  label: {
    fontSize: 13,
    color: "#374151"
  },
  value: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111827"
  },
  highlight: {
    color: "#16A34A",
    fontSize: 15
  },
  divider: {
    height: 1,
    backgroundColor: "#CBD5E1",
    marginVertical: 10
  }
});

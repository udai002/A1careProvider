import React from "react";
import { View, StyleSheet } from "react-native";
import EarningsStatCard from "./EarningStatCard";

export default function EarningsStatsGrid() {
  return (
    <View style={styles.grid}>
      <EarningsStatCard
        icon="calendar-outline"
        iconColor="#2563EB"
        value="₹2,500"
        label="Today"
      />
      <EarningsStatCard
        icon="calendar"
        iconColor="#A855F7"
        value="₹12,400"
        label="This Week"
      />
      <EarningsStatCard
        icon="trending-up-outline"
        iconColor="#16A34A"
        value="₹45,600"
        label="This Month"
      />
      <EarningsStatCard
        icon="stats-chart-outline"
        iconColor="#EA580C"
        value="₹5,24,000"
        label="This Year"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    paddingHorizontal: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    top:-40
  }
});

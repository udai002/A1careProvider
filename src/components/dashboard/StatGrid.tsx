import { View, StyleSheet } from "react-native";
import StatCard from "./StatCard";

export default function StatsGrid() {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <StatCard icon="calendar-outline" label="Today" value="5" sub="Services" />
        <StatCard icon="cash-outline" label="Today" value="₹2500" sub="Earned" />
      </View>

      <View style={styles.row}>
        <StatCard icon="stats-chart-outline" label="This Month" value="124" sub="Services" />
        <StatCard icon="wallet-outline" label="This Month" value="₹45600" sub="Earned" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 12
  },
  row: {
    flexDirection: "row",
    gap: 12
  }
});

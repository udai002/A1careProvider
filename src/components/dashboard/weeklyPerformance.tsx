import { View, Text, StyleSheet } from "react-native";

const data = [
  { day: "Mon", value: 18 },
  { day: "Tue", value: 22 },
  { day: "Wed", value: 15 },
  { day: "Thu", value: 20 },
  { day: "Fri", value: 25 },
  { day: "Sat", value: 12 },
  { day: "Sun", value: 12 }
];

export default function WeeklyPerformance() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weekly Performance</Text>

      <View style={styles.chart}>
        {data.map(item => (
          <View key={item.day} style={styles.barContainer}>
            <View style={[styles.bar, { height: item.value * 2 }]} />
            <Text style={styles.day}>{item.day}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#3B82F6",
    borderRadius: 16,
    marginTop:12, 
    padding: 16
  },
  title: {
    color: "#fff",
    fontWeight: "600",
    marginBottom: 16
  },
  chart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end"
  },
  barContainer: {
    alignItems: "center"
  },
  bar: {
    width: 14,
    backgroundColor: "#93C5FD",
    borderRadius: 6
  },
  day: {
    color: "#E0E7FF",
    fontSize: 11,
    marginTop: 6
  }
});

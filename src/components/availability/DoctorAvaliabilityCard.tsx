import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function DayAvailabilityCard({ day }: { day: string }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.day}>{day}</Text>
        <View style={styles.available}>
          <Ionicons name="checkbox" size={18} color="#16A34A" />
          <Text style={styles.availableText}>Available</Text>
        </View>
      </View>

      <View style={styles.timeRow}>
        <TimeBox label="Start Time" value="09:00" />
        <TimeBox label="End Time" value="17:00" />
      </View>

      <TouchableOpacity style={styles.addSlot}>
        <Text style={styles.addText}>+ Add Time Slot</Text>
      </TouchableOpacity>
    </View>
  );
}

function TimeBox({ label, value }: { label: string; value: string }) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.timeBox}>
        <Text>{value}</Text>
        <Ionicons name="time-outline" size={16} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    margin: 16,
    borderRadius: 16,
    padding: 16
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12
  },
  day: {
    fontWeight: "600"
  },
  available: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  availableText: {
    color: "#16A34A",
    fontSize: 12
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  label: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 4
  },
  timeBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: 140,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB"
  },
  addSlot: {
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#C084FC",
    borderRadius: 10,
    marginTop: 14,
    paddingVertical: 10,
    alignItems: "center"
  },
  addText: {
    color: "#9333EA",
    fontWeight: "500"
  }
});

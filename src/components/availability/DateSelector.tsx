import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface Props {
  selected: string;
  onSelect: (day: string) => void;
}

export default function DaySelector({ selected, onSelect }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Select Day</Text>

      <View style={styles.row}>
        {DAYS.map(day => (
          <TouchableOpacity
            key={day}
            style={[
              styles.day,
              selected === day && styles.active
            ]}
            onPress={() => onSelect(day)}
          >
            <Text
              style={[
                styles.text,
                selected === day && styles.activeText
              ]}
            >
              {day}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16
  },
  heading: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10
  },
  row: {
    flexDirection: "row",
    gap: 8
  },
  day: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: "#DCFCE7"
  },
  active: {
    backgroundColor: "#9333EA"
  },
  text: {
    fontSize: 12,
    color: "#166534"
  },
  activeText: {
    color: "#FFFFFF"
  }
});

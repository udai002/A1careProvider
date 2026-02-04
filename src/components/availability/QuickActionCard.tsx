import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function QuickActionsCard()  {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Quick Actions</Text>

      <Action text="Copy Monday to All Weekdays" />
      <Action text="Set Same Hours for All Days" />
      </View>
  );
}

function Action({ text }: { text: string }) {
  return (
    <TouchableOpacity style={styles.action}>
      <Text style={styles.actionText}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal:16 , 
    borderRadius: 16,
    padding: 16
  },
  heading: {
    fontWeight: "600",
    marginBottom: 10
  },
  action: {
    borderWidth: 1,
    borderColor: "#C084FC",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 8
  },
  actionText: {
    color: "#9333EA",
    fontWeight: "500"
  }
});

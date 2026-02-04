import React from "react";
import { View, Text, StyleSheet } from "react-native";

export interface Earning {
  id: string;
  name: string;
  service: string;
  time: string;
  amount: number;
}

interface EarningItemProps {
  item: Earning;
}

export default function EarningItem({ item }: EarningItemProps) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.sub}>{item.service}</Text>
        <Text style={styles.sub}>{item.time}</Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.amount}>+₹{item.amount}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>completed</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,

    flexDirection: "row",
    justifyContent: "space-between",

    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 }
  },
  left: {
    flex: 1
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827"
  },
  sub: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2
  },
  right: {
    alignItems: "flex-end",
    justifyContent: "center"
  },
  amount: {
    fontSize: 14,
    fontWeight: "700",
    color: "#16A34A"
  },
  badge: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginTop: 6
  },
  badgeText: {
    fontSize: 10,
    color: "#16A34A",
    fontWeight: "500"
  }
});

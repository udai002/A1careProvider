import React from "react";
import { View, Text, StyleSheet } from "react-native";
import EarningItem, { Earning } from "./EarningItem";
import LifetimeSummaryCard from "./LifetimeSummaryCard";

const RECENT_EARNINGS: Earning[] = [
  {
    id: "1",
    name: "John Doe",
    service: "Daily Injection",
    time: "Today, 2:30 PM",
    amount: 400
  },
  {
    id: "2",
    name: "Jane Smith",
    service: "Wound Dressing",
    time: "Today, 11:00 AM",
    amount: 500
  },
  {
    id: "3",
    name: "Robert Brown",
    service: "Elderly Care",
    time: "Yesterday, 4:00 PM",
    amount: 600
  },
  {
    id: "4",
    name: "Alice Johnson",
    service: "Daily Injection",
    time: "Dec 16, 10:00 AM",
    amount: 400
  },
  {
    id: "5",
    name: "Michael Davis",
    service: "Wound Dressing",
    time: "Dec 15, 2:30 PM",
    amount: 500
  }
];

export default function RecentEarnings() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Recent Earnings</Text>

      {RECENT_EARNINGS.map(item => (
        <EarningItem key={item.id} item={item} />
      ))}

      <LifetimeSummaryCard />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 16 , 
    top:-40
  },
  heading: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
    color: "#111827"
  }
});

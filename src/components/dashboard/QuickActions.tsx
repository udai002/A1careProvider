import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import ActionCard from "./ActionCard";

export type QuickAction = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  screen?:string , 
  mainScreen?:string
};

const ACTIONS: QuickAction[] = [
  {
    id: "bookings",
    title: "New Bookings",
    subtitle: "View pending requests",
    icon: "home-outline",
    color: "#3B82F6" , 
    mainScreen:"Tabs", 
    screen:"Home"
  },
  {
    id: "earnings",
    title: "Earnings",
    subtitle: "Check your income",
    icon: "cash-outline",
    color: "#22C55E" , 
    screen:"EarningsScreen"  , 
    mainScreen:"Main"
    
  },
  {
    id: "availability",
    title: "Availability",
    subtitle: "Set your schedule",
    icon: "calendar-outline",
    color: "#A855F7" , 
    mainScreen:"Main" , 
    screen:"Availability"
  },
  {
    id: "profile",
    title: "Profile",
    subtitle: "Manage your info",
    icon: "person-outline",
    color: "#FB923C" , 
    screen:"Profile" , 
    mainScreen:"Tabs"
  }
];

export default function QuickActions() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Quick Actions</Text>

      <View style={styles.grid}>
        {ACTIONS.map(item => (
          <ActionCard key={item.id} item={item}  />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20
  },
  heading: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    color: "white"
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12
  }
});

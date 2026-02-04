import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import ProfileStats from "./ProfileStats";

export interface ProfileSummary {
  name: string;
  specialty: string;
  experience: string;
}

export default function ProfileSummaryCard({
  name,
  specialty,
  experience
}: ProfileSummary) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={22} color="#2563EB" />
        </View>

        <View style={{ flex: 1 }}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{name}</Text>
            <Ionicons
              name="checkmark-circle"
              size={16}
              color="#22C55E"
            />
          </View>
          <Text style={styles.sub}>{specialty}</Text>
          <Text style={styles.sub}>{experience}</Text>
        </View>
      </View>

      <ProfileStats />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#3B82F6",
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 12
  },
  row: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center"
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  name: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600"
  },
  sub: {
    color: "#E0E7FF",
    fontSize: 12
  }
});

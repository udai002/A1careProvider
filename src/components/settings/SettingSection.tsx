import React from "react";
import { View, Text, StyleSheet } from "react-native";
import SettingCard, { SettingItem } from "./SettingCard";

interface SettingsSectionProps {
  title: string;
  items: SettingItem[];
}

export default function SettingsSection({
  title,
  items
}: SettingsSectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      {items.map(item => (
        <SettingCard key={item.id} item={item} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 24
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7280",
    marginBottom: 8,
    paddingHorizontal: 4
  }
});

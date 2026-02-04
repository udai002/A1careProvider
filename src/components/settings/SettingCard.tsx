import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export interface SettingItem {
  id: string;
  title: string;
  icon: string;
  iconColor: string;
  onPress?: () => void;
}

interface SettingCardProps {
  item: SettingItem;
}

export default function SettingCard({ item }: SettingCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={item.onPress}
    >
      <View style={styles.left}>
        <View
          style={[
            styles.iconBox,
            { backgroundColor: `${item.iconColor}20` }
          ]}
        >
          <Ionicons
            name={item.icon}
            size={18}
            color={item.iconColor}
          />
        </View>
        <Text style={styles.title}>{item.title}</Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={18}
        color="#9CA3AF"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 }
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center"
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827"
  }
});

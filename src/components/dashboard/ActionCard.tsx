import React from "react";
import {useNavigation} from '@react-navigation/native'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { QuickAction } from "./QuickActions";

interface ActionCardProps {
  item: QuickAction;
}


export default function ActionCard({ item   }: ActionCardProps) {

    const navigation = useNavigation<any>()

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={()=>{ item?.screen && navigation.navigate(item.mainScreen ?? "Main" , {
        screen:item?.screen
    })}}>
      <View
        style={[
          styles.iconWrapper,
          { backgroundColor: `${item.color}20` }
        ]}
      >
        <Ionicons
          name={item.icon}
          size={22}
          color={item.color}
        />
      </View>

      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: "center",

    // Shadow
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 }
  },

  iconWrapper: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
    textAlign: "center"
  },

  subtitle: {
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center"
  }
});

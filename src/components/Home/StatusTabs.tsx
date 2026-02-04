import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const tabs = ["New", "Upcoming", "Completed"];

export default function StatusTabs({ active, onChange }:any) {
  return (
    <View style={styles.container}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab}
          onPress={() => onChange(tab)}
          style={[
            styles.tab,
            active === tab && styles.activeTab
          ]}
        >
          <Text
            style={[
              styles.text,
              active === tab && styles.activeText
            ]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#F1F5F9",
    borderRadius: 10,
    padding: 4,
    marginBottom: 16
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 8
  },
  activeTab: {
    backgroundColor: "#2563EB"
  },
  text: {
    fontSize: 13,
    color: "#374151"
  },
  activeText: {
    color: "#fff",
    fontWeight: "600"
  }
});

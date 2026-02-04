import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function HomeHeader() {
  return (
    <View style={styles.container}>
      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>DS</Text>
        </View>
        <View>
          <Text style={styles.name}>Dr. John Smith</Text>
          <Text style={styles.role}>General Physician</Text>
        </View>
      </View>

      <TouchableOpacity>
        <Ionicons name="notifications-outline" size={22} />
        <View style={styles.dot} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal:20 , 
    paddingVertical:12
  },
  profile: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center"
  },
  avatarText: {
    color: "#fff",
    fontWeight: "700"
  },
  name: {
    fontSize: 16,
    fontWeight: "600"
  },
  role: {
    fontSize: 12,
    color: "#6B7280"
  },
  dot: {
    position: "absolute",
    right: 0,
    top: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "red"
  }
});

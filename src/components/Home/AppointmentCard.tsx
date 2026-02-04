import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function AppointmentCard({ data }:any) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name}>{data.name}</Text>
        <Text style={styles.badge}>New</Text>
      </View>

      <Text style={styles.subtitle}>
        {data.age} years • {data.service}
      </Text>

      <Info icon="time-outline" text={data.time} />
      <Info icon="location-outline" text={data.location} />
      <Info icon="call-outline" text={data.phone} />

      <View style={styles.footer}>
        <Text style={styles.price}>₹{data.price}</Text>

        <TouchableOpacity style={styles.reject}>
          <Text>Reject</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.accept}>
          <Text style={{ color: "#fff" }}>Accept</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.view}>
          <Text style={{ color: "#fff" }}>View Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Info({ icon, text }:any) {
  return (
    <View style={styles.infoRow}>
      <Ionicons name={icon} size={14} color="#6B7280" />
      <Text style={styles.infoText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    elevation: 3
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  name: {
    fontWeight: "600",
    fontSize: 16
  },
  badge: {
    backgroundColor: "#FEF3C7",
    color: "#92400E",
    fontSize: 11,
    paddingHorizontal: 8,
    borderRadius: 6
  },
  subtitle: {
    color: "#6B7280",
    marginVertical: 6
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginVertical: 3
  },
  infoText: {
    fontSize: 13,
    color: "#374151"
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12
  },
  price: {
    fontWeight: "700",
    color: "#16A34A"
  },
  reject: {
    padding: 8
  },
  accept: {
    backgroundColor: "#2563EB",
    padding: 8,
    borderRadius: 6
  },
  view: {
    backgroundColor: "#16A34A",
    padding: 8,
    borderRadius: 6
  }
});

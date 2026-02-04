import { View, Text, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

interface StatCardProps {
    icon:any ;
    label:string ; 
    value:string ;
    sub:string;
}

export default function StatCard({ icon, label, value, sub }:StatCardProps) {
  return (
    <View style={styles.card}>
      <View style={{flexDirection:"row", gap:5 ,alignItems:"center" ,}}>
      <Ionicons name={icon} size={18} color="#fff" />
      <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.sub}>{sub}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#3B82F6",
    borderRadius: 14,
    padding: 16,
    flexGrow:1
  },
  label: {
    color: "#DBEAFE",
    fontSize: 12,
    marginTop: 8
  },
  value: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginVertical: 4
  },
  sub: {
    color: "#E0E7FF",
    fontSize: 12
  }
});

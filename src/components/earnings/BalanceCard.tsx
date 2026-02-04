import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

interface BalanceCardProps {
  balance: string;
  onViewWallet?: () => void;
}

export default function BalanceCard({
  balance,
  onViewWallet
}: BalanceCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Ionicons name="cash-outline" size={18} color="#FFFFFF" />
        <Text style={styles.label}>Available Balance</Text>
      </View>

      <Text style={styles.amount}>{balance}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onViewWallet}
        activeOpacity={0.85}
      >
        <Ionicons name="wallet-outline" size={16} color="#16A34A" />
        <Text style={styles.buttonText}>View Wallet</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#16A34A",
    margin: 16,
    borderRadius: 16,
    padding: 16
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  label: {
    color: "#DCFCE7",
    fontSize: 12
  },
  amount: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
    marginVertical: 10
  },
  button: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6
  },
  buttonText: {
    color: "#16A34A",
    fontWeight: "600"
  }
});

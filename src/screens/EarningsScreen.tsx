import React from "react";
import {useNavigation} from '@react-navigation/native'
import { ScrollView, StatusBar, StyleSheet, View } from "react-native";
import EarningsHeader from "../components/earnings/EarningsHeader";
import BalanceCard from "../components/earnings/BalanceCard";
import EarningsStatsGrid from "../components/earnings/EarningsStatsGrid";
import MonthlyEarningsChart from "../components/earnings/MonthlyEarningsChart";
import { SafeAreaView } from "react-native-safe-area-context";
import RecentEarnings from "../components/earnings/RecentEarnings";

export default function Earnings() {
    const navigation = useNavigation<any>()
  return (<>
    <StatusBar backgroundColor="#16A34A" />
    <SafeAreaView style={{flex:1 , backgroundColor:"white" }}>
    <ScrollView style={styles.container}>
        <View style={styles.mainBalanceContainer}>
             <EarningsHeader title="Earnings" onBack={()=>navigation.goBack()} />
      <BalanceCard balance="₹1,45,000" />
        </View>
     
      <EarningsStatsGrid />
      <MonthlyEarningsChart />
      <RecentEarnings/>
    </ScrollView>
    </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#16A34A"
  } , 
   mainBalanceContainer:{
        backgroundColor:"#16A34A",
        paddingBottom:30
   }
});

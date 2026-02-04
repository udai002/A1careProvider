import { ScrollView, StyleSheet, Text, View } from "react-native";
import DashboardHeader from "../components/Home/HomeHeader";
import StatsGrid from "../components/dashboard/StatCard";
import WeeklyPerformance from "../components/dashboard/weeklyPerformance";
import HomeHeader from "../components/Home/HomeHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from 'react-native-vector-icons/AntDesign';
import QuickActions from "../components/dashboard/QuickActions";

export default function Dashboard() {
  return (<SafeAreaView style={{flex:1}}>
     <HomeHeader/>
  
    <ScrollView style={styles.container}>
        <Text style={{fontSize:24 , color:"white" , fontWeight:"bold"}}>Dashboard</Text>
       <View style={styles.gridContainer}>
      <StatsGrid label="Earning" value="24K" sub="12" icon={"wallet"} />
      <StatsGrid label="Earning" value="24K" sub="12" icon={"wallet"} />
       </View>
        <View style={styles.gridContainer}>
      <StatsGrid label="Earning" value="24K" sub="12" icon={"wallet"} />
      <StatsGrid label="Earning" value="24K" sub="12" icon={"wallet"} />
       </View>
      <WeeklyPerformance />
      <QuickActions/>
      <View style={{height:40}}>

      </View>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563EB",
    padding:20 , 
    
  } , 
  gridContainer:{
    flexDirection:"row",
    gap:4 , 
    flexWrap:'wrap' ,  
    marginTop:8
  }
});

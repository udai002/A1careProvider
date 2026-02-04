import React, { useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, Text, View } from "react-native";
import AvailabilityHeader from "../components/availability/AvailabilityHeader";
import InfoCard from "../components/availability/InfoCard";
import DaySelector from "../components/availability/DateSelector";
import DayAvailabilityCard from "../components/availability/DoctorAvaliabilityCard";
import QuickActionsCard from "../components/availability/QuickActionCard";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Availability() {
  const [selectedDay, setSelectedDay] = useState("Mon");

  return (
    <>
    <SafeAreaView style={{flex:1}}>
      <AvailabilityHeader />
      <ScrollView style={styles.container}>
        <InfoCard />
        <DaySelector selected={selectedDay} onSelect={setSelectedDay} />
        <DayAvailabilityCard day="Monday" />
        <QuickActionsCard />
      </ScrollView>

    <View style={styles.saveButtonContainer}>

      <TouchableOpacity style={styles.saveBtn}>
        <Text style={styles.saveText}>Save Availability</Text>
      </TouchableOpacity>
    </View>
      </SafeAreaView>
    </>

  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F8FAFC" , 
    padding:6
  },
  saveBtn: {
    backgroundColor: "#9333EA",
    paddingVertical: 14,
    alignItems: "center", 
    margin:16 , 
    width:"100%" , 
    borderRadius:12
    
  },
  saveButtonContainer:{
    position:"absolute" , 
    bottom:10 , 
    alignItems:"stretch" , 
    width:"90%"
  } ,
  saveText: {
    color: "#FFFFFF",
    fontWeight: "600"
  }
});

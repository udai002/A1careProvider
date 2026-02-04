import React from "react";
import { ScrollView, StatusBar, StyleSheet } from "react-native";
import ProfileHeader from "../components/Profile/ProfileHeader";
import ProfileSummaryCard from "../components/Profile/ProfileSummaryCard";
import ProfessionalDetailsCard from "../components/Profile/ProfileDetailsCard";
import { SafeAreaView } from "react-native-safe-area-context";
import Settings from "../components/settings/SettingScreen";

export default function Profile() {
  return (
    <>
        <StatusBar backgroundColor={"#2563EB"}/>
    <SafeAreaView style={{flex:1}}>
    <ScrollView style={styles.container}>
      <ProfileHeader title="My Profile" />

      <ProfileSummaryCard
        name="Dr. John Smith"
        specialty="General Physician"
        experience="15 years experience"
      />

      <ProfessionalDetailsCard />
      <Settings/>
    </ScrollView>
    </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563EB"
  }
});

import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import SettingsSection from "./SettingSection";
import { SettingItem } from "./SettingCard";

export default function Settings() {
  const accountSettings: SettingItem[] = [
    {
      id: "editProfile",
      title: "Edit Profile",
      icon: "create-outline",
      iconColor: "#2563EB"
    },
    {
      id: "availability",
      title: "Availability Settings",
      icon: "calendar-outline",
      iconColor: "#22C55E"
    },
    {
      id: "earnings",
      title: "Earnings & Payments",
      icon: "cash-outline",
      iconColor: "#16A34A"
    },
    {
      id: "wallet",
      title: "Wallet",
      icon: "wallet-outline",
      iconColor: "#3B82F6"
    },
    {
      id: "bank",
      title: "Bank Details",
      icon: "card-outline",
      iconColor: "#A855F7"
    }
  ];

  const professionalSettings: SettingItem[] = [
    {
      id: "documents",
      title: "Documents & Certificates",
      icon: "document-text-outline",
      iconColor: "#FB923C"
    },
    {
      id: "verification",
      title: "Verification Status",
      icon: "shield-checkmark-outline",
      iconColor: "#6366F1"
    },
    {
        id:"Reviews" , 
        title:"Reviews and Ratings", 
        icon:'star-outline' , 
        iconColor:"#ff9169"
    }
  ];

  const AppSettings : SettingItem[] = [
    {
        id:"Notifications"  , 
        title:"Notifications" ,
        icon:"bell" , 
        iconColor:"#ff8052"
    } ,
    {
        id:"Help"  , 
        title:"Help and Support" ,
        icon:"audio" , 
        iconColor:"#ff8052"
    } ,
     {
        id:"App"  , 
        title:"App settings" ,
        icon:"settings-outline" , 
        iconColor:"#727272"
    } ,
  ]

  return (
    <ScrollView style={styles.container}>
      <SettingsSection title="ACCOUNT" items={accountSettings} />
      <SettingsSection
        title="PROFESSIONAL"
        items={professionalSettings}
      />
      <SettingsSection 
      title="App Settings"
      items={AppSettings}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 16
  }
});

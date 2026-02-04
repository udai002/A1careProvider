import { ScrollView } from "react-native";
import { useState } from "react";
import HomeHeader from "../components/Home/HomeHeader";
import StatusTabs from "../components/Home/StatusTabs";
import AppointmentCard from "../components/Home/AppointmentCard";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const [activeTab, setActiveTab] = useState("New");

  return (
    <SafeAreaView>
    <ScrollView style={{ padding: 16 }}>
      <HomeHeader />
      <StatusTabs active={activeTab} onChange={setActiveTab} />

      <AppointmentCard
        data={{
          name: "John Doe",
          age: 45,
          service: "Daily Injection",
          time: "Today, 2:00 PM",
          location: "Andheri West, Mumbai",
          phone: "+91 98765 43210",
          price: 400
        }}
      />
    </ScrollView>
    </SafeAreaView>
  );
}

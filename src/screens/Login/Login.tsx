import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Modal
} from "react-native";
import { COLORS } from "../../utils/COLORS";
import CustomInput from "../../components/UI/CustomInput";
import CustomButton from "../../components/UI/customButton";
import PrimaryButton from "../../components/UI/PrimaryButton";
import BottomLoginModal from "../../components/Login/LoginForm";

export default function Login() {

  const [openModal  , setOpenModal] = useState<boolean>(false);

  console.log("modal is triggerign", openModal)
  return ( 
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Top Section */}
        <View style={styles.topSection}>

          <View style={{ alignItems: "center" }}>

            <Text style={styles.title}>A1care Provider</Text>
            <Text style={styles.subtitle}>
              Manage all your booking and consultations at one place
            </Text>
          </View>
          <Image
            source={require("../../assets/hospital.png")}
            style={styles.image}
            resizeMode="contain"
          />
              <View style={{ padding: 24 }}>
          <PrimaryButton title="Get Started" onPress={()=>setOpenModal(true)} />
        </View>
        </View>
       <BottomLoginModal visible={openModal} onClose={()=>setOpenModal(false)}  />       
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF"
  },
  container: {
    flex: 1,
    justifyContent: "space-around"
  },

  /* Top */
  topSection: {
    alignItems: "stretch",
    marginTop: 100,
    paddingHorizontal: 16,
    gap: 30
  },
  image: {
    width: "100%",
    height: 230
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginTop: 20,
    color: COLORS.textDark
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 6,
    textAlign: "center" , 
    width:"90%"
  },

  /* Card */
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 24,
    borderRadius: 18,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5
  }
});

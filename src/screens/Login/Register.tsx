import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "../../components/UI/PrimaryButton";
import { useGetRolesQuery, useRegisterStaffMutation } from "../../redux/api/StaffSlice";

export default function Register({navigation}:any) {

    
  const {data:roles , isLoading:roleLoading , error} = useGetRolesQuery("ROLE")
  console.log("this is roles" , roles) 

  const [name, setName] = useState("");
  const [roleId, setRoleId] = useState("");
  const [gender, setGender] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [about, setAbout] = useState("");

  const [startDate, setStartDate] = useState<Date | null>(null);
  const [workStartTime, setWorkStartTime] = useState<Date | null>(null);
  const [workEndTime, setWorkEndTime] = useState<Date | null>(null);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);
  const [errors , setErrors] = useState<any>("")

  const [registerStaff, { isLoading, isSuccess, error: registerError }] =
  useRegisterStaffMutation();

  const handleRegister = async () => {
  const newErrors: Record<string, string> = {};

  if (!name.trim()) {
    newErrors.name = "Name is required";
  }

  if (!roleId) {
    newErrors.roleId = "Role is required";
  }

  if (!gender) {
    newErrors.gender = "Gender is required";
  }

  if (!specialization.trim()) {
    newErrors.specialization = "Specialization is required";
  }

  if (!startDate) {
    newErrors.startDate = "Starting experience date is required";
  }

  if (!workStartTime || !workEndTime) {
    newErrors.workingHours = "Working hours are required";
  } else if (workEndTime <= workStartTime) {
    newErrors.workingHours = "End time must be after start time";
  }

  if (!about.trim()) {
    newErrors.about = "About section is required";
  } else if (about.length < 20) {
    newErrors.about = "About must be at least 20 characters";
  }

  setErrors(newErrors);

  if (Object.keys(newErrors).length > 0) {
    return; // ❌ stop submission
  }

  // ✅ All validations passed
  const payload = {
    name,
    roleId,
    gender,
    specialization,
    startDate,
    workingHours: `${workStartTime}-${workEndTime}`,
    about
  };

  console.log("Register payload:", payload);

   try {
    await registerStaff(payload).unwrap();
    console.log("Staff registered successfully");
    navigation.navigate("Tabs" , {
        screen:"Home"
    })
  } catch (err: any) {
    console.log(" Registration failed:", err?.data?.message || err);
  }

};


  return (
    <SafeAreaView>
    <ScrollView contentContainerStyle={styles.container}>
      {/* Name */}
      <Text style={{fontWeight:"700" , textAlign:"center" , fontSize:21}}>Registration</Text>
      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter name"
      />

      {/* Role */}
      <Text style={styles.label}>Role</Text>
      <View style={styles.pickerWrapper}>
        <Picker selectedValue={roleId} style={{color:"black"}} onValueChange={setRoleId}>
          <Picker.Item label="Select role" value="" />
          {roles && roles.data.map((item:any)=><Picker.Item label={item.name} value={item._id} />)}
        
          <Picker.Item label="Nurse" value="nurse" />
          <Picker.Item label="Admin" value="admin" />
        </Picker>
      </View>

      {/* Gender */}
      <Text style={styles.label}>Gender</Text>
      <View style={styles.pickerWrapper}>
        <Picker selectedValue={gender} style={{color:"black"}} onValueChange={setGender}>
          <Picker.Item label="Select gender" value="" />
          <Picker.Item label="Male" value="male" />
          <Picker.Item label="Female" value="female" />
          <Picker.Item label="Other" value="other" />
        </Picker>
      </View>

      {/* Specialization */}
      <Text style={styles.label}>Specialization</Text>
      <TextInput
        style={styles.input}
        value={specialization}
        onChangeText={setSpecialization}
        placeholder="Eg: Cardiologist"
      />

      {/* Starting Experience */}
      <Text style={styles.label}>Starting Experience</Text>
      <Pressable style={styles.selector} onPress={() => setShowDatePicker(true)}>
        <Text>
          {startDate ? startDate.toDateString() : "Select start date"}
        </Text>
      </Pressable>

      {showDatePicker && (
        <DateTimePicker
          value={startDate || new Date()}
          mode="date"
          display="default"
          onChange={(_, date) => {
            setShowDatePicker(false);
            if (date) setStartDate(date);
          }}
        />
      )}

      {/* Working Hours */}
      <Text style={styles.label}>Working Hours</Text>

      <Pressable
        style={styles.selector}
        onPress={() => setShowStartTimePicker(true)}
      >
        <Text>
          {workStartTime
            ? workStartTime.toLocaleTimeString()
            : "Start Time"}
        </Text>
      </Pressable>

      <Pressable
        style={styles.selector}
        onPress={() => setShowEndTimePicker(true)}
      >
        <Text>
          {workEndTime ? workEndTime.toLocaleTimeString() : "End Time"}
        </Text>
      </Pressable>

      {showStartTimePicker && (
        <DateTimePicker
          value={workStartTime || new Date()}
          mode="time"
          onChange={(_, time) => {
            setShowStartTimePicker(false);
            if (time) setWorkStartTime(time);
          }}
        />
      )}

      {showEndTimePicker && (
        <DateTimePicker
          value={workEndTime || new Date()}
          mode="time"
          onChange={(_, time) => {
            setShowEndTimePicker(false);
            if (time) setWorkEndTime(time);
          }}
        />
      )}

      {/* About */}
      <Text style={styles.label}>About</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        multiline
        value={about}
        onChangeText={setAbout}
        placeholder="Write about yourself"
      />
        {errors && <Text>{Object.values(errors).join("/")}</Text>}
      {/* Submit */}
      <View style={{marginTop:12}}>
      <PrimaryButton title="Register"  onPress={handleRegister} loading={isLoading} disabled={isLoading} />
      </View>
    </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  label: {
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 14
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12
  },
  textArea: {
    height: 100,
    textAlignVertical: "top"
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10
  },
  selector: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 14
  },
  submitBtn: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 12,
    marginTop: 30,
    alignItems: "center"
  },
  submitText: {
    color: "#fff",
    fontWeight: "600"
  }
});

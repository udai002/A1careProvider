import React, { SetStateAction, useEffect, useRef, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Modal,
    Animated,
    TouchableWithoutFeedback,
    KeyboardAvoidingView,
    Platform,
    TextInput,
    Pressable
} from "react-native";
import { COLORS } from "../../utils/COLORS";
import CustomInput from "../UI/CustomInput";
import PrimaryButton from "../UI/PrimaryButton";
import AntDesign from 'react-native-vector-icons/AntDesign';
import { BASE_URL, useAppContext } from "../../context/AppContext";
import { getOtpSession, saveOtpSession } from "../../utils/otpSessionStorage";
import axios from "axios";
import { resetGenericPassword } from "react-native-keychain";
import { saveJWTToken } from "../../utils/authSessionStorage";

interface Props {
    visible: boolean;
    onClose: () => void;
    onSubmit?: (mobile: string) => void;
}

interface otpFormProps {
    length?: number;
    onComplete?: (otp: string) => void;
    sessionId:string , 
    maskMobileNumber:string
}

const MobileNumberForm = ({ setOtpSession }: { setOtpSession: React.Dispatch<SetStateAction<any>> }) => {

    const [mobileNumber, setMobileNumber] = useState("")

    const { authLoading, sendOtp } = useAppContext()

    return <>  <View style={styles.handle} />
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
            <View style={{ padding: 6, justifyContent: "center", alignItems: "center", borderColor: "black", borderWidth: 1, borderRadius: 20 }}>
                <AntDesign name="user" color="#000" size={24} />
            </View>
            <View style={{ marginTop: 10 }}>
                <Text style={{ fontWeight: '500' }}>Let's Continue with your number</Text>
            </View>

        </View>
        <CustomInput
            label="Mobile Number"
            placeholder="Enter mobile number"
            keyboardType="phone-pad"
            onChangeText={(text) => setMobileNumber(text)}
            value={mobileNumber}
        />

        <PrimaryButton title="Get OTP" loading={authLoading} onPress={async () => {
            if (!mobileNumber) {
                console.log("please enter number....")
                return;
            }
            const response = await sendOtp(mobileNumber)
            setOtpSession(response.data.otpSessionId)
            console.log("this is the session id we are saving right now", response.data.otpSessionId)
            saveOtpSession(response.data.otpSessionId, mobileNumber)

        }} /></>
}


const OtpForm = ({ length = 6, onComplete , maskMobileNumber , sessionId }: otpFormProps) => {
    const [otp, setOtp] = useState<string[]>(Array(length).fill(""));
    const inputs = useRef<TextInput[]>([]);

    const {authLoading, verifyOtp} = useAppContext()

    const handleChange = (value: string, index: number) => {
        if (!/^\d?$/.test(value)) return; // allow only single digit

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < length - 1) {
            inputs.current[index + 1].focus();
        }

        if (newOtp.every(d => d !== "")) {
            onComplete?.(newOtp.join(""));
        }
    };

    const handleOtpSubmisson  = async ()=>{
        const formatedOtp = otp.join("")
        console.log("this is the otp user entered", formatedOtp)
        const otpSession = await getOtpSession()
       await  verifyOtp(otpSession?.sessionId as string , otpSession?.maskedMobile as string, formatedOtp)
        
    }

    const handleKeyPress = (key: string, index: number) => {
        if (key === "Backspace" && otp[index] === "" && index > 0) {
            inputs.current[index - 1].focus();
        }
    };

    return (<>
        <View style={styles.handle} />
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
            <View style={{ marginTop: 10 }}>
                <Text style={{ fontWeight: '500', marginBottom: 3 }}>Enter OTP that sent your mobile number</Text>
                <Text>{maskMobileNumber}</Text>
            </View>

        </View>
        <Pressable onPress={() => inputs.current[0].focus()}>

            <View style={styles.otpContainer}>
                {otp.map((digit, index) => (
                    <TextInput
                        key={index}
                        ref={ref => {
                            if (ref) inputs.current[index] = ref;
                        }}
                        style={[
                            styles.input,
                            digit && styles.filled
                        ]}
                        keyboardType="number-pad"
                        maxLength={1}
                        value={digit}
                        onChangeText={value => handleChange(value, index)}
                        onKeyPress={({ nativeEvent }) =>
                            handleKeyPress(nativeEvent.key, index)
                        }
                        autoFocus={index === 0}
                        textAlign="center"
                    />
                ))}
            </View>
        </Pressable>
        <PrimaryButton title="Verify OTP" onPress={handleOtpSubmisson} />
    </>)
}



export default function BottomLoginModal({
    visible,
    onClose,
    onSubmit
}: Props) {

    const [otpSession, setOtpSession] = useState<string | null>(null)
    const slideAnim = useRef(new Animated.Value(300)).current;
    const [maskNumber , setMaskNumber] = useState("")

    const setOtpSessionInit = async () => {
        const getSession = await getOtpSession()
        if (!getSession) return;
        try {
            const checkOtpSessionId = await axios.post(`${BASE_URL}/api/doctor/auth/otp/status`, { otpSessionId: getSession.sessionId })
            console.log("checking for session id", checkOtpSessionId)
            setOtpSession(getSession.sessionId)
            setMaskNumber(getSession.maskedMobile)
        } catch (error) {
            setOtpSession(null)
            console.log("Error in getting session id", error)
            resetGenericPassword()
        }
    }

    useEffect(() => {
        Animated.timing(slideAnim, {
            toValue: visible ? 0 : 300,
            duration: 250,
            useNativeDriver: true
        }).start();

        setOtpSessionInit()

    }, [visible, onClose]);

    return (
        <Modal transparent visible={visible} animationType="none">
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.backdrop} />
            </TouchableWithoutFeedback>

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.wrapper}
            >
                <Animated.View
                    style={[
                        styles.container,
                        { transform: [{ translateY: slideAnim }] }
                    ]}
                >
                    {otpSession ? <OtpForm sessionId={otpSession} maskMobileNumber={maskNumber} /> : <MobileNumberForm setOtpSession={setOtpSession} />}
                    {/* <OtpForm /> */}
                </Animated.View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)"
    },
    wrapper: {
        position: "absolute",
        bottom: 0,
        width: "100%"
    },
    container: {
        backgroundColor: "#fff",
        padding: 24,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: -6 },
        elevation: 12
    },
    otpContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 20
    },
    input: {
        width: 48,
        height: 56,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: COLORS.gray,
        fontSize: 20,
        fontWeight: "600",
        color: COLORS.textDark,
        backgroundColor: "#fff"
    },
    filled: {
        borderColor: COLORS.primary
    },
    handle: {
        width: 40,
        height: 4,
        backgroundColor: "#ccc",
        borderRadius: 4,
        alignSelf: "center",
        marginBottom: 14
    },
    title: {
        fontSize: 20,
        fontWeight: "600",
        color: COLORS.textDark,
        marginBottom: 4
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.gray,
        marginBottom: 20
    }
});

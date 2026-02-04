import * as Keychain from "react-native-keychain";

const SERVICE = "otp-session";

interface OtpSessionPayload {
  sessionId: string;
  maskedMobile: string;
}

export const saveOtpSession = async (
  sessionId: string,
  maskedMobile: string
) => {
  await Keychain.setGenericPassword(
    "otp",
    JSON.stringify({ sessionId, maskedMobile }),
    { service: SERVICE }
  );
};

export const getOtpSession = async (): Promise<OtpSessionPayload | null> => {
  const creds = await Keychain.getGenericPassword({ service: SERVICE });
  return creds ? JSON.parse(creds.password) : null;
};

export const clearOtpSession = async () => {
  await Keychain.resetGenericPassword({ service: SERVICE });
};

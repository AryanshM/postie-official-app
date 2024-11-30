import { useRouter } from "expo-router";

export const navigateToLogin = () => {
  const router = useRouter();
  router.replace("/(auth)/signIn/phoneNumberVerify");
};

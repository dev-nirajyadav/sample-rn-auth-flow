import { RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

export type RootStackParamList = {
  Login: undefined;
  OtpInput: { phoneOrEmail: string };
  Home: undefined;
};

export type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;
export type OtpScreenRouteProp = RouteProp<RootStackParamList, 'OtpInput'>;
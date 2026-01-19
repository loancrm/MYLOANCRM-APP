import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View
} from "react-native";
import Ionicons from 'react-native-vector-icons/Ionicons';
import { resetSubs } from '../features/subscriptions/slice';
import { useAppDispatch } from '../hooks/hook';
import { useLogin } from "../hooks/useLogin";
import CustomLoading from "../ui/customLoader";
import CustomSubmitButton from "../ui/customSubmitButton";
import CustomInputField from "../ui/customTextField";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const LoginForm = React.memo(({ navigation }: any) => {
const dispatch = useAppDispatch()
  const { formik,loading } = useLogin(navigation);
  const [showPassword, setShowPassword] = useState(false);

useEffect(() => {
  dispatch(resetSubs())
},[dispatch])

  return (
   
    <>
      {/* Setting StatusBar to translucent to allow background behind notch */}
      {/* <StatusBar translucent backgroundColor="transparent" /> */}
      {/* Full screen background container ignoring notch */}
      <SafeAreaView style={styles.fullScreenBackground}>
        
        <LinearGradient
          colors={['rgba(162, 224, 236, 0.78)', 'rgba(254, 255, 255, 1)', 'rgba(255, 255, 255, 1)']}
          style={styles.linearGradient}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        >
          <KeyboardAvoidingView
          style={{flex: 1, width: '100%'}}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 200}
        >
        <View style={{padding: 30, width: '100%'}}>
          <Image source={require("../../assets/logo.png")} style={styles.image}/>
          <View style={{marginBottom:20, alignItems: 'center'}}>
            <Text style={{fontSize: 32, fontWeight: 'bold', marginBottom: 10}}>Welcome Back</Text>
            <Text style={{fontSize: 12, maxWidth: 300}}>Please enter your details below to acess your account</Text>
          </View>
          <ScrollView>
         
            <CustomInputField
              label="Email or Phone Number"
              style={styles.input}
               placeholder="Enter your email or phone number"
                  value={formik.values.username}
                  onChangeText={formik.handleChange("username")}
                  onBlur={formik.handleBlur("username")}
              errorMessage={
                formik.touched.username && formik.errors.username
                  ? formik.errors.username
                  : undefined
              }
            />
   
         
            <CustomInputField
                  label="Password"
              secureTextEntry={!showPassword}
              style={styles.input}
              rightIcon={showPassword ? <Ionicons name="eye" size={24} color="gray" /> : <Ionicons name="eye-off" size={24} color="gray" />}
              onRightIconPress={() => setShowPassword(!showPassword)}
              placeholder='Password'
              value={formik.values.password}
              onChangeText={formik.handleChange('password')}
              errorMessage={
                formik.touched.password && formik.errors.password
                  ? formik.errors.password
                  : undefined
              }
            />

  {
                  loading ?

                  <CustomLoading />
                  :

            <CustomSubmitButton
              title="Sign In"
              onPress={formik.handleSubmit}
              loading={loading}
              disabled={!formik.isValid || loading}
              buttonStyle={styles.signupButton}
              textStyle={styles.signupBtnText}
            />
  }
          </ScrollView>
        </View>
        <Text style={styles.footerText}>
           Don't have an account?{" "}
              <Text
                onPress={() => navigation.navigate("Registration")}
                style={styles.footerLink}
              >
                Sign Up
              </Text>
          </Text>
        </KeyboardAvoidingView>
        </LinearGradient>
      </SafeAreaView>
      <StatusBar backgroundColor={'rgba(162, 224, 236, 0.78)'} />
    </>
  );
});

const styles = StyleSheet.create({
  fullScreenBackground: {
    flex: 1,
  },
  linearGradient: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
  },
  keyboardAvoiding: {
    flex: 1,
    width:'95%'
  },
  image: {
    width: SCREEN_WIDTH * 0.7,
    height: SCREEN_WIDTH * 0.2,
    marginBottom: 30,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  subtitle: {
    fontSize: SCREEN_WIDTH > 400 ? 18 : 16,
    marginBottom: 10,
    color: "#444",
    fontWeight: "600",
  },
  input: {
    // padding: SCREEN_WIDTH > 400 ? 16 : 12,
    paddingVertical: SCREEN_WIDTH > 400 ? 14 : 10,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    width: "100%",
  },
  otpButton: {
    backgroundColor: "#a89ae6",
    height: 46,
    paddingHorizontal: 16,
    borderTopRightRadius: 7,
    borderBottomRightRadius: 7,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: -7,
    minWidth: 100,
  },
  otpButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: SCREEN_WIDTH > 400 ? 15 : 13,
  },
  eyeIcon: {
    paddingHorizontal: 14,
    position: "absolute",
    right: 0, 
    zIndex: 1,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  signupButton: {
    width: "100%",
    backgroundColor: "rgba(0, 157, 255, 1)",
    paddingVertical: SCREEN_WIDTH > 400 ? 16 : 12,
    borderRadius: 7,
    marginTop: 10,
    marginBottom: 16,
    alignItems: "center",
  },
  signupBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: SCREEN_WIDTH > 400 ? 18 : 16,
  },
  footerText: {
    color: "#888",
    textAlign: "center",
    fontSize: SCREEN_WIDTH > 400 ? 16 : 14,
  },
  footerLink: {
    color: "rgba(0, 132, 214, 1)",
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
  error: {
    color: "red",
    alignSelf: "flex-start",
    marginBottom: 6,
    marginLeft: 5,
    fontSize: SCREEN_WIDTH > 400 ? 13 : 11,
  },
});

export default LoginForm;
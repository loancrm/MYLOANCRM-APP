import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from "react";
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
  TouchableOpacity,
  View,
} from "react-native";
import { useRegistration } from "../hooks/useRigstration";
import CustomSubmitButton from "../ui/customSubmitButton";
import CustomInputField from "../ui/customTextField";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const Registration = React.memo(({ navigation }: any) => {
  const {
    formik,
    loading,
    error,
    handleSendOtp,
    handleVerifyOtp,
    showOtp,
  } = useRegistration(navigation);
  const [showPassword, setShowPassword] = useState(false);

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
            <Text style={{fontSize: 32, fontWeight: 'bold', marginBottom: 10}}>Create You Account</Text>
            <Text style={{fontSize: 12, maxWidth: 300}}>Please enter your details below to acess your account</Text>
          </View>
          <ScrollView>
            <CustomInputField
              label="Full Name"
              style={styles.input}
              placeholder='Full Name'
              value={formik.values.name}
              onChangeText={formik.handleChange('name')}
              errorMessage={
                formik.touched.name && formik.errors.name
                  ? formik.errors.name
                  : undefined
              }
            />
            <CustomInputField
              label="Email ID"
              style={styles.input}
              placeholder='Email'
              value={formik.values.emailId}
              onChangeText={formik.handleChange('emailId')}
              errorMessage={
                formik.touched.emailId && formik.errors.emailId
                  ? formik.errors.emailId
                  : undefined
              }
            />
            <View style={{flexDirection:'row', justifyContent: 'space-between', marginVertical: 10, alignItems: 'center'}}>
              { !showOtp ?
                <>
                  <CustomInputField
                    label="Mobile Number"
                    style={{minWidth: SCREEN_WIDTH * 0.5, maxWidth: SCREEN_WIDTH * 0.6}}
                    placeholder='Phone Number'
                    keyboardType={'phone-pad'}
                    value={formik.values.mobile}
                    onChangeText={formik.handleChange('mobile')}
                    errorMessage={
                      formik.touched.mobile && formik.errors.mobile
                        ? formik.errors.mobile
                        : undefined
                    }
                  />

              <TouchableOpacity
  disabled={
    !!(loading || formik.values.mobile?.length !== 10 || formik.errors.mobile)
  }
  onPress={handleSendOtp}
  style={{ ...styles.signupButton, width: 100, position: 'relative', top: 13 }}
>
  <Text style={{ color: 'white', fontWeight: 'bold' }}>Verify</Text>
</TouchableOpacity>
              
              </> :
              <>
                  <CustomInputField
                    style={{minWidth: SCREEN_WIDTH * 0.5, maxWidth: SCREEN_WIDTH * 0.6}}
                    label="OTP"
                    placeholder="OTP"
                    maxLength={10}
                    onChangeText={formik.handleChange("otpCode")}
                    onBlur={formik.handleBlur("otpCode")}
                    value={formik.values.otpCode}
                    errorMessage={
                      formik.touched.otpCode && formik.errors.otpCode
                        ? formik.errors.otpCode
                        : undefined
                    }
                  />
                  <CustomSubmitButton
                    title="Verify"
                    onPress={handleVerifyOtp}
                     disabled={
    !!(loading || formik.values.mobile?.length !== 10 || formik.errors.mobile)
  }
                    buttonStyle={{...styles.signupButton, width: 100, position: 'relative', top: 13}}
                    textStyle={styles.signupBtnText}
                  />
              </>
              }
            </View>
            <CustomInputField
              label="Business Name"
              style={styles.input}
              placeholder='Business Name'
              value={formik.values.businessName}
              onChangeText={formik.handleChange('businessName')}
              errorMessage={
                formik.touched.businessName && formik.errors.businessName
                  ? formik.errors.businessName
                  : undefined
              }
            />
            <CustomInputField
              label="Password"
              style={styles.input}
              placeholder='Password'
              value={formik.values.password}
              onChangeText={formik.handleChange('password')}
              errorMessage={
                formik.touched.password && formik.errors.password
                  ? formik.errors.password
                  : undefined
              }
            />
            <CustomSubmitButton
              title="Sign In"
              loading={loading}
              onPress={formik.handleSubmit}
              disabled={!formik.isValid || loading}
              buttonStyle={styles.signupButton}
              textStyle={styles.signupBtnText}
            />
          </ScrollView>
        </View>
        <Text style={styles.footerText}>
            Already have an account?{" "}
              <Text
                onPress={() => navigation.navigate("Login")}
                style={styles.footerLink}
              >
                Sign In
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
    flex: 1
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

export default Registration;
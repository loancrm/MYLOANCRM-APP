import React from "react";
import { useLogin } from "../hooks/useLogin";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  ScrollView,
} from "react-native";
import CustomInputField from "../ui/customTextField";
import CustomSubmitButton from "../ui/customSubmitButton";
import CustomLoading from "../ui/customLoader";
const { width: SCREEN_WIDTH } = Dimensions.get("window");

const LoginForm = React.memo(({ navigation }: any) => {
  const { formik,loading } = useLogin(navigation);

  return (
    <>
      <StatusBar translucent backgroundColor="transparent" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
        style={styles.keyboardAvoiding}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.outerContainer}>
            <View style={styles.container}>
              <Image
                source={require("../../assets/logo.png")}
                style={styles.image}
                resizeMode="contain"
              />
              <Text style={styles.welcome}>Hi, Welcome Back <Text style={{ fontSize: 18 }}>👋</Text></Text>

              <View style={styles.form}>
                <CustomInputField
                  label={'Email or Phone Number'}
                  placeholder="Enter your email or phone number"
                  value={formik.values.username}
                  onChangeText={formik.handleChange("username")}
                  onBlur={formik.handleBlur("username")}
                  style={styles.input}
                  errorMessage={(formik.touched.username && formik.errors.username) && formik.errors.username}
                />


                <CustomInputField
                  label="Password"
                  placeholder="Enter your password"
                  secureTextEntry
                  value={formik.values.password}
                  onChangeText={formik.handleChange("password")}
                  onBlur={formik.handleBlur("password")}
                  style={styles.input}
                  errorMessage={(formik.touched.password && formik.errors.password) && formik.errors.password}
                />


                <TouchableOpacity
                  onPress={() => navigation.navigate("ForgotPassword")}
                  style={styles.forgotPassword}
                >
                  <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                </TouchableOpacity>


                {
                  loading ?

                  <CustomLoading />
                  :
                <CustomSubmitButton
                  title="Sign In"
                  onPress={formik.handleSubmit}
                  disabled={!formik.isValid}
                  buttonStyle={styles.signInButton}
                  textStyle={styles.signInButtonText}
                />
}

                <View style={styles.row}>
                  <Text style={styles.accountText}>Don't have an account?</Text>
                  <TouchableOpacity onPress={() => navigation.navigate("Registration")}>
                    <Text style={styles.signUpText}> Sign Up</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
});


const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: "#f1f0f7",
    justifyContent: "center",
    alignItems: "center",
    minHeight: Dimensions.get("window").height,
  },
  keyboardAvoiding: {
    flex: 1,
    width: '100%',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SCREEN_WIDTH > 400 ? 24 : 12,
  },
  container: {
    width: "94%",
    maxWidth: 400,
    backgroundColor: "#fff",
    padding: SCREEN_WIDTH > 400 ? 34 : 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#a89ae6",
    alignItems: "center",
    elevation: 3,
  },
  image: {
    width: SCREEN_WIDTH * 0.125 + 60,
    height: SCREEN_WIDTH * 0.07 + 60,
    marginBottom: 8,
  },
  welcome: {
    fontSize: 21,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
    color: "#333",
  },
  form: {
    width: "100%",
    marginTop: 10,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
    marginBottom: 3,
    marginTop: 13,
  },
  input: {
    backgroundColor: "#f8f8ff",
    fontSize: SCREEN_WIDTH > 400 ? 16 : 15,
    paddingVertical: SCREEN_WIDTH > 400 ? 13 : 11,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 7,
    borderWidth: 1,
    borderColor: "#e7e6f5",
  },
  error: {
    color: "orange",
    marginBottom: 4,
    fontSize: 13,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: 12,
    marginTop: 0,
  },
  forgotPasswordText: {
    color: "#7471c8",
    fontSize: 14,
    fontWeight: "500",
  },
  signInButton: {
    backgroundColor: "#a89ae6",
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: "center",
    marginBottom: 18,
    marginTop: 7,
  },
  signInButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 0,
  },
  accountText: {
    color: "#444",
    fontSize: 15,
  },
  signUpText: {
    color: "#7471c8",
    fontWeight: "bold",
    fontSize: 15,
    marginLeft: 4,
  },
});

export default LoginForm;

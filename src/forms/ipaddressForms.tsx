import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useIpAddress } from "../hooks/useIpAddress";
import CustomSubmitButton from "../ui/customSubmitButton";
import CustomInputField from "../ui/customTextField";

export default function CreateIpAddressScreen({ipAddressId}:any) {
  const {formik,loading} = useIpAddress(ipAddressId);

  return (
    <View style={styles.outer}>
      <Text style={styles.header}>{ipAddressId ? "Update Ip Address" : "Create Ip Address"}</Text>
      <View style={styles.card}>

         <CustomInputField
          label="Name"
          required={true}
          value={formik.values.ipAddressName}
          onChangeText={formik.handleChange("ipAddressName")}
          onBlur={formik.handleBlur("ipAddressName")}
          placeholder="Enter Name"
          errorMessage={formik?.errors?.ipAddressName}
        />

        <CustomInputField
          label="Ip Address"
          required={true}
          value={formik.values.ipAddress}
          onChangeText={formik.handleChange("ipAddress")}
          onBlur={formik.handleBlur("ipAddress")}
          placeholder="Enter Ip Address"
          errorMessage={formik?.errors?.ipAddress}
        />


        

        <CustomSubmitButton 
        title={ipAddressId ? "Update Ip Address" : "Create Ip Address"} 
         disabled={formik.isSubmitting || !formik?.isValid || loading}
         loading={loading}
        onPress={() => {formik.handleSubmit()}}
        buttonStyle={styles.button}
        textStyle={styles.buttonText}        
        />

       
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fafafd", padding: 8 },
  header: { fontSize: 22, fontWeight: "bold", color: "#7571c7", marginBottom: 24 },
  card: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#b9aef3",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  label: { fontSize: 16, color: "#333", marginTop: 8, marginBottom: 4 },
  asterisk: { color: "red" },
  input: {
    height: 42,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fafafa",
    paddingHorizontal: 10,
    fontSize: 15,
    marginBottom: 12,
  },
  error: { color: "red", marginBottom: 8, fontSize: 13 },
  button: {
    backgroundColor: "#b9aef3",
    borderRadius: 7,
    alignItems: "center",
    paddingVertical: 10,
    marginTop: 14,
    opacity: 1,
  },
  buttonText: { color: "#fff", fontSize: 15, fontWeight: "bold" },
});

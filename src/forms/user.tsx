import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useMemo, useState } from "react";
import {
  StyleSheet,
  View
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useCreateUser } from "../hooks/useCreateUser";
import Breadcrumb from "../layout/Breadcrumb";
import CustomInlineDropdown from "../ui/customInlineDropDown";
import CustomSubmitButton from "../ui/customSubmitButton";
import CustomInputField from "../ui/customTextField";
import CustomDatePicker from "../ui/reUsbaleDatePicker";
import UserImageUploadImages from "../ui/userImageUpload";

type Props = {
  navigation: any;
  userId?: any;
};

const CreateUser: React.FC<Props> = React.memo(({ navigation, userId }) => {
  const { formik, userRoles, dirty, setDirty, loading } = useCreateUser(navigation, userId);

  const stringDate = useMemo(() => {
    return new Date(formik.values.joiningDate).toString().split("T")[0];
  }, [formik.values.joiningDate]);

  const [accountId, setAccountId] = useState("");

  useEffect(() => {
    const fetchAccountId = async () => {
      try {
        const token: any = await AsyncStorage.getItem("token");
        if (!token) return;

        const decodedToken: any = jwtDecode(token);
        const id = decodedToken?.user?.accountId || "";

        setAccountId(id);
      } catch (error) {
        console.log("Error decoding token:", error);
      }
    };

    fetchAccountId();
  }, []);

  return (
    <View style={styles.container}>
      <Breadcrumb
        title={userId ? "Edit An User" : "Create An User"}
        onBack={() => navigation.goBack()}
      />

      {/* MAIN CARD */}
      <View style={styles.cardWrapper}>
        <KeyboardAwareScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 10 }}
          enableOnAndroid
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={50}
        >
          <View style={styles.inputViewWrapper}>

            <CustomInputField
              label="User Id"
              placeholder="Enter User Id"
              value={formik.values.userId}
              onChangeText={formik.handleChange("userId")}
              onBlur={formik.handleBlur("userId")}
              errorMessage={formik?.errors?.userId}
              required
            />

            <CustomInputField
              label="Name"
              placeholder="Enter your Name"
              value={formik?.values?.name}
              onChangeText={formik.handleChange("name")}
              onBlur={formik.handleBlur("name")}
              errorMessage={formik?.errors?.name}
              required
            />

            <CustomInputField
              label="Phone Number"
              value={formik?.values?.phone?.toString()}
              placeholder="Enter Phone Number"
              keyboardType="phone-pad"
              onChangeText={formik.handleChange("phone")}
              onBlur={formik.handleBlur("phone")}
              errorMessage={formik?.errors?.phone}
              required
            />

            <CustomInputField
              label="Email"
              placeholder="Enter email"
              keyboardType="email-address"
              value={formik?.values?.email}
              onChangeText={formik.handleChange("email")}
              onBlur={formik.handleBlur("email")}
              errorMessage={formik?.errors?.email}
              required
            />

            <CustomInlineDropdown
              label="Designation"
              selectKey={"id"}
              options={userRoles || []}
              value={formik?.values?.userType}
              placeholder="Select Designation"
              onSelect={(value: any) => formik.setFieldValue("userType", value)}
              required
              errorMessage={formik?.errors?.userType}
            />

            <CustomDatePicker
              label="Joining Date"
              initialDate={formik?.values?.joiningDate || new Date()}
              placeholder="Select Joining Date"
              onDateChange={(value: any) =>
                formik.setFieldValue("joiningDate", value)
              }
              errorMessage={formik?.errors?.joiningDate}
            />

            <UserImageUploadImages
              label="User Image"
              formik={formik}
              fileKey="userImage"
              index={null}
              accountId={accountId}
              accTypes="*/*"
              setDirty={setDirty}
            />
          </View>
        </KeyboardAwareScrollView>
      </View>

      {/* FIXED BOTTOM BUTTONS */}
      <View style={styles.buttonsRow}>
        <CustomSubmitButton
          buttonStyle={{ width: "50%" }}
          variant="outlined"
          title="Cancel"
          onPress={() => navigation.navigate("UsersList")}
        />

        <CustomSubmitButton
          buttonStyle={{ width: "50%" }}
          title={userId ? "Update User" : "Add User"}
          loading={loading}
          disabled={
            !formik?.isValid ||
            loading ||
            !(formik?.dirty || dirty)
          }
          onPress={() => formik?.handleSubmit()}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },

  cardWrapper: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    margin: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    flex: 1, // FIXED HEIGHT
  },

  inputViewWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    marginBottom: 100, // avoid overlap with buttons
  },

  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "white",
    borderTopWidth: 1,
    gap: 4,
    borderColor: "#ddd",
  },
});

export default CreateUser;

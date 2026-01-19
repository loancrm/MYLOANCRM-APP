import Breadcrumb from "@/src/layout/Breadcrumb";
import CustomInlineDropdown from "@/src/ui/customInlineDropDown";
import CustomSubmitButton from "@/src/ui/customSubmitButton";
import CustomInputField from "@/src/ui/customTextField";
import Devider from "@/src/ui/devider";
import { useNavigation } from "@react-navigation/native";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useLogins } from "./hook";


const LoginsBusinessForm = ({ leadId,loanType }: any) => {
  const { formik, loading, banksData, programs,baseLead } = useLogins(leadId,loanType);

  const [search, setSearch] = useState("");

  /** FILTER BANKS */
  const filteredBanks = useMemo(() => {
    return banksData?.filter((bank: any) =>
      bank.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, banksData]);

  /** SELECT / UNSELECT BANK */
  const toggleBankSelection = (bank: any) => {
    const alreadySelected = formik.values.selectedBanks.some(
      (b: any) => b.id === bank.id
    );

    if (alreadySelected) {
      formik.setFieldValue(
        "selectedBanks",
        formik.values.selectedBanks.filter((b: any) => b.id !== bank.id)
      );
    } else {
      formik.setFieldValue("selectedBanks", [
        ...formik.values.selectedBanks,
        bank,
      ]);
    }
  };
const navigate:any = useNavigation() 
 return (
  <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
    <Breadcrumb
      title="Logins"
      onBack={() => navigate.navigate("LoginsList")}
    />

    {/* MAIN WRAPPER */}
    <View style={{ flex: 1, padding: 12, justifyContent: "space-between" }}>
      {/* SCROLLABLE AREA */}
      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 16,
          padding: 12,
          gap:4,
          elevation: 3,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 3 },
          flex: 1, // 👈 ensures it consumes full height
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            marginBottom: 10,
            color: "#111",
          }}
        >
          Select Surrogate And Banks
        </Text>

        <Devider />

        <CustomInputField
          placeholder="Search For Banks..."
          value={search}
          onChangeText={setSearch}
        />

        {baseLead?.businessEntity && (
          <CustomInlineDropdown
            placeholder="Select Surrogate"
            value={formik.values.selectedProgram}
            onSelect={(val: any) => formik.setFieldValue("selectedProgram", val)}
            options={programs}
            selectKey={"id"}
          />
        )}

        <FlatList
          data={filteredBanks}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          renderItem={({ item }) => {
            const isSelected = formik.values.selectedBanks.some(
              (b: any) => b.id === item.id
            );

            return (
              <TouchableOpacity
                onPress={() => toggleBankSelection(item)}
                style={[
                  styles.bankCard,
                  isSelected && styles.bankCardSelected,
                ]}
              >
                <Text
                  style={[
                    styles.bankName,
                    isSelected && { color: "#fff", fontWeight: "bold" },
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* FIXED BOTTOM BUTTON */}
      
    </View>

    <View style={{ paddingHorizontal: 16, marginBottom: 10 }}>
        <CustomSubmitButton
          title={loading ? "Saving..." : "Save Login Info"}
          onPress={() => formik.handleSubmit()}
          disabled={loading}
          loading={loading}
        />
      </View>
  </View>
);

};

export default LoginsBusinessForm;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  search: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  dropdownBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 20,
  },
  bankCard: {
    width: "48%",
    paddingVertical: 25,
    backgroundColor: "#f6f6f6",
    borderRadius: 10,
    marginBottom: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e1e1e1",
  },
  bankCardSelected: {
    backgroundColor: "#6e63f6",
  },
  bankName: {
    fontSize: 15,
    color: "#000",
  },
  saveBtn: {
    marginTop: 25,
    backgroundColor: "#b9b4fa",
    paddingVertical: 14,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  saveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

import { getLeadFile, getLeadFilesDocs } from "@/src/features/files/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import Breadcrumb from "@/src/layout/Breadcrumb";
import { RootState } from "@/src/store/store";
import { Colors } from "@/src/thems/color";
import Devider from "@/src/ui/devider";
import React, { useEffect, useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";

import PartnerShipBvForm from "./forms/partnership/bv/form";
import PartnershipCibilform from "./forms/partnership/cibil/form";
import PartnershipFormKyc from "./forms/partnership/kyc/form";
import PrivateLtdBvForm from "./forms/privateLtd/bv/form";
import PrivateLtdCibil from "./forms/privateLtd/cibil/form";
import PrivateLtdKyc from "./forms/privateLtd/kyc/form";

import { useNavigation } from "@react-navigation/native";
import PropriterBankStatements from "./forms/Proprietorship/bankStatements/form";
import BusinessVintageForm from "./forms/Proprietorship/businessvintage/form";
import PropriterShipCibilForm from "./forms/Proprietorship/cibil/form";
import PropriterExsistingLoan from "./forms/Proprietorship/exsistingLoans/form";
import PropritorFinanceForm from "./forms/Proprietorship/financials/form";
import GstPropriterShip from "./forms/Proprietorship/gst/form";
import Kycform from "./forms/Proprietorship/kyc/form";
import OtherDetailsPropriterShipForm from "./forms/Proprietorship/otherDetails/form";

const tabs = [
  { label: "kyc", id: 1 },
  { label: "cibil", id: 2 },
  { label: "business / vintage details", id: 3 },
  { label: "bank statements", id: 4 },
  { label: "financials", id: 5 },
  { label: "gst", id: 6 },
  { label: "existing loans", id: 7 },
  { label: "other details", id: 8 },
];

const LeadFilesForm = React.memo(({ leadId }: any) => {
  const dispatch = useAppDispatch();
  const [selectedTab, setSelectedTab] = useState(1);
  const navigation:any = useNavigation()
  const {
    leadFilesDocuments,
    leadFilesDocumentsLoading,
    leadFile,
    leadFileLoading,
  } = useAppSelector((state: RootState) => state.files);

  const getData = () => {
    dispatch(getLeadFilesDocs(leadId));
    dispatch(getLeadFile(leadId));
  };

  useEffect(() => {
    getData();
  }, [dispatch]);

  const loading = leadFilesDocumentsLoading || leadFileLoading;

  const leadData = useMemo(() => {
    if (Array.isArray(leadFile) && leadFile.length > 0) return leadFile[0];
    return {};
  }, [leadFile]);

  const entity = leadData?.businessEntity;

  return (
    <View style={{ flex: 1, flexDirection: "column" }}>
      <Breadcrumb title="Files Form"
      onBack={() => navigation.navigate('FilesList') }
      />

      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
      >
        {/* Sticky Tab Bar */}
        <View style={styles.tabBarContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabBar}
          >
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab.id}
                style={[styles.tab, selectedTab === tab.id && styles.activeTab]}
                onPress={() => setSelectedTab(tab.id)}
              >
                <Text
                  style={
                    selectedTab === tab.id ? styles.activeText : styles.tabText
                  }
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* CARD CONTAINER FIXED HEIGHT */}
        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>{tabs[selectedTab - 1]?.label}</Text>
          <Devider />

          {/* MAIN SCROLL (THIS FIXES ALL HEIGHT ISSUES) */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
          >
            {loading ? (
              <>
                <ShimmerPlaceHolder
                  style={{
                    height: 30,
                    width: 200,
                    marginBottom: 20,
                    borderRadius: 8,
                  }}
                />
                <ShimmerPlaceHolder
                  style={{ height: 400, width: "100%", borderRadius: 12 }}
                />
              </>
            ) : (
              <>
                {selectedTab === 1 && (
                  <>
                    {entity === "proprietorship" ? (
                      <Kycform
                        data={leadFilesDocuments}
                        leadData={leadData}
                        refresh={getData}
                      />
                    ) : entity === "partnership" || entity === "llp" ? (
                      <PartnershipFormKyc
                        data={leadFilesDocuments}
                        leadData={leadData}
                        refresh={getData}
                      />
                    ) : entity === "privateLimited" ? (
                      <PrivateLtdKyc
                        data={leadFilesDocuments}
                        leadData={leadData}
                        refresh={getData}
                      />
                    ) : (
                      <Text>hi</Text>
                    )}
                  </>
                )}

                {selectedTab === 2 && (
                  <>
                    {entity === "proprietorship" ? (
                      <PropriterShipCibilForm
                        data={leadFilesDocuments}
                        leadData={leadData}
                        refresh={getData}
                      />
                    ) : entity === "partnership" || entity === "llp" ? (
                      <PartnershipCibilform
                        data={leadFilesDocuments}
                        leadData={leadData}
                        refresh={getData}
                      />
                    ) : entity === "privateLimited" ? (
                      <PrivateLtdCibil
                        data={leadFilesDocuments}
                        leadData={leadData}
                        refresh={getData}
                      />
                    ) : (
                      <Text>hi</Text>
                    )}
                  </>
                )}

                {selectedTab === 3 && (
                  <>
                    {entity === "proprietorship" ? (
                      <BusinessVintageForm
                        data={leadFilesDocuments}
                        leadData={leadData}
                        refresh={getData}
                      />
                    ) : entity === "partnership" || entity === "llp" ? (
                      <PartnerShipBvForm
                        data={leadFilesDocuments}
                        leadData={leadData}
                        refresh={getData}
                      />
                    ) : entity === "privateLimited" ? (
                      <PrivateLtdBvForm
                        data={leadFilesDocuments}
                        leadData={leadData}
                        refresh={getData}
                      />
                    ) : (
                      <Text>hi</Text>
                    )}
                  </>
                )}

                {selectedTab === 4 && (
                  <PropriterBankStatements
                    data={leadFilesDocuments}
                    leadData={leadData}
                    refresh={getData}
                  />
                )}

                {selectedTab === 5 && (
                  <PropritorFinanceForm
                    data={leadFilesDocuments}
                    leadData={leadData}
                    refresh={getData}
                  />
                )}

                {selectedTab === 6 && (
                  <GstPropriterShip
                    data={leadFilesDocuments}
                    leadData={leadData}
                    refresh={getData}
                  />
                )}

                {selectedTab === 7 && (
                  <PropriterExsistingLoan
                    data={leadFilesDocuments}
                    leadData={leadData}
                    refresh={getData}
                  />
                )}

                {selectedTab === 8 && (
                  <OtherDetailsPropriterShipForm
                    data={leadFilesDocuments}
                    leadData={leadData}
                    refresh={getData}
                  />
                )}
              </>
            )}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },
  tabBarContainer: {
    zIndex: 10,
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  tabBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  tab: {
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 8,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  activeTab: {
    backgroundColor: Colors.p2,
  },
  tabText: {
    color: "#333",
    fontWeight: "bold",
    fontSize: 16,
  },
  activeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  cardContainer: {
    flex: 1, // <-- FIXED
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    margin: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#111",
  },
});

export default LeadFilesForm;

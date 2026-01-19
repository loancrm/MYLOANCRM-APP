import { leadSource } from "@/src/constants/leadsData";
import { projectConstantsLocal } from "@/src/constants/projectConstants";
import { fetchUsers } from "@/src/features/dashboard/slice";
import { clearLeadById, fetchLeaddataById, fetchLoanLeaddataById } from "@/src/features/leads/slice";
import { getAllBanks } from "@/src/features/logins/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import moment from "moment";
import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import BankStatementsAccordion from "./bankStatements";
import CibilReportsAccordion from "./CibilReportsAccordion";
import ExistingLoansAccordion from "./ExistingLoansAccordion";
import FinancialsAccordion from "./FinancialsAccordion";
import TimelineFlow from "./flow";
import GSTReturnsAccordion from "./GSTReturnsAccordion";
import KycDocumentsAccordion from "./KycDocumentsAccordion";
import TabsSelector from "./tabsSelector";
const tabData: any[] = [
  { key: "pre", label: "Pre Qualification", icon: "folder-outline" },
  { key: "kyc", label: "KYC's", icon: "card-outline" },
  { key: "business", label: "Business Records", icon: "briefcase-outline" },
  { key: "credit", label: "Credit Evaluation", icon: "newspaper-outline" },
  { key: "lender", label: "Lender", icon: "business-outline" },
];
interface DetailItemProps {
  label: string;
  value: string | number;
}

const DetailItem = ({ label, value }: DetailItemProps) => (
  <View style={styles.detailBox}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

export default function LeadDetailsCard({leadId,loanType}:any) {
    const dispatch = useAppDispatch()
    const navigate:any = useNavigation()

    const [active, setActive] = useState("pre");
    const {banksData,banksDataLoading} = useAppSelector((state:RootState) => state.logins)
    const {leadDataById,leadDataByIdLoading} = useAppSelector((state:RootState) => state.leads)
    const {users,loading:usersLoading} = useAppSelector((state:RootState) => state.dashboard)
    const loading = useMemo(() => {
        return banksDataLoading || leadDataByIdLoading || usersLoading
    },[banksDataLoading,leadDataByIdLoading,usersLoading])




    


    useEffect(() => {
      dispatch(clearLeadById())
       dispatch(getAllBanks())
       dispatch(fetchUsers())
      if (!loanType) {
       console.log('fetchinglead');
       
        dispatch(fetchLeaddataById(leadId))
        }
        else {
          console.log('fetchingLoanLead');
          
          dispatch(fetchLoanLeaddataById(leadId)) 
        }
    },[dispatch,leadId,loanType])
    
    console.log('leadDataById',leadDataById);
    
    function getUserName(id:any) {
        return users?.find((x:any) => x?.id == id )
    }


  

  const leadData:any = useMemo(() => {return leadDataById?.leadData || {}},[leadDataById])

  const documents = useMemo(() => {return leadDataById?.documents || {} },[leadDataById])
  const steps: any = [
    { title: "Lead Created", status: "done", icon: "bulb-outline", date: leadData?.createdOn ? moment(leadData?.createdOn)
  .local()                        
  .format("MMM DD, YYYY, hh:mm A") : '' },
    { title: "Files Uploaded", status: "pending", icon: "folder-outline",date: leadData?.fileReceivedDate ? moment(leadData?.fileReceivedDate)
  .local()                        
  .format("MMM DD, YYYY, hh:mm A") : '' },
    { title: "Credit Evaluation", status: "pending", icon: "card-outline" },
    { title: "Login", status: "pending", icon: "log-in-outline" },
    { title: "Approved", status: "pending", icon: "shield-checkmark-outline" },
    { title: "Disbursed", status: "pending", icon: "wallet-outline" },
  ];

  const retunrnLeadSource = (id:any) => {

    return leadSource?.find((x:any) => x?.id == id )?.name || ''
}

const returnLeadInternalStatus = (id:any) => {
    return projectConstantsLocal.LEAD_INTERNAL_STATUS?.find((x:any) => x?.id == id)?.status || ''
}

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F8F8F8" }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* MAIN CARD */}
      <View style={styles.container}>

        {/* Title + Badge */}
      <View style={styles.headerRow}>
  {/* Left: Name */}
  <Text style={styles.title}>{ loanType ? leadData?.contactPerson : leadDataById?.leadData?.businessName || ''}</Text>

  {/* Right: New + Icons */}
  <View style={styles.rightIconsRow}>
    <View style={styles.newBadge}>
      <Text style={styles.newText}>{returnLeadInternalStatus(leadDataById?.leadData?.lastLeadInternalStatus)}</Text>
    </View>

    <TouchableOpacity 
    onPress={() => {
        navigate.navigate('EditLeads',{loanType:leadDataById?.leadData?.loanType ? leadDataById?.leadData?.loanType : null,leadId:leadId})
    }} 
    style={styles.iconButton}>
      <Ionicons name="create-outline" size={20} color="#4B3DF6" />
    </TouchableOpacity>

    <TouchableOpacity style={styles.iconButton}>
      <Ionicons name="ellipsis-vertical" size={22} color="#4B3DF6" />
    </TouchableOpacity>
  </View>
</View>


        {/* CONTACT */}
        <View style={styles.contactRow}>
          <TouchableOpacity style={styles.iconText}>
            <Ionicons name="call-outline" size={20} />
            <Text style={styles.contactText}>+91 {leadDataById?.leadData?.primaryPhone || ''}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconText}>
            <Ionicons name="location-outline" size={20} />
            <Text style={styles.contactText}>{leadDataById?.leadData?.city}</Text>
          </TouchableOpacity>
        </View>

        {/* META */}
        <View style={styles.metaRow}>
          <View>
            <Text style={styles.metaLabel}>Sourced By</Text>
            <Text style={styles.metaValue}>{getUserName(leadDataById?.leadData?.sourcedBy)?.name}</Text>
          </View>

          <View>
            <Text style={styles.metaLabel}>Added By</Text>
            <Text style={styles.metaValue}>{leadDataById?.leadData?.createdBy}</Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <View>
            <Text style={styles.metaLabel}>Edited By</Text>
            <Text style={styles.metaValue}>{leadDataById?.leadData?.lastUpdatedBy}</Text>
          </View>
        </View>

        <View style={styles.separator} />

        {/* TWO COLUMN DETAILS */}
        <View style={styles.twoColWrap}>
          
 {
leadData?.companyName && 
 <DetailItem label="Company Name" value={leadData?.companyName} />
          
          }

         {
leadData?.designation && 
 <DetailItem label="Designation" value={leadData?.designation} />
          
          }

            {
leadData?.companyAddress && 
 <DetailItem label="Company Address" value={leadData?.companyAddress} />
          
          }

              {
leadData?.jobExperience && 
 <DetailItem label="Job Experience" value={leadData?.jobExperience} />
          
          }

    {
leadData?.salary && 
 <DetailItem label="Salary" value={leadData?.salary} />
          
          }
          {
leadData?.businessEntity && 
 <DetailItem label="Business Entity" value={leadData?.businessEntity} />
          
          }

          {
            leadData.businessOperatingSince && 
 <DetailItem label="Business Vintage" value={leadData?.businessOperatingSince} />
          }

          {
            leadData.natureOfBusiness && 
 <DetailItem label="Nature of Business" value={leadData?.natureOfBusiness} />

          }

          {
            leadData.product && 
 <DetailItem label="Nature of Business" value={leadData?.product} />

          }

            {
            leadData.product && 
 <DetailItem label="Product" value={leadData?.businessTurnover} />

          }

            {
            leadData.contactPerson && 
 <DetailItem label="Contact Person" value={leadData?.contactPerson} />

          }

                 {
            leadData.hadOwnHouse && 
 <DetailItem label="Property Type" value={leadData?.hadOwnHouse} />

          }

          
                 {
            leadData.existingLoanDetails && 
 <DetailItem label="Existing Loan Details" value={leadData?.existingLoanDetails} />

          }
   {
            leadData.calledFrom && 
 <DetailItem label="Called From" value={leadData?.calledFrom} />

          }

           {
            leadData.leadSource && 
 <DetailItem label="Lead Source" value={retunrnLeadSource(leadData?.leadSource)} />

          }

           {
            leadData.lastUpdatedOn && 
 <DetailItem label="Last Updated" value={
    
moment(leadData?.lastUpdatedOn)
  .local()                         // convert to local timezone (IST)
  .format("MMM DD, YYYY, hh:mm A")
    } />

          }

     
          {/* <DetailItem label="Company Name" value="Celon Labs" />
          <DetailItem label="Designation" value="Manager" />

          <DetailItem label="Job Experience" value="11 Years" />
          <DetailItem label="Company Address" value="Hi-Tech City, Hyderabad" />

          <DetailItem label="Salary" value="₹ 55,000" />
          <DetailItem label="Contact Person" value="Appa Rao" />

          <DetailItem label="Loan Requirement" value="As Per Eligibility" />
          <DetailItem label="Property Type" value="Own" />

          <DetailItem label="Existing Loan Details" value="1 Loan [15 Lakhs]" />
          <DetailItem label="Called From" value="ICICI Bank" />

          <DetailItem label="Lead Source" value="Tele Sales" />
          <DetailItem label="Last Updated" value="Sep 16, 2025    5:56 PM" /> */}
        </View>

        <View style={styles.separator} />

        {/* REMARKS */}
        <View>
          <Text style={styles.detailLabel}>Remarks</Text>
          <Text style={styles.detailValue}>
            {
                leadData?.remarks
            }
            {/* He Will Share The Documents By Tomorrow{"\n"}17/09/2025 */}
          </Text>
        </View>
      </View>
{
  documents &&
      <View style={{paddingHorizontal:12}} >
<TabsSelector tabs={tabData} activeKey={active} onChange={setActive} />

{
  active == 'pre' && 

  <View style={{flex:1,flexDirection:'column'}} >
<BankStatementsAccordion
  currentAccountStatements={documents?.currentAccountStatements}
  odAccountStatements={documents?.odAccountStatements}
/>

<FinancialsAccordion financialReturns={documents?.financialReturns} />
{documents?.gstDetails &&
<GSTReturnsAccordion gstDetails={documents.gstDetails} />
}

{
  <CibilReportsAccordion cibil={documents} />

}

<ExistingLoansAccordion existingLoans={documents.existingLoans} />


  </View>
}

{
  active == 'kyc' && 
  <View style={{flexDirection:'column',}} >
<KycDocumentsAccordion data={documents} />
  </View>
}
</View>
    }
      {/* TIMELINE */}
      <View style={{ marginTop: 4 }}>
        <TimelineFlow steps={steps} />
      </View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: 16,
    margin: 12,
    borderRadius: 16,
    elevation: 3,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
  },

  newBadge: {
    backgroundColor: "#E9E7FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rightIconsRow: {
  flexDirection: "row",
  alignItems: "center",
  gap: 10, // perfect spacing like your image
},

iconButton: {
  padding: 6,
  borderRadius: 8,
},


  newText: {
    fontSize: 12,
    color: "#5A4FF3",
    fontWeight: "500",
  },

  contactRow: {
    marginTop: 14,
  },

  iconText: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  contactText: {
    marginLeft: 6,
    fontSize: 14,
  },

  metaRow: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  metaLabel: {
    fontSize: 12,
    color: "#666",
  },

  metaValue: {
    fontSize: 14,
    fontWeight: "500",
    marginTop: 2,
  },

  separator: {
    height: 1,
    backgroundColor: "#E6E6E6",
    marginVertical: 18,
  },

  twoColWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  detailBox: {
    width: "48%",
    marginBottom: 18,
  },

  detailLabel: {
    fontSize: 12,
    color: "#707070",
  },

  detailValue: {
    fontSize: 14,
    fontWeight: "500",
    marginTop: 4,
  },
});

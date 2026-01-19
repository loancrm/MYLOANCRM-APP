import { getLoanLeadDocs } from '@/src/features/files/slice';
import { useAppDispatch, useAppSelector } from '@/src/hooks/hook';
import { RootState } from '@/src/store/store';
import React, { useEffect, useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import PersonalLoanBankstatementsForm from './loan/PersonalLoan/bankstatements/form';
import PerSonalLoanCibilForm from './loan/PersonalLoan/cibil/form';
import CompanyDetailsPersonalLoanForm from './loan/PersonalLoan/companyDetails/form';
import ExistingLoanFormPersonalLoan from './loan/PersonalLoan/exisistingLoan/form';
import FinanceForm from './loan/PersonalLoan/finance/form';
import GstForm from './loan/PersonalLoan/gst/form';
import KycpersonalLoanForm from './loan/PersonalLoan/kyc/form';
import OtherDetailsPersonalLoanForm from './loan/PersonalLoan/otherDetails/form';
import PartnerCibilform from './loan/PersonalLoan/partnerCibil/form';
import PartnerKycform from './loan/PersonalLoan/partnerKyc/form';
import SalesForm from './loan/PersonalLoan/sales/form';

export default function LoanLeadFiles({ leadId,loanType }: any) {

  console.log('mainLeadId',loanType);
  
    const dispatch = useAppDispatch()
 const [selectedTab, setSelectedTab] = useState(1);
 const {
    loanLeadDocsLoading,
loanLeadDocs
 } = useAppSelector((state:RootState) => state.files)

const getData = () => {
    dispatch(getLoanLeadDocs(leadId))
}

 useEffect(() => {
    getData()
 },[dispatch])

 const loading = useMemo(() => {
    return loanLeadDocsLoading
 },[loanLeadDocsLoading])

 console.log('leaddara',loanLeadDocs);
 

   const leadData = useMemo(() => {
     if (Array.isArray(loanLeadDocs) && loanLeadDocs?.length > 0) {
       return loanLeadDocs[0];
     }
     return {};
   }, [loanLeadDocs]);

   console.log('leaddatatype',leadData);
   

const tabsList = [
  { label: "kyc", id: 1 },
  { label: "cibil", id: 2 },
    { label: "bankStatements", id: 3 },
    { label: "exisisng loans", id: 4 },
    { label: "Other Details", id: 5 },
    { label: "company Details", id: 6 },
]


const [tabs,setTabs] = useState(tabsList)

const homeLoanTabsEmployment = [
{ label: "kyc", id: 1 },
 { label: "cibil", id: 2 },
     { label: "bankStatements", id: 3 },
      { label: "exisisng loans", id: 4 },
       { label: "Other Details", id: 5 },
              { label: "Sale Details", id: 6 },
              { label: "company Details", id: 7 },
]

const homeLoanPropriterShip = [
  { label: "kyc", id: 1 },
   { label: "cibil", id: 2 },
   { label: "bankStatements", id: 3 },
    { label: "exisisng loans", id: 4 },
           { label: "Other Details", id: 5 },
                { label: "Financials", id: 6 },
                                { label: "GST", id: 7 },
                                  { label: "Sale Details", id: 8 },
]

const homeLoanLLp = [
    { label: "kyc", id: 1 },
     { label: "cibil", id: 2 },
      { label: "bankStatements", id: 3 },
          { label: "exising loans", id: 4 },
              { label: "Other Details", id: 5 },
                 { label: "Financials", id: 6 },
                  { label: "GST", id: 7 },
                       { label: "Sale Details", id: 8 },
]

const lapEmployment = [
     { label: "kyc", id: 1 },
        { label: "cibil", id: 2 },
           { label: "bankStatements", id: 3 },
             { label: "exising loans", id: 4 },
               { label: "Other Details", id: 5 },
                  { label: "Sale Details", id: 6 },
                     { label: "company Details", id: 7 },
                  
]

const mortagePvtltd = [
   { label: "kyc", id: 1 },
        { label: "cibil", id: 2 },
           { label: "bankStatements", id: 3 },
             { label: "exising loans", id: 4 },
               { label: "Other Details", id: 5 },
                  { label: "Financials", id: 6 },
                  { label: "GST", id: 7 },
                       { label: "Sale Details", id: 8 },
]


const professionalLoans = [
    { label: "kyc", id: 1 },
  { label: "cibil", id: 2 },
    { label: "bankStatements", id: 3 },
    { label: "exisisng loans", id: 4 },
    { label: "Other Details", id: 5 },
    { label: "company Details", id: 6 },
     { label: "Financials", id: 7},
]


const carsEmploymentTabs = [
    { label: "kyc", id: 1 },
  { label: "cibil", id: 2 },
    { label: "bankStatements", id: 3 },
       { label: "exisisng loans", id: 4 },
        { label: "Other Details", id: 5 },
    { label: "company Details", id: 6 },
]

const partnershipCar = [
   { label: "kyc", id: 1 },
  { label: "cibil", id: 2 },
   { label: "bankStatements", id: 3 },
       { label: "exisisng loans", id: 4 },
            { label: "Other Details", id: 5 },
                 { label: "Financials", id: 6},
                  { label: "GST", id: 7 },
                       { label: "Sale Details", id: 8 },

]




useEffect(() => {
  console.log('settingtabs',leadData);
  if (leadData?.employmentStatus == 'employed' && leadData?.loanType == 'homeLoan') {
    setTabs(homeLoanTabsEmployment)
  }
  else if (leadData?.employmentStatus == 'self-employed' && leadData?.loanType == 'homeLoan' && leadData?.businessEntity == 'proprietorship') {
  setTabs(homeLoanPropriterShip)
  }
  else if (leadData?.employmentStatus == 'self-employed' && leadData?.loanType == 'homeLoan' && leadData?.businessEntity == 'llp') {
  setTabs(homeLoanLLp)
  }
  else if (leadData?.employmentStatus == 'self-employed' && leadData?.loanType == 'homeLoan' && leadData?.businessEntity == 'partnership') {
  setTabs(homeLoanLLp)
  }
    else if (leadData?.employmentStatus == 'self-employed' && leadData?.loanType == 'homeLoan' && leadData?.businessEntity == 'privateLimited') {
  setTabs(homeLoanLLp)
  }
  else if (leadData?.employmentStatus == 'employed' && leadData?.loanType == 'lap') {
    setTabs(lapEmployment)
  }
     else if (leadData?.employmentStatus == 'self-employed' && leadData?.loanType == 'lap' && leadData?.businessEntity == 'privateLimited') {
  setTabs(mortagePvtltd)
  }
    else if (leadData?.employmentStatus == 'self-employed' && leadData?.loanType == 'lap' && leadData?.businessEntity == 'llp') {
  setTabs(mortagePvtltd)
  }
    else if (leadData?.employmentStatus == 'self-employed' && leadData?.loanType == 'lap' && leadData?.businessEntity == 'partnership') {
  setTabs(mortagePvtltd)
  }
   else if (leadData?.employmentStatus == 'self-employed' && leadData?.loanType == 'lap' && leadData?.businessEntity == 'proprietorship') {
  setTabs(mortagePvtltd)
  }
   else if (leadData?.employmentStatus == 'employed' && leadData?.loanType == 'carLoan' ) {
  setTabs(carsEmploymentTabs)
  }
   else if ( leadData?.loanType == 'carLoan' && leadData?.businessEntity == 'partnership') {
  setTabs(partnershipCar)
  }
  else if ( leadData?.loanType == 'carLoan' && leadData?.businessEntity == 'privateLimited') {
  setTabs(partnershipCar)
  }
    else if ( leadData?.loanType == 'carLoan' && leadData?.businessEntity == 'llp') {
  setTabs(partnershipCar)
  }

},[leadData?.employmentStatus])



  return (
    <KeyboardAvoidingView
          style={styles.screen}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0} // Adjust offset according to your header/navigation height
        >
                 {/* Sticky TabBar */}
                  <View style={styles.tabBarContainer}>
                    <ScrollView
                      style={styles.tabBarScroll}
                      contentContainerStyle={styles.tabBar}
                      horizontal
                      showsHorizontalScrollIndicator={false}
                    >
                      {tabs.map((tab) => (
                        <TouchableOpacity
                          key={tab.label}
                          style={[styles.tab, selectedTab === tab.id && styles.activeTab]}
                          onPress={() => setSelectedTab(tab.id)}
                        >
                          <Text
                            style={selectedTab === tab.id ? styles.activeText : styles.tabText}
                          >
                            {tab.label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>

                   <ScrollView
                          style={styles.contentScroll}
                          contentContainerStyle={styles.content}
                          keyboardShouldPersistTaps="handled"
                          showsVerticalScrollIndicator={false}
                        >
{loading ? (
          <View>
            <ShimmerPlaceHolder
              style={{ height: 30, width: 200, marginBottom: 20, borderRadius: 8 }}
            />
            <ShimmerPlaceHolder
              style={{ height: 400, width: "100%", borderRadius: 12 }}
            />
          </View>
        ) 
        :(

          loanType == 'personalLoan' ?

            <>

            {
              selectedTab == 1 ?
(
  <KycpersonalLoanForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
)

:selectedTab == 2 ?
(
  <PerSonalLoanCibilForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />


) :

selectedTab == 3 ?
              (
                  <PersonalLoanBankstatementsForm
            data={leadData}
   
            refresh={getData}

            />
              )

              :

              selectedTab == 4 ?
              (
                  <ExistingLoanFormPersonalLoan
            data={leadData}
   
            refresh={getData}

            />
              )
              :
               selectedTab == 5 ?
              (
                  <OtherDetailsPersonalLoanForm
            data={leadData}
   
            refresh={getData}

            />
              )
              :
              (
                  <CompanyDetailsPersonalLoanForm
            data={leadData}
   
            refresh={getData}

            />
              )

            }

          
            </>

            :
            loanType == 'homeLoan' ?

            <>
            {

                        selectedTab == 1 ?
                        <>{
       leadData?.employmentStatus == 'employed' ?
(



  <KycpersonalLoanForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
)
:

['llp','partnership','privateLimited']?.includes(leadData?.businessEntity) ?
  <PartnerKycform
            data={leadData}
          
            refresh={getData}

            />
:

  <KycpersonalLoanForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
}</>
:

      selectedTab == 2 ?
                        <>{
      leadData?.employmentStatus == 'employed'?
(


 <PerSonalLoanCibilForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
)
:
['llp','partnership','privateLimited']?.includes(leadData?.businessEntity) ?
<PartnerCibilform
            data={leadData}
       
            refresh={getData}

            />
:
 <PerSonalLoanCibilForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
}</>
:
    selectedTab == 3 ?
                        <>{
      leadData?.employmentStatus == 'employed'?
(


 <PersonalLoanBankstatementsForm
            data={leadData}
   
            refresh={getData}

            />
)
:
 <PersonalLoanBankstatementsForm
            data={leadData}
   
            refresh={getData}

            />
}</>
:
   selectedTab == 4 ?
                        <>{
      leadData?.employmentStatus == 'employed'?
(


 <ExistingLoanFormPersonalLoan
            data={leadData}
   
            refresh={getData}

            />
)
:
 <ExistingLoanFormPersonalLoan
            data={leadData}
   
            refresh={getData}

            />
}</>
:
  selectedTab == 5 ?
                        <>{
      leadData?.employmentStatus == 'employed'?
(


 <OtherDetailsPersonalLoanForm
            data={leadData}
   
            refresh={getData}

            />
)
:
 <OtherDetailsPersonalLoanForm
            data={leadData}
   
            refresh={getData}

            />
}</>
:
 selectedTab == 6 ?
                        <>{
      leadData?.employmentStatus == 'employed'?
(


 <SalesForm
            data={leadData}
   
            refresh={getData}

            />
)
:
 <FinanceForm
            data={leadData}
   
            refresh={getData}

            />
}</>
:
    selectedTab == 7 ?                    <>{
      leadData?.employmentStatus == 'employed'?
(


 <CompanyDetailsPersonalLoanForm
            data={leadData}
   
            refresh={getData}

            />
)
:
 <GstForm
            data={leadData}
   
            refresh={getData}

            />
}</>

:
   selectedTab == 8 ?                    <>{
      leadData?.employmentStatus == 'employed'?
(


 <CompanyDetailsPersonalLoanForm
            data={leadData}
   
            refresh={getData}

            />
)
:
 <SalesForm
            data={leadData}
   
            refresh={getData}

            />
}</>

:
<Text>test</Text>
            }
            </>

            :
            leadData?.loanType == 'lap' ?

            <>
            {
              selectedTab == 1 ?
              <>
              {
                ['proprietorship','employed']?.includes(leadData?.employmentStatus)  ? 
   
  <KycpersonalLoanForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
                :
                ['privateLimited','llp','partnership']?.includes(leadData?.businessEntity) ?

                  <PartnerKycform
            data={leadData}
        
            refresh={getData}

            />

                :
               <KycpersonalLoanForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
              }
            </>
              :
              selectedTab == 2 ?
              <>
              {
                 ['proprietorship','employed']?.includes(leadData?.employmentStatus) ? 
   
   <PerSonalLoanCibilForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
                :
                ['privateLimited','llp','partnership']?.includes(leadData?.businessEntity) ?

                  <PartnerCibilform
            data={leadData}
        
            refresh={getData}

            />

                :
                 <PerSonalLoanCibilForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
              }
            </>
              :
               selectedTab == 3 ?
              <>
              {
                leadData?.employmentStatus == 'employed' ? 
   
  <PersonalLoanBankstatementsForm
            data={leadData}
   
            refresh={getData}

            />
                :
                 <PersonalLoanBankstatementsForm
            data={leadData}
   
            refresh={getData}

            />
              }
            </>
              :
                selectedTab == 4 ?
              <>
              {
                leadData?.employmentStatus == 'employed' ? 
   
  <ExistingLoanFormPersonalLoan
            data={leadData}
   
            refresh={getData}

            />
                :
           <ExistingLoanFormPersonalLoan
            data={leadData}
   
            refresh={getData}

            />
              }
            </>
              :
                selectedTab == 5 ?
              <>
              {
                leadData?.employmentStatus == 'employed' ? 
   
<OtherDetailsPersonalLoanForm
            data={leadData}
   
            refresh={getData}

            />
                :
             <OtherDetailsPersonalLoanForm
            data={leadData}
   
            refresh={getData}

            />
              }
            </>
              :
               selectedTab == 6 ?
              <>
              {
                leadData?.employmentStatus == 'employed' ? 
   
<SalesForm
            data={leadData}
   
            refresh={getData}

            />
                :
               <FinanceForm
            data={leadData}
   
            refresh={getData}

            />
              }
            </>
              :
                selectedTab == 7 ?
              <>
              {
                leadData?.employmentStatus == 'employed' ? 
   
<CompanyDetailsPersonalLoanForm
            data={leadData}
   
            refresh={getData}

            />
                :
                <GstForm
            data={leadData}
   
            refresh={getData}

            />
              }
            </>
              :
              selectedTab == 8 ?
   <SalesForm
            data={leadData}
   
            refresh={getData}

            />
              :

              <Text>tab</Text>


            }
            </>

            :

            leadData?.loanType == 'professionalLoans' ?
            
            <>
            {
              selectedTab == 1 ?

              <KycpersonalLoanForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
            :
            selectedTab == 2 ?
               <PerSonalLoanCibilForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
            :
            selectedTab == 3 ?
              <PersonalLoanBankstatementsForm
            data={leadData}
   
            refresh={getData}

            />
            :
            selectedTab == 4 ?
             <ExistingLoanFormPersonalLoan
            data={leadData}
   
            refresh={getData}

            />
            :
            selectedTab == 5 ?
   
<OtherDetailsPersonalLoanForm
            data={leadData}
   
            refresh={getData}

            />
            :
            selectedTab == 6 ?
               
<CompanyDetailsPersonalLoanForm
            data={leadData}
   
            refresh={getData}

            />
            :
             selectedTab == 7 ?
               
<FinanceForm
            data={leadData}
   
            refresh={getData}

            />
            :
            <Text>hi</Text>

            }
            </>
            
            :

            leadData?.loanType == 'carLoan' ?
            <>
            {
              selectedTab == 1 ?
                <>
                {
                  leadData?.employmentStatus == 'employed' ?
                    <KycpersonalLoanForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
                  :
                ['privateLimited','llp','partnership']?.includes(leadData?.businessEntity) ?

                  <PartnerKycform
            data={leadData}
        
            refresh={getData}

            />
            :

                <KycpersonalLoanForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
          

                }
                </>
              :
               selectedTab == 2 ?
                <>
                {
                  leadData?.employmentStatus == 'employed' ?
                    <PerSonalLoanCibilForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />
                  :
                    ['privateLimited','llp','partnership']?.includes(leadData?.businessEntity) ?

                  <PartnerCibilform
            data={leadData}
        
            refresh={getData}

            />
            :
               <PerSonalLoanCibilForm
            data={leadData}
            id={leadId}
            refresh={getData}

            />

                }
                </>
              :
                selectedTab == 3 ?
                <>
                {
                  leadData?.employmentStatus == 'employed' ?
                    <PersonalLoanBankstatementsForm
            data={leadData}

            refresh={getData}

            />
                  :
                    <PersonalLoanBankstatementsForm
            data={leadData}

            refresh={getData}

            />
                }
                </>
              :
              selectedTab == 4 ?
                <>
                {
                  leadData?.employmentStatus == 'employed' ?
                    <ExistingLoanFormPersonalLoan
            data={leadData}

            refresh={getData}

            />
                  :
                     <ExistingLoanFormPersonalLoan
            data={leadData}

            refresh={getData}

            />

                }
                </>
              :
               selectedTab == 5 ?
                <>
                {
                  leadData?.employmentStatus == 'employed' ?
                    <OtherDetailsPersonalLoanForm
            data={leadData}

            refresh={getData}

            />
                  :
                 <OtherDetailsPersonalLoanForm
            data={leadData}

            refresh={getData}

            />

                }
                </>
              :
              selectedTab == 6 ?
                <>
                {
                  leadData?.employmentStatus == 'employed' ?
                    <CompanyDetailsPersonalLoanForm
            data={leadData}

            refresh={getData}

            />
                  :
                    <FinanceForm
            data={leadData}

            refresh={getData}

            />

                }
                </>
              :
              selectedTab == 7 ?
                <>
                {
                  leadData?.employmentStatus == 'employed' ?
                    <CompanyDetailsPersonalLoanForm
            data={leadData}

            refresh={getData}

            />
                  :
                    <GstForm
            data={leadData}

            refresh={getData}

            />

                }
                </>
              :
               selectedTab == 8 ?
                <>
                {
                  leadData?.employmentStatus == 'employed' ?
                    <CompanyDetailsPersonalLoanForm
            data={leadData}

            refresh={getData}

            />
                  :
                    <SalesForm
            data={leadData}

            refresh={getData}

            />

                }
                </>
              :
              <Text>tab</Text>
            }
            </>
            :

            <Text>hi1</Text>
        )
  }
                        </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },
  tabBarContainer: {
    zIndex: 10,
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  tabBarScroll: {},
  tabBar: {
    flexDirection: "row",
    alignItems: "center",
  },
  tab: {
    paddingRight: 12,
    paddingLeft: 12,
    height: 40,
    borderRadius: 8,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  activeTab: {
    backgroundColor: "#007AFF",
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
  contentScroll: {
    flex: 1,
  },
  content: {
    padding: 20,
    minHeight: 600,
  },
  formText: {
    fontSize: 18,
    color: "#888",
    marginBottom: 20,
  },
});
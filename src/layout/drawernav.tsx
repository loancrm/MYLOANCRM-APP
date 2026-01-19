import { createDrawerNavigator } from "@react-navigation/drawer";
import React, { useEffect, useState } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { jwtDecode } from "jwt-decode";
import CreateBankers from '../screens/authenticated/bankers/create';
import EditBanker from "../screens/authenticated/bankers/edit";
import ListBankers from "../screens/authenticated/bankers/list";
import AddCallBackScreen from "../screens/authenticated/callBack/add";
import CallBackEdit from "../screens/authenticated/callBack/edit";
import CallBacklist from "../screens/authenticated/callBack/list";
import CreditsForm from "../screens/authenticated/creditEvaluation/credits";
import CreditListScreen from "../screens/authenticated/creditEvaluation/list";
import DisburseDetails from "../screens/authenticated/disbursals/disburseDetails";
import Disbursalslist from "../screens/authenticated/disbursals/list";
import RevenueDetailsScreen from "../screens/authenticated/disbursals/revenueDetails";
import LeadFilesFormScreen from "../screens/authenticated/files/leadForm";
import ListFiles from "../screens/authenticated/files/list";
import LoanLeadFilesFormScreen from "../screens/authenticated/files/LoanleadForm";
import FipAddScreen from "../screens/authenticated/fip/add";
import FipListScreen from "../screens/authenticated/fip/list";
import CreateIpAddress from "../screens/authenticated/ipAddress/create";
import ListIpAddress from "../screens/authenticated/ipAddress/list";
import UpdateIpAddress from "../screens/authenticated/ipAddress/update";
import AddLeadScreen from "../screens/authenticated/lead/add";
import LeadDetailsScreen from "../screens/authenticated/lead/details";
import LeadEdit from "../screens/authenticated/lead/edit";
import LeadslistScreen from "../screens/authenticated/lead/list";
import LoginsAddScreen from "../screens/authenticated/logins/add";
import LoginsListScreen from "../screens/authenticated/logins/list";
import RejectsListScreen from "../screens/authenticated/rejects";
import SanctionAddScreen from "../screens/authenticated/sanctions/add";
import SanctionsList from "../screens/authenticated/sanctions/list";
import CreateUser from "../screens/authenticated/user/create";
import UserDetailsScreen from "../screens/authenticated/user/details";
import UserEdit from "../screens/authenticated/user/edit";
import UserlistScreen from "../screens/authenticated/user/list";
import HomeScreen from "../screens/HomeScreen";
import CustomDrawer from "./customDrawer";
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();
function LeadStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="LeadsList" component={LeadslistScreen} />
      <Stack.Screen name="AddLeads" component={AddLeadScreen} />
      <Stack.Screen name="EditLeads" component={LeadEdit} />
      
         <Stack.Screen name="LeadDetails" component={LeadDetailsScreen} 
      options={{ headerShown: false }}
     />
      </Stack.Navigator>
  );
}
  

function CallbackStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CallbacksList" component={CallBacklist} />
      <Stack.Screen name="AddCallBack" component={AddCallBackScreen}

/>
<Stack.Screen name="EditCallBack" component={CallBackEdit}

/>
    </Stack.Navigator>
  );
}

function UserStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="UsersList" component={UserlistScreen} />
   
<Stack.Screen name="CreateUser" component={CreateUser}
/>
<Stack.Screen name="UserEdit" component={UserEdit}

/>

<Stack.Screen name="UserDetails" component={UserDetailsScreen} />

    </Stack.Navigator>
  );
}

function FilesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FilesList" component={ListFiles} />
   
  <Stack.Screen name="LeadFileForm" component={LeadFilesFormScreen}/>
      <Stack.Screen name="LoanLeadFileForm" component={LoanLeadFilesFormScreen}/>
   <Stack.Screen name="LoanDetails" component={LeadDetailsScreen} 
      options={{ headerShown: false }}
     />
      <Stack.Screen name="EditLeads" component={LeadEdit} />
     
    </Stack.Navigator>
  );
}
 

function BankersStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BankersList" component={ListBankers} />
   
 <Stack.Screen name="CreateBanker" component={CreateBankers}

/>
<Stack.Screen name="EditBankers" component={EditBanker}

/>
    </Stack.Navigator>
  );
}

function IpAddressStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="IpAddressList" component={ListIpAddress} />
   
 
<Stack.Screen name="CreateIpAddress" component={CreateIpAddress} 

/>
<Stack.Screen name="UpdateIpAddress" component={UpdateIpAddress} 

/>
    </Stack.Navigator>
  );
}

function CreditStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CreditList" component={CreditListScreen} />
   
   <Stack.Screen name="CreditForm" component={CreditsForm}
    
     />
     <Stack.Screen name="CreditEditLeads" component={LeadEdit} />
     
    </Stack.Navigator>
  );
}

function LoginsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="LoginsList" component={LoginsListScreen} />
   
  <Stack.Screen name="CreateLogin" component={LoginsAddScreen}
  
    />
    </Stack.Navigator>
  );
}


function FipStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="fipList" component={FipListScreen} />
   
   <Stack.Screen name='FipAdd' component={FipAddScreen}
   
    />
    </Stack.Navigator>
  );
}

function SanctionsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SanctionsList" component={SanctionsList} />
   
   <Stack.Screen name="SanctionsForm" component={SanctionAddScreen}

/>
    </Stack.Navigator>
  );
}

function DisbursalsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DisbursalsList" component={Disbursalslist} />
   
   <Stack.Screen name="DisbursalsDetails" component={DisburseDetails}

/>
<Stack.Screen name="DisbursalsRevenue" component={RevenueDetailsScreen}

/>
    </Stack.Navigator>
  );
}

export default function AppDrawer() {

  const [userData,setUserData] = useState<any>({})
  
  useEffect(() => {
    const fetchAccountId = async () => {
      try {
        const token: any = await AsyncStorage.getItem("token");
        if (!token) return;

        const decodedToken: any = jwtDecode(token);
        setUserData(decodedToken?.user);
      } catch (error) {
        console.log("Error decoding token:", error);
      }
    };

    fetchAccountId();
  }, []);

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{ drawerLabel: "Dashboard" }}
      />
 {
  ['1','5','4','2']?.includes(userData?.userType?.toString()) &&
 <Drawer.Screen name="Users" component={UserStack}
 options={{ drawerLabel: "Users" }}
/>  }
{
  ['1','3','5','4','2']?.includes(userData?.userType?.toString()) &&
  <Drawer.Screen name="Callbacks" component={CallbackStack}
 options={{ drawerLabel: "Callbacks" }}
/>}
{
  ['1','3','5','4','2']?.includes(userData?.userType?.toString()) &&
<Drawer.Screen name="Leads" component={LeadStack}
 options={{ drawerLabel: "Leads" }}
/>
}
{
  ['1','3','5','4','2']?.includes(userData?.userType?.toString()) &&
<Drawer.Screen name="Files" component={FilesStack}
 options={{ drawerLabel: "Files" }}
/>}
{
  ['1','4','2']?.includes(userData?.userType?.toString()) &&
  <Drawer.Screen name="Bankers" component={BankersStack}
 options={{ drawerLabel: "Lenders" }}
/>}

{
  ['1','4','2']?.includes(userData?.userType?.toString()) &&
  <Drawer.Screen name="IpAddress" component={IpAddressStack}
options={{ drawerLabel: "Ip Address" }}
/>
}
{
  ['1','4','2']?.includes(userData?.userType?.toString()) &&
<Drawer.Screen name="CreditEvaluation" component={CreditStack}
 options={{ drawerLabel: "Credit Evaluation" }}
/>}
{
  ['1','4','2']?.includes(userData?.userType?.toString()) &&
<Drawer.Screen name="Logins" component={LoginsStack} 
options={{ drawerLabel: "Logins" }}
/>}

{
  ['1','4','2']?.includes(userData?.userType?.toString()) &&
<Drawer.Screen name='Fip' component={FipStack} 
options={{ drawerLabel: "Files in Progress" }}
/>}
{
  ['1','4','2']?.includes(userData?.userType?.toString()) &&
<Drawer.Screen name="Sanctions" component={SanctionsStack}
options={{ drawerLabel: "Sanctions" }}
/>}
{
  ['1','4','2']?.includes(userData?.userType?.toString()) &&
<Drawer.Screen name="Disbursals" component={DisbursalsStack}
options={{ drawerLabel: "Disbursals" }}
/>
}  
 
{
  ['1','4','2']?.includes(userData?.userType?.toString()) &&
<Drawer.Screen name="rejects" component={RejectsListScreen}
options={{ drawerLabel: "Rejects" }}
/>
}  
    </Drawer.Navigator>
  );
}

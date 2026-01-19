import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CreateBankers from "../screens/authenticated/bankers/create";
import EditBanker from "../screens/authenticated/bankers/edit";
import AddCallBackScreen from "../screens/authenticated/callBack/add";
import CallBackEdit from "../screens/authenticated/callBack/edit";
import CreditsForm from "../screens/authenticated/creditEvaluation/credits";
import DisburseDetails from "../screens/authenticated/disbursals/disburseDetails";
import RevenueDetailsScreen from "../screens/authenticated/disbursals/revenueDetails";
import LoanLeadFilesFormScreen from "../screens/authenticated/files/LoanleadForm";
import LeadFilesFormScreen from "../screens/authenticated/files/leadForm";
import LeadProfileScreen from "../screens/authenticated/files/profile";
import FipAddScreen from "../screens/authenticated/fip/add";
import CreateIpAddress from "../screens/authenticated/ipAddress/create";
import UpdateIpAddress from "../screens/authenticated/ipAddress/update";
import AddLeadScreen from "../screens/authenticated/lead/add";
import LeadDetailsScreen from "../screens/authenticated/lead/details";
import LoginsAddScreen from "../screens/authenticated/logins/add";
import SanctionAddScreen from "../screens/authenticated/sanctions/add";
import CreateUser from "../screens/authenticated/user/create";
import UserEdit from "../screens/authenticated/user/edit";

const Stack = createNativeStackNavigator();

export default function HiddenStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AddLeads" component={AddLeadScreen} />
      <Stack.Screen name="EditLeads" component={AddLeadScreen} />
      <Stack.Screen name="LeadDetails" component={LeadDetailsScreen} />

      <Stack.Screen name="AddCallBack" component={AddCallBackScreen} />
      <Stack.Screen name="EditCallBack" component={CallBackEdit} />

      <Stack.Screen name="SanctionsForm" component={SanctionAddScreen} />

      <Stack.Screen name="DisbursalsDetails" component={DisburseDetails} />

      <Stack.Screen name="DisbursalsRevenue" component={RevenueDetailsScreen} />

      <Stack.Screen name="CreateUser" component={CreateUser} />
      <Stack.Screen name="UserEdit" component={UserEdit} />

      <Stack.Screen name="CreateBanker" component={CreateBankers} />
      <Stack.Screen name="EditBankers" component={EditBanker} />

      <Stack.Screen name="CreateIpAddress" component={CreateIpAddress} />
      <Stack.Screen name="UpdateIpAddress" component={UpdateIpAddress} />

      <Stack.Screen name="LeadProfile" component={LeadProfileScreen} />
      <Stack.Screen name="LeadFileForm" component={LeadFilesFormScreen} />
      <Stack.Screen
        name="LoanLeadFileForm"
        component={LoanLeadFilesFormScreen}
      />

      <Stack.Screen name="CreditForm" component={CreditsForm} />

      <Stack.Screen name="CreateLogin" component={LoginsAddScreen} />

      <Stack.Screen name="FipAdd" component={FipAddScreen} />

      {/* Add the rest of hidden screens here */}
    </Stack.Navigator>
  );
}

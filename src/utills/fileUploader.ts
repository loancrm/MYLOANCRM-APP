import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import * as DocumentPicker from "expo-document-picker";
 

export const pickAndUploadFiles = async ({
  type,
  leadId,
  accountId,
}: any) => {
  try {
    const result = await DocumentPicker.getDocumentAsync({
      multiple: true,
      copyToCacheDirectory: true,
      type: "*/*",
    });
    if (result.canceled) return { success: false, error: "User cancelled" };

    const uploadUrl = `https://files.loancrm.org/files?type=${type}&leadId=${leadId}&accountId=${accountId}`;

    const uploadedResults: any[] = [];

    for (const file of result.assets) {
      const formData = new FormData();
      formData.append("files", {
        uri: file.uri,
        name: file.name,
        type: file.mimeType || "application/octet-stream",
      } as any);
 const tokenv = await AsyncStorage.getItem('token')
      const res = await axios.post(uploadUrl, formData, {
        headers: {
          Authorization: `Bearer ${tokenv}`,  
          "Content-Type": "multipart/form-data",
        },
      });

      uploadedResults.push(res.data);
    }

      console.log('filesresult');
    console.log(uploadedResults);

    return { success: true, uploaded: uploadedResults };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

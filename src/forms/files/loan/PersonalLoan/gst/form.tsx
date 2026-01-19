import CustomSubmitButton from '@/src/ui/customSubmitButton';
import CustomInputField from '@/src/ui/customTextField';
import UploadAndPreviewFiles from '@/src/ui/fileUploader3';
import CustomDatePicker from '@/src/ui/reUsbaleDatePicker';
import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useGst } from './hook';

export default function GstForm({data,refresh}:any) {
    const {formik,loading,addRow,deleteRow,dirty,setDirty} = useGst(data,refresh)
 const [editingValues, setEditingValues] = useState<any>({});

  const handleTextChange = (index: any, field: any, value: any) => {
    setEditingValues((prev: any) => ({
      ...prev,
      [`${index}-${field}`]: value,
    }));
  };

  const handleBlur = (index: any, field: any) => {
    formik.setFieldValue(`gstDetails.${index}.${field}`, editingValues[`${index}-${field}`]);
    setEditingValues((prev: any) => {
      const updated = { ...prev };
      delete updated[`${index}-${field}`];
      return updated;
    });
  };

  return (
 <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: "#fff" ,}}
      contentContainerStyle={{ flexGrow: 1, padding: 10 }}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={50}
    >
   <UploadAndPreviewFiles
            label="Business Proof"
            formik={formik}
            fileKey="gstCertificate"
            index={null}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
         
          />

            {/* Add Button */}
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 8 }}>
                  <TouchableOpacity onPress={addRow}>
                    <Icon name="add-circle-outline" size={30} color="#000" />
                  </TouchableOpacity>
                </View>

                    {/* List Rows */}
                      {formik?.values?.gstDetails?.map((item: any, index: any) => (
                        <View
                          key={index}
                          style={{
                            borderWidth: 1,
                            borderStyle: "dotted",
                            borderColor: "#212121",
                            borderRadius: 8,
                            padding: 10,
                            marginBottom: 12,
                            backgroundColor: "#fafafa",
                
                          }}
                        >
                               {/* Delete Button */}
                                      {index !== 0 && (
                                        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 6 }}>
                                          <TouchableOpacity onPress={() => deleteRow(index)}>
                                            <Icon name="delete" size={24} color="red" />
                                          </TouchableOpacity>
                                        </View>
                                      )}

                               <CustomInputField
            label="Operating State "
            placeholder="Enter Operating State "
            value={
              editingValues[`${index}-operatingState`] ??
              formik.values.gstDetails[index]?.operatingState
            }
            onChangeText={(value: any) => handleTextChange(index, 'operatingState', value)}
            onBlur={() => handleBlur(index, 'operatingState')}
            errorMessage={formik?.errors?.gstDetails?.[index]?.operatingState}
          />    

                 <CustomInputField
            label="Year"
            placeholder="Enter Year"
            keyboardType='numeric'
            value={
              editingValues[`${index}-year`] ??
              formik.values.gstDetails[index]?.year
            }
            onChangeText={(value: any) => handleTextChange(index, 'year', value)}
            onBlur={() => handleBlur(index, 'year')}
            errorMessage={formik?.errors?.gstDetails?.[index]?.year}
          />       

                 <CustomInputField
            label="Month "
            placeholder="Enter Month"
            keyboardType='numeric'
            value={
              editingValues[`${index}-month`] ??
              formik.values.gstDetails[index]?.month
            }
            max={12}
            onChangeText={(value: any) => handleTextChange(index, 'month', value)}
            onBlur={() => handleBlur(index, 'month')}
            errorMessage={formik?.errors?.gstDetails?.[index]?.month}
          />  

             <CustomDatePicker
                label="Filing Period "
                initialDate={item?.filingPeriod ? new Date(item.filingPeriod) : null}
                placeholder="Select Filing Period "
                onDateChange={(value: any) =>
                  formik.setFieldValue(`gstDetails.${index}.filingPeriod`, value)
                }
                errorMessage={formik?.errors?.gstDetails?.[index]?.filingPeriod}
              />

                      <CustomInputField
            label="GSTR-3B Sale"
            placeholder="Enter GSTR-3B Sale"
            keyboardType='numeric'
            value={
              editingValues[`${index}-gst3BSale`] ??
              formik.values.gstDetails[index]?.gst3BSale
            }
          
            onChangeText={(value: any) => handleTextChange(index, 'gst3BSale', value)}
            onBlur={() => handleBlur(index, 'gst3BSale')}
            errorMessage={formik?.errors?.gstDetails?.[index]?.gst3BSale}
          />    

           <UploadAndPreviewFiles
            label="GSTR-3B Attachments"
            formik={formik}
            fileKey="gstDetails"
            index={index}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
            mainkey="gstDetails"
          />

                        </View>
         ))}

             <CustomSubmitButton
        title="Save"
        disabled={
          formik?.isSubmitting ||
          !formik?.isValid ||
          (!formik?.dirty && !dirty) ||
          loading
        }
        onPress={() => formik?.handleSubmit()}
      />
    </KeyboardAwareScrollView>
  )
}

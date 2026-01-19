import CustomInputField from "@/src/ui/customTextField"
import { Button, Image, Text, TouchableOpacity, View } from "react-native"
import Icon from "react-native-vector-icons/MaterialCommunityIcons"

const PropriterShipCoApplicantCibil = ({ formik, selectFiles }: any) => {
  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 16, fontWeight: "800" }}>Co-Applicant Details</Text>

      <View style={{ flex: 1, gap: 4, marginTop: 6 }}>
        {formik.values.coApplicantCibil.map((coApplicant: any, index: number) => (
          <View key={index} style={{ marginBottom: 16 }}>
            <CustomInputField
              label={`Co-Applicant Name #${index + 1}`}
              placeholder="Enter Co-Applicant Name"
              value={formik.values.coApplicantCibil[index]?.name}
              onChangeText={formik.handleChange(`coApplicantCibil.${index}.name`)}
              onBlur={formik.handleBlur(`coApplicantCibil.${index}.name`)}
              errorMessage={formik.errors.coApplicantCibil?.[index]?.name}
            />

            <CustomInputField
              label="Co-Applicant PAN Number"
              placeholder="Enter PAN Number"
              value={formik.values.coApplicantCibil[index]?.panNumber}
              onChangeText={formik.handleChange(`coApplicantCibil.${index}.panNumber`)}
              onBlur={formik.handleBlur(`coApplicantCibil.${index}.panNumber`)}
              errorMessage={formik.errors.coApplicantCibil?.[index]?.panNumber}
            />

            <CustomInputField
              label="Co-Applicant Aadhar Number"
              keyboardType="phone-pad"
              placeholder="Enter Aadhar Number"
              value={formik.values.coApplicantCibil[index]?.aadharNumber}
              onChangeText={formik.handleChange(`coApplicantCibil.${index}.aadharNumber`)}
              onBlur={formik.handleBlur(`coApplicantCibil.${index}.aadharNumber`)}
              errorMessage={formik.errors.coApplicantCibil?.[index]?.aadharNumber}
            />

            <CustomInputField
              label="Co-Applicant Mobile Number"
              keyboardType="phone-pad"
              placeholder="Enter Mobile Number"
              value={formik.values.coApplicantCibil[index]?.mobileNumber}
              onChangeText={formik.handleChange(`coApplicantCibil.${index}.mobileNumber`)}
              onBlur={formik.handleBlur(`coApplicantCibil.${index}.mobileNumber`)}
              errorMessage={formik.errors.coApplicantCibil?.[index]?.mobileNumber}
            />

            <CustomInputField
              label="Co-Applicant Cibil Score"
              keyboardType="phone-pad"
              placeholder="Enter cibilScore"
              value={formik.values.coApplicantCibil[index]?.cibilScore}
              onChangeText={formik.handleChange(`coApplicantCibil.${index}.cibilScore`)}
              onBlur={formik.handleBlur(`coApplicantCibil.${index}.cibilScore`)}
              errorMessage={formik.errors.coApplicantCibil?.[index]?.cibilScore}
            />

            <Button
              title={`Select & Upload Applicant Photo #${index + 1}`}
              onPress={() => selectFiles('coApplicantCibilReport', '*/*', index)}
            />

             {
                      formik?.values?.selectedFiles['coApplicantCibilReport'][index]?.links?.length > 0 && 
                    
                        <View
                        key={index}
                   style={{
              height: 300,
              width: '100%',
              borderWidth: 1,
              borderColor: 'rgba(33, 33, 33, 0.1)', // equivalent to #2121211a hex but valid
              padding: 1,
              position: 'relative',
              borderRadius:12
            }}
                     >
                       <TouchableOpacity style={ {
                position: 'absolute',
                top: 10,
                right: 10,
                backgroundColor: 'rgba(249, 11, 11, 0.6)',
                borderRadius: 15,
                padding: 5,
                zIndex:200
              }} 
              
            //   onPress={() => onDelete('voterId',index)}
              >
                    <Icon name="delete" size={24} color="white" />
                  </TouchableOpacity>
                      <Image
                    source={{ uri: formik?.values?.selectedFiles['coApplicantCibilReport'][index]?.links[index] }}
                    style={{
                width: 300,
                height: 300,
                borderRadius: 10,
              }}
                    resizeMode="contain"
                  />
                  </View>
            
                      
                    
                      
                    }
          </View>
        ))}
      </View>
    </View>
  )
}

export default PropriterShipCoApplicantCibil

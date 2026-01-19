import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    Image,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface IKycDoc {
  name: string;
  kycOtherDocuments?: string[];
  coApplicantOtherDocuments?: string[];
}

interface ICibilData {
  applicantName: string;
  applicantPhoto?: string[];

  pan: string | string[];
  aadhaar: string | number | string[];
  aadharCard?: string[];
  voterId?: string[];
  kycOtherDocuments?: IKycDoc[];

  coApplicantName: string;
  applicantRelation: string;

  coApplicantPhoto?: string[];
  coApplicantPan?: string[];
  coApplicantAadhaar?: string[];
  coApplicantVoterId?: string[];
  coApplicantOtherDocuments?: IKycDoc[];
}

export default function CibilReportsAccordion({
  cibil,
}: any) {
  const [open, setOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const openPreview = (url: string) => {
    if (url.startsWith("http")) setPreviewImage(url);
    else setPreviewImage("https://" + url);
  };

  const ImageIcon = (url: string) => (
    <TouchableOpacity onPress={() => openPreview(url)}>
      <Ionicons name="image-outline" size={32} color="#4A47F5" />
    </TouchableOpacity>
  );

  const renderImagesOrDash = (arr?: string[]) => {
    if (!arr || arr.length === 0) {
      return <Text style={styles.value}>-</Text>;
    }

    return (
      <View style={{ flexDirection: "row", marginTop: 3 }}>
        {arr.map((img, i) => (
          <View key={i} style={{ marginRight: 8 }}>
            {ImageIcon(img)}
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.wrapper}>
      {/* ACCORDION HEADER */}
      <TouchableOpacity style={styles.header} onPress={() => setOpen(!open)}>
        <Text style={styles.headerText}>Cibil Reports</Text>
        <Ionicons
          name={open ? "chevron-up" : "chevron-down"}
          size={22}
          color="#333"
        />
      </TouchableOpacity>

      {open && (
        <View style={styles.body}>
          {/* APPLICANT DETAILS */}
          <Text style={styles.sectionTitle}>Applicant Details</Text>

          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.label}>Applicant Name</Text>
              <Text style={styles.value}>{cibil.applicantName}</Text>
            </View>

            <View style={styles.col}>
              <Text style={styles.label}>Aadhaar</Text>
              
               <Text style={styles.value}>{cibil.aadhaar}</Text>
            </View>

            <View style={styles.col}>
              <Text style={styles.label}>PAN</Text>
             <Text style={styles.value}>{cibil.pan}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>{cibil?.email}</Text>
            </View>

            <View style={styles.col}>
              <Text style={styles.label}>CibilScore</Text>
              <Text style={styles.value}>{cibil?.CibilScore}</Text>
            </View>
          </View>

          {/* Applicant Photo */}
          {cibil.applicantPhoto?.length > 0 && (
            <View style={styles.imageRow}>
              <Text style={styles.label}>Photo</Text>
              {cibil.applicantPhoto.map((img:any, i:any) => (
                <View key={i} style={{ marginLeft: 10 }}>
                  {ImageIcon(img)}
                </View>
              ))}
            </View>
          )}

          <View style={styles.divider} />

          {/* CO-APPLICANT DETAILS */}
          <Text style={styles.sectionTitle}>Co-Applicant Details</Text>

          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.label}>Co-Applicant Name</Text>
              <Text style={styles.value}>{cibil.coApplicantName}</Text>
            </View>

            <View style={styles.col}>
              <Text style={styles.label}>Mobile Number</Text>
              <Text style={styles.value}>{cibil?.mobileNumber}</Text>
            </View>

            <View style={styles.col}>
              <Text style={styles.label}>Aadhaar</Text>
              {renderImagesOrDash(cibil.coApplicantAadhaar)}
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.label}>PAN</Text>
              {renderImagesOrDash(cibil.coApplicantPan)}
            </View>

            <View style={styles.col}>
              <Text style={styles.label}>CibilScore</Text>
              <Text style={styles.value}>{cibil?.cibilScore}</Text>
            </View>
          </View>

          {/* Co-Applicant Photo */}
          {cibil.coApplicantPhoto?.length > 0 && (
            <View style={styles.imageRow}>
              <Text style={styles.label}>Photo</Text>
              {cibil.coApplicantPhoto.map((img:any, i:any) => (
                <View key={i} style={{ marginLeft: 10 }}>
                  {ImageIcon(img)}
                </View>
              ))}
            </View>
          )}
        </View>
      )}

      {/* IMAGE PREVIEW MODAL */}
      <Modal visible={!!previewImage} transparent>
        <View style={styles.modalBg}>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setPreviewImage(null)} />
          <Image
            source={{ uri: previewImage || "" }}
            resizeMode="contain"
            style={styles.previewImage}
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "#f6f9ff",
    borderColor: "#dde3f0",
    borderWidth: 1,
    borderRadius: 10,
    overflow: "hidden",
    marginVertical: 10,
  },
  header: {
    padding: 14,
    backgroundColor: "#e9f0ff",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "600",
  },
  body: { padding: 14 },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginVertical: 10,
  },
  row: {
    flexDirection: "row",
    marginBottom: 15,
  },
  col: { flex: 1 },
  label: { fontSize: 14, color: "#666", fontWeight: "600" },
  value: { fontSize: 15, color: "#000", marginTop: 3 },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 15,
  },
  imageRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.85)",
    justifyContent: "center",
  },
  previewImage: {
    width: "90%",
    height: "70%",
    alignSelf: "center",
    borderRadius: 10,
  },
});

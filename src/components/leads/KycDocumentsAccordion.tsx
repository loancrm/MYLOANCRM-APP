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

interface IKycData {
  applicantName: string;
  applicantPhoto?: string[];

  pan: string | string[];
  panCard?: string[];
  aadhaar: string | number;
  aadharCard?: string[];
  voterId?: string[];

  coApplicantName: string;
  coApplicantAadhaar?: string[];
  coApplicantPan?: string[];
  coApplicantVoterId?: string[];
  coApplicantPhoto?: string[];
}

export default function KycDocumentsAccordion({
  data,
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

  const renderField = (label: string, value?: string | number | string[]) => {
    const isImageArray = Array.isArray(value) && value.length > 0;

    return (
      <View style={styles.item}>
        <Text style={styles.label}>{label}</Text>

        {isImageArray ? (
          <View style={{ flexDirection: "row", marginTop: 4 }}>
            {value.map((img, i) => (
              <View key={i} style={{ marginRight: 6 }}>
                {ImageIcon(img)}
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.value}>
            {value && typeof value !== "object" ? value : "-"}
          </Text>
        )}
      </View>
    );
  };

  return (
    <View style={styles.wrapper}>
      {/* HEADER */}
      <TouchableOpacity style={styles.header} onPress={() => setOpen(!open)}>
        <Text style={styles.headerText}>KYC Documents</Text>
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
            {renderField("Applicant Name", data.applicantName)}

            {renderField("Aadhaar", data.aadhaar)}

            {renderField("PAN", Array.isArray(data.panCard) ? data.panCard : data.pan)}
          </View>

          <View style={styles.row}>
            {renderField("Voter Card", data.voterId)}
          </View>

          {/* Applicant Photo */}
          {data.applicantPhoto?.length > 0 && (
            <View style={styles.photoRow}>
              <Text style={styles.label}>Photo</Text>
              {data.applicantPhoto.map((img:any, i:any) => (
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
            {renderField("Co-Applicant Name", data.coApplicantName)}

            {renderField("Mobile Number", "-")}

            {renderField("Aadhaar", data.coApplicantAadhaar)}
          </View>

          <View style={styles.row}>
            {renderField("PAN", data.coApplicantPan)}

            {renderField("Voter Card", data.coApplicantVoterId)}
          </View>

          {/* Co-Applicant Photo */}
          {data.coApplicantPhoto?.length > 0 && (
            <View style={styles.photoRow}>
              <Text style={styles.label}>Photo</Text>
              {data.coApplicantPhoto.map((img:any, i:any) => (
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
    marginVertical: 10,
    overflow: "hidden",
  },
  header: {
    padding: 14,
    backgroundColor: "#e9f0ff",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerText: { fontSize: 18, fontWeight: "600" },
  body: { padding: 14 },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginVertical: 10,
  },
  row: {
    flexDirection: "row",
    marginBottom: 16,
  },
  item: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  value: {
    marginTop: 4,
    fontSize: 15,
    color: "#000",
  },
  photoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 15,
  },
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.85)",
    justifyContent: "center",
  },
  previewImage: {
    width: "90%",
    height: "70%",
    alignSelf: "center",
    borderRadius: 12,
  },
});

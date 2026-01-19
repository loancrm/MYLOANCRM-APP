import { Ionicons } from "@expo/vector-icons";
import { DrawerContentScrollView, DrawerItemList, DrawerContentComponentProps } from "@react-navigation/drawer";
import { LinearGradient } from "expo-linear-gradient";
import React, { useMemo } from "react";

import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { projectConstantsLocal } from "../constants/projectConstants";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import useDecodedUser from "../hooks/useDecodedUser";
import { logout } from "../store/authActions";
import { RootState } from "../store/store";
import { ensureHttps } from "../ui/ensureHttps";

export default function CustomDrawer(props: DrawerContentComponentProps) {
  const dispatch = useAppDispatch();

  const { users } = useAppSelector((state: RootState) => state.dashboard);
  const { user: ud, loading: ul } = useDecodedUser();

  // ✅ FIXED: useMemo now updates when users arrive
  const userData: any = useMemo(() => {
    if (!ud?.id || !Array.isArray(users)) return {};

    const found = users.find((x: any) => x?.id === ud?.id);
    return found || {};
  }, [users, ud?.id, ul]);

  const { accountData, accountDataLoading } = useAppSelector(
    (state: RootState) => state.users
  );

  const { activeSubscription } = useAppSelector(
    (state: RootState) => state.subscription
  );

  console.log("👉 FINAL userData:", userData);

  // PROFILE PIC HANDLER
  const profilePic = (() => {
    const img = userData?.userImage?.[0];
    if (typeof img === "string" && img.startsWith("http")) {
      return ensureHttps(img);
    }
    return require("../../assets/noprof.jpg");
  })();

  // FINAL USER OBJECT (for display)
  const user = {
    name: userData?.name ?? "User",
    designation:
      projectConstantsLocal.USER_TYPE?.find(
        (x) => x.id == userData?.userType
      )?.name ?? "Member",
    profilePic,
    walletBalance: accountData?.walletBalance ?? 0,
  };

  if (accountDataLoading) {
    return (
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 16 }}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* ⭐ PROFILE SECTION */}
      <LinearGradient
        colors={["#667eea", "#764ba2"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.profileContainer}
      >
        <View style={{ flexDirection: "row" }}>
          <View style={styles.profileImageWrapper}>
            <Image
              source={
                typeof user.profilePic === "string"
                  ? { uri: user.profilePic }
                  : user.profilePic
              }
              style={styles.profileImage}
            />
            <View style={styles.profileImageBorder} />
          </View>

          <View style={styles.profileTextContainer}>
            <Text style={styles.userName} numberOfLines={1}>
              {user.name}
            </Text>

            {/* ✅ FIXED: designation now renders correctly */}
            <Text style={styles.userDesignation} numberOfLines={1}>
              {user.designation}
            </Text>

            <View style={styles.walletRow}>
              <Ionicons name="wallet" size={18} color="#fff" />
              <Text style={styles.walletBalance}>
                ₹ {user.walletBalance.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>

        {/* SUBSCRIPTION INFO */}
        {activeSubscription && (
          <View style={{ marginTop: 10 }}>
            <View style={styles.subRow}>
              <Ionicons name="star" size={16} color="#ffd700" />
              <Text style={styles.subText}>
                {activeSubscription?.plan_name || "No Plan"}
              </Text>
            </View>

            <View style={[styles.subRow, { marginTop: 4 }]}>
              <Ionicons name="time-outline" size={16} color="#fff" />
              <Text style={styles.subText}>
                Expires:{" "}
                {activeSubscription?.end_date
                  ? new Date(activeSubscription.end_date).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )
                  : "--"}
              </Text>
            </View>
          </View>
        )}
      </LinearGradient>

      {/* ⭐ MENU ITEMS */}
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.drawerContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <DrawerItemList 
          {...props}
          itemStyle={styles.drawerItem}
        />
      </DrawerContentScrollView>

      {/* ⭐ FOOTER */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => dispatch(logout())}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#ff6b6b", "#ee5a6f"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.logoutGradient}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.version}>v1.0.0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffff" },
  profileContainer: {
    flexDirection: "column",
    paddingTop: Platform.OS === "ios" ? 50 : 40,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  profileImageWrapper: { position: "relative" },
  profileImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: "#ffffff",
  },
  profileImageBorder: {
    position: "absolute",
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.5)",
    top: -2,
    left: -2,
  },
  profileTextContainer: { marginLeft: 16, flex: 1 },
  userName: { fontSize: 20, fontWeight: "700", color: "#ffffff" },
  userDesignation: { fontSize: 14, marginTop: 6, color: "#f5f5f5" },
  walletRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  walletBalance: { fontSize: 15, marginLeft: 6, color: "#fff", fontWeight: "700" },
  subRow: { flexDirection: "row", alignItems: "center" },
  subText: { color: "#fff", marginLeft: 6, fontSize: 13, fontWeight: "600" },
  drawerContent: { paddingTop: 8, flexGrow: 1 },
  drawerItem: {
    borderRadius: 8,
    marginHorizontal: 8,
    marginVertical: 2,
  },
  footer: { padding: 20, backgroundColor: "#fafafa" },
  logoutBtn: { borderRadius: 12, overflow: "hidden" },
  logoutGradient: { paddingVertical: 14, alignItems: "center" },
  logoutText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  version: { marginTop: 16, textAlign: "center", color: "#888", fontSize: 11 },
});

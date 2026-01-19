import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation, useRoute } from "@react-navigation/native";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Text } from "react-native-paper";

export default function CustomBottomTabs() {
  const navigation: any = useNavigation();
  const route = useRoute();

  console.log('routename',route.name);
  

  const routeName = route.name;

  const onPressTab = (key: string) => navigation.navigate(key);

  return (
    <View style={styles.container}>

      {/* Home */}
      <TouchableOpacity style={styles.tabItem} onPress={() => onPressTab("Home")}>
        <MaterialCommunityIcons
          name="view-dashboard-outline"
          size={22}
          color={routeName == 'Home' ? "#3F51B5" : "#6f6f6f"}
        />
        <Text
          style={[
            styles.label,
            { color: routeName == 'Home' ? "#3F51B5" : "#6f6f6f" },
          ]}
        >
          DashBoard
        </Text>
      </TouchableOpacity>

      {/* Files */}
      <TouchableOpacity style={styles.tabItem} onPress={() => onPressTab("Files")}>
        <MaterialCommunityIcons
          name="file-search-outline"
          size={22}
          color={routeName == 'FilesList' ? "#3F51B5" : "#6f6f6f"}
        />
        <Text
          style={[
            styles.label,
            { color: routeName == 'FilesList' ? "#3F51B5" : "#6f6f6f" },
          ]}
        >
          Files
        </Text>
      </TouchableOpacity>

      {/* Center Add Button */}
      <View style={styles.centerWrapper}>
        <TouchableOpacity
          style={styles.centerButton}
          onPress={() => navigation.navigate("Leads")}
        >
          <MaterialCommunityIcons name="plus" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Logins */}
      <TouchableOpacity style={styles.tabItem} onPress={() => onPressTab("Logins")}>
        <MaterialCommunityIcons
          name="history"
          size={22}
          color={routeName == 'LoginsList' ? "#3F51B5" : "#6f6f6f"}
        />
        <Text
          style={[
            styles.label,
            { color: routeName == 'LoginsList' ? "#3F51B5" : "#6f6f6f" },
          ]}
        >
          Logins
        </Text>
      </TouchableOpacity>

      {/* Users */}
      <TouchableOpacity style={styles.tabItem} onPress={() => onPressTab("Users")}>
        <MaterialCommunityIcons
          name="account-outline"
          size={22}
          color={routeName == 'UsersList' ? "#3F51B5" : "#6f6f6f"}
        />
        <Text
          style={[
            styles.label,
            { color: routeName == 'UsersList' ? "#3F51B5" : "#6f6f6f" },
          ]}
        >
          Users
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: 70,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 22,
  },

  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    wordWrap: "nowrap"
  },

  label: {
    fontSize: 12,
    marginTop: 4,
    wordWrap: "nowrap"
  },

  centerWrapper: {
    width: 70,
    alignItems: "center",
  },

  centerButton: {
    width: 60,
    height: 60,
    backgroundColor: "#4C5FD7",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -28,
    elevation: 6,
  },
});

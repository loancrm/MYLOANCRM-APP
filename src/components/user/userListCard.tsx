import { showSnackbar } from "@/src/features/snackBar/slice";
import { updateUserStatus } from "@/src/features/users/sllice";
import { useAppDispatch } from "@/src/hooks/hook";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { IconButton, Menu } from "react-native-paper";

const UserListCard = ({ item, navigation,reload }: any) => {
  const [visible, setVisible] = useState(false);
  const dispatch = useAppDispatch()

  const handleActiveInactiveUser = (id:any) => {

    
    dispatch(updateUserStatus({id:id,data:{
      status:item?.status == 'Active' ? 'Inactive' : 'Active'
    }}))
    .then((action) => {
      const data = action.payload

      dispatch(showSnackbar({message:"User status changed...!"}))
      setVisible(false)
      reload()

    })
    .catch((err:any) => {
dispatch(showSnackbar({message:"An Error occured...!",type:'error'}))
      setVisible(false)
      
    })
  }
  
  return (
    <View style={styles.container}>
      <View style={styles.outerWrapper}>
        <TouchableOpacity
        onPress={() => navigation.navigate("UserDetails", { userId: item?.id }) }
        >
        <View style={styles.contentWrapper}
        
        >
          <Image

            source={
              item.userImage?.length > 0
                ? { uri: item.userImage[0] }
                : { uri: "https://avatar.iran.liara.run/public" }
            }
            style={styles.userImage}
          />
          <View>
            <Text style={{ fontWeight: "bold", fontSize: 22 }}>
              {item.name}
            </Text>
            <Text style={{ fontSize: 14 }}>{item.email}</Text>
          </View>
        </View>
        </TouchableOpacity>
        <Menu
          visible={visible}
          onDismiss={() => setVisible(!visible)}
          anchor={
            <IconButton
              icon="dots-vertical" // uses MaterialCommunityIcons
              size={24}
              onPress={() => setVisible(!visible)}
            />
          }
        >
          <Menu.Item
            onPress={() => {
              setVisible(false);
              navigation.navigate("UserEdit", { userId: item?.id });
            }}
            title="Edit"
          />
          <Menu.Item
            onPress={() => {
              setVisible(false);
              navigation.navigate("UserDetails", { userId: item?.id });
            }}
            title="View"
          />
          <Menu.Item
            onPress={() => handleActiveInactiveUser(item?.id)}
            title={item?.status == 'Active' ?  'Inactive'  : 'Active'  }
          />
        </Menu>
        
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.statusWrapper}>
          <Text style={{ fontWeight: 500 }}>Status: </Text>
          <Text
            style={[
              styles.userStatus,
              { backgroundColor: item.status === "Active" ? "green" : "red" },
            ]}
          >
            {item.status}
          </Text>
        </View>
        <View>
          <Text style={styles.accText}>
            Joining Date: {item.addedOn.split("T")[0]}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderWidth: 2,
    borderRadius: 10,
    borderColor: "#ccc0c0ff",
    marginBottom: 10,
  },
  userImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  contentWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    padding: 10,
  },
  outerWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  userStatus: {
    color: "white",
    paddingHorizontal: 10,
    paddingVertical: 4,
    fontWeight: "bold",
    borderRadius: 20,
    fontSize: 12,
  },
  statusWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  accText: { fontWeight: 500, fontSize: 12 },
  detailsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
  },
});

export default UserListCard;
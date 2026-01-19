import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { IconButton, Menu } from "react-native-paper";



const IpAddressCard = React.memo(({ item }:any) => {
    const [visible, setVisible] = useState(false);
    const navigation:any = useNavigation()

     const onClickEdit = useCallback(() => {
        setVisible(false);
        navigation.navigate("UpdateIpAddress", {
          ipAddressId: item?.ipAddressId,
        });
      }, []);
      
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
    <Text style={styles.title}>{item?.ipAddressName }</Text>

         <Menu
          visible={visible}
          onDismiss={() => setVisible(false)}
          anchor={
            <IconButton
            style={{backgroundColor:'#2121211a'}}
              icon="dots-vertical"
              size={24}
              onPress={() => setVisible(true)}
            />
          }
        >
          <Menu.Item onPress={() => {
            onClickEdit()
          }} title="Edit" />
          
        </Menu>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{item.ipAddress}</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    elevation: 6,
    marginBottom:4,
    padding: 8,
    shadowColor: "#891EFF10",
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    width:'100%'
  },
  headerRow: {
    flexDirection: "row",
    alignItems: 'flex-start',
    marginBottom: 16,
    justifyContent: "space-between",
    
  },
  iconHouse: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#7581CC",
    alignSelf: "flex-end",
    backgroundColor: "#f6f7fd",
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  content: {
    paddingLeft: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#21213a",
    marginBottom: 7,
    letterSpacing: 0.2,
  },
  label: {
    fontSize: 14,
    color: "#444",
    opacity: 0.7,
  },
  date: {
    fontSize: 14,
    color: "#7581cc",
    marginBottom: 6,
  },
  statusRow: {
    position:'absolute',
    bottom:0,
    right:0,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: "#7581cc",
    marginRight: 7,
  },
  status: {
    fontSize: 14,
    color: "#7581cc",
    fontWeight: "500",
  },
});

export default IpAddressCard;

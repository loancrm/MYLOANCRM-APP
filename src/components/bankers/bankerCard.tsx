import { Colors } from "@/src/thems/color";
import { ensureHttps } from "@/src/ui/ensureHttps";
import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AntDesign from "react-native-vector-icons/AntDesign";


type BankersCardProps = {
  item: {
    id: number;
    name: string;
    createdOn: string;
    lastBankerInternalStatus: number;
    imageFiles: string[];
    bankerId: string;
    createdBy: string;
    // Add additional props based on your needs
  };
 
};

const getStatusText = (status: number) => {
  if (status === 1) return "new";
  if (status == 2) return "Archived"
  
};

const BankersCard: React.FC<BankersCardProps> = React.memo(({ item }) => {
    const [visible, setVisible] = useState(false);
    const navigation:any = useNavigation()

     const onClickEdit = useCallback(() => {
        setVisible(false);
        navigation.navigate("EditBankers", {
          bankersId: item?.id,
        });
      }, []);
      
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
       <Image
  source={
    item?.imageFiles?.length > 0 && item.imageFiles[0]
      ? { uri:  ensureHttps( item.imageFiles[0]) }
      : { uri: 'https://static.vecteezy.com/system/resources/thumbnails/013/948/616/small/bank-icon-logo-design-vector.jpg' }
  }
  style={styles.image}
/>


      <TouchableOpacity onPress={onClickEdit}>
              <AntDesign name="edit" size={20} color={Colors.p2} />
            </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{item.name || "Bank card"}</Text>
        <Text style={styles.label}>Created on:</Text>
        <Text style={styles.date}>
          {new Date(item.createdOn).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
        </Text>
        <View style={styles.statusRow}>
            <View style={{backgroundColor:item?.lastBankerInternalStatus == 2 ?  '#eb40341a': '#2121211a',padding:2,paddingLeft:6,paddingRight:6, flexDirection:'row',alignItems:'center',borderRadius:12}} >
<View style={{...styles.dot,backgroundColor:item?.lastBankerInternalStatus == 2 ?  'red': 'green'}} />
          <Text style={{...styles.status,color:item?.lastBankerInternalStatus == 2 ?  'red': 'green'}}>{getStatusText(item.lastBankerInternalStatus)}</Text>

            </View>
                  </View>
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
    padding: 12,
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

export default BankersCard;

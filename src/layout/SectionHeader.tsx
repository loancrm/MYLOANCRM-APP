import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import CustomInlineDropdown from "../ui/customInlineDropDown";

interface Props {
  title: string;

  showAdd?: boolean;
  onAddPress?: () => void;

  showFilter?: boolean;
  onFilterPress?: () => void;

  onSearch?: (val: string) => void;

  dropdown1?: {
    value: string;
    options: { label: string; value: string }[];
    onChange: (v: string) => void;
    selectKey?: string;
    placeholder?: string;
    count?: number;
    size?: number;
  };

  dropdown2?: {
    value: string;
    options: { label: string; value: string }[];
    onChange: (v: string) => void;
  };
}

export default function SectionHeader({
  title,
  showAdd = false,
  onAddPress,
  showFilter = true,
  onFilterPress,
  onSearch,
  dropdown1,
  dropdown2,
  end,
  count
}: any) {
  const [searchActive, setSearchActive] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // 🔥 TextInput ref
  const searchInputRef = useRef<any>(null);

  // 🔥 Auto-focus the search bar when activated
  useEffect(() => {
    if (searchActive && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current.focus();
      }, 50); // small delay to ensure component is mounted
    }
  }, [searchActive]);

  // -------------------------------------------------------------
  // 🔍 SEARCH BAR VIEW
  // -------------------------------------------------------------
  if (searchActive) {
    return (
      <View style={styles.container}>
        <TextInput
          ref={searchInputRef}
          autoFocus={true}
          value={searchTerm}
          onChangeText={(t) => {
            setSearchTerm(t);
            onSearch && onSearch(t);
          }}
          placeholder="Search..."
          style={styles.searchInput}
        />

        <TouchableOpacity
          onPress={() => {
            setSearchActive(false);
            setSearchTerm("");
            onSearch && onSearch("");
          }}
        >
          <Icon name="close" size={22} color="#000" />
        </TouchableOpacity>
      </View>
    );
  }

  // -------------------------------------------------------------
  // 🧩 DEFAULT HEADER VIEW
  // -------------------------------------------------------------
  return (
    <View style={
      {
         flexDirection: "row",
    alignItems: "center",
    justifyContent: end ? 'flex-end': "space-between",
    backgroundColor: "transparent",
    marginBottom: 6,
      }
    }>
      {title?.length > 0 && <Text style={styles.title}>{title}</Text>}
      {
        count > 0 && <Text style={styles.title}>Count : {count}</Text>
      }
      <View style={styles.right}>
        {dropdown1 && (
          <CustomInlineDropdown
            selectKey={dropdown1?.selectKey}
            options={dropdown1.options || []}
            value={dropdown1?.value}
            onSelect={dropdown1?.onChange}
            placeholder={dropdown1?.placeholder}
            style={{ flex: 1, backgroundColor: "#f6f6f6" }}
            count={dropdown1?.count || 0}
            size={dropdown1?.size}
          />
        )}

         {dropdown2 && (
          <CustomInlineDropdown
            selectKey={dropdown2?.selectKey}
            options={dropdown2.options || []}
            value={dropdown2?.value}
            onSelect={dropdown2?.onChange}
            placeholder={dropdown2?.placeholder}
            style={{ flex: 1, backgroundColor: "#f6f6f6" }}
            count={dropdown2?.count || 0}
            size={dropdown2?.size}
          />
        )}

        {showFilter && (
          <TouchableOpacity onPress={onFilterPress} style={styles.iconBtn}>
            <Icon name="filter" size={20} color="#000" />
          </TouchableOpacity>
        )}

        {
          onSearch &&
          <TouchableOpacity
          onPress={() => setSearchActive(true)}
          style={styles.iconBtn}
        >
          <Icon name="search" size={20} color="#000" />
        </TouchableOpacity>}

        {showAdd && (
          <TouchableOpacity onPress={onAddPress} style={styles.addBtn}>
            <Icon name="add-circle-outline" size={30} color="#171717" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

// -------------------------------------------------------------
// 🎨 STYLES
// -------------------------------------------------------------
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "transparent",
    marginBottom: 6,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
    marginRight: 12,
    textTransform: "capitalize",
  },

  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  iconBtn: {
    padding: 6,
  },

  addBtn: {
    padding: 6,
  },

  searchInput: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 14,
    marginRight: 10,
  },
});
  
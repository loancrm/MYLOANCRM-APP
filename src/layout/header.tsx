import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  Image,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import Icon from "react-native-vector-icons/Ionicons";
import { clearSearch, getSearchResults } from "../features/leads/slice";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import { logout } from "../store/authActions";
import { RootState } from "../store/store";
import CustomSubmitButton from "../ui/customSubmitButton";

export default function HeaderBar({
  handler,
  showScreens,
  onNotificationPress,
  onSearch,
}: any) {
  const dispatch = useAppDispatch();

  const [searchMode, setSearchMode] = useState(false);
  const [query, setQuery] = useState("");
  const [showPopover, setShowPopover] = useState(false);

  const { search, searchLoading } = useAppSelector(
    (state: RootState) => state.leads
  );

  console.log('currentsearch',search);
  

  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (searchMode && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [searchMode]);

  const closeSearch = () => {
    setSearchMode(false);
    setShowPopover(false);
    setQuery("");
    dispatch(clearSearch());
    Keyboard.dismiss();
  };

  const handleSearch = (value: any) => {
    setQuery(value);

    if (value.trim().length === 0) {
      setShowPopover(false);
      dispatch(clearSearch());
      return;
    }

    dispatch(getSearchResults({ "businessName-like": value }));
    setShowPopover(true);
  };

  const renderItem = ({ item }: any) => (
    <Pressable style={styles.resultItem}>
      <Text style={styles.businessName}>{item.businessName}</Text>
      <Text style={styles.subText}>{item.city}</Text>
    </Pressable>
  );

  return (
    <>
      <View style={styles.container}>
        {/* ---------- SEARCH MODE UI ----------- */}
        {searchMode ? (
          <View style={styles.searchContainer}>
            <TextInput
              ref={inputRef}
              value={query}
              onChangeText={(text) => handleSearch(text)}
              placeholder="Search..."
              placeholderTextColor="#666"
              style={styles.searchInput}
            />

            <TouchableOpacity onPress={closeSearch}>
              <Icon name="close" size={26} color="#000" />
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* ---------- DEFAULT HEADER UI ----------- */}
            {showScreens && (
              <TouchableOpacity 
                onPress={() => {
                  console.log('Menu button clicked, handler:', handler);
                  if (handler && typeof handler === 'function') {
                    handler();
                  } else {
                    console.warn('Handler is not a function or is undefined');
                  }
                }}
                activeOpacity={0.7}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                style={{ zIndex: 100 }}
              >
                <Feather name="align-left" size={28} color="#000" />
              </TouchableOpacity>
            )}

            <View style={styles.centerLogoWrapper} pointerEvents="none">
              <Image
                source={require("../../assets/logo1.png")}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            {showScreens && (
              <View style={styles.rightIcons}>
                <TouchableOpacity
                  style={{ marginRight: 18 }}
                  onPress={() => setSearchMode(true)}
                >
                  <Icon name="search-outline" size={26} color="#000" />
                </TouchableOpacity>

                <TouchableOpacity onPress={onNotificationPress}>
                  <View style={{ position: "relative" }}>
                    <Icon name="notifications-outline" size={26} color="#000" />
                    <View style={styles.dot} />
                  </View>
                </TouchableOpacity>
              </View>
            )}

            {!showScreens && (
              <View style={{ position: "absolute", top: 12, right: 6 }}>
                <CustomSubmitButton
                  title="Logout"
                  size="small"
                  onPress={() => dispatch(logout())}
                />
              </View>
            )}
          </>
        )}
      </View>

      {/* ---------------- SEARCH POPOVER ---------------- */}
      {searchMode && showPopover && (
        <View style={styles.popover}>
          {searchLoading ? (
            <Text style={styles.loadingText}>Searching...</Text>
          ) : search?.leadDetails?.length > 0 ? (
            <FlatList
              data={search.leadDetails}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderItem}
              nestedScrollEnabled
            />
          ) : (
            <Text style={styles.noResults}>No results found</Text>
          )}
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    // backgroundColor: "#fff",
    zIndex: 10,
    position: 'relative',
  },

  /* SEARCH MODE */
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    backgroundColor: "#f2f2f2",
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
    color: "#000",
  },

  /* POPOVER */
  popover: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    maxHeight: 250,
    backgroundColor: "#fff",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    zIndex: 999,
  },

  resultItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  businessName: { fontSize: 16, fontWeight: "600", color: "#333" },
  subText: { fontSize: 13, color: "#666" },

  loadingText: { textAlign: "center", padding: 10, color: "#666" },
  noResults: { textAlign: "center", padding: 10, color: "#999" },

  /* NORMAL MODE */
  centerLogoWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },

  logo: { width: 35, height: 35 },

  rightIcons: {
    flexDirection: "row",
    alignItems: "center",
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#A698F7",
    position: "absolute",
    top: -2,
    right: -2,
  },
});

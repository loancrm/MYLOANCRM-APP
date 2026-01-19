import { useNavigation, useNavigationState } from "@react-navigation/native";
import { useEffect } from "react";
import { BackHandler } from "react-native";

export function useSmartBack() {
  const navigation = useNavigation();
  const isFirst = useNavigationState(state => state.index === 0);

  useEffect(() => {
    const handler = BackHandler.addEventListener("hardwareBackPress", () => {
      if (!isFirst) {
        navigation.goBack();
        return true;
      }
      return false;
    });

    return () => handler.remove();
  }, [isFirst]);
}

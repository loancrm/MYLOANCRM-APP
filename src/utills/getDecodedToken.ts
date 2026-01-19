import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {jwtDecode} from "jwt-decode";
export function decodedCookie() {

    const [decoded, setDecoded] = useState<any>(null);

    useEffect(() => {

        const getToken = async () => {
            const tkn = await AsyncStorage.getItem('token')
            if (tkn) {
                   const decodedToken:any = jwtDecode(tkn);
                setDecoded(decodedToken)
            }
        }

        getToken()

    },[])


    return {user: decoded?.user}
}
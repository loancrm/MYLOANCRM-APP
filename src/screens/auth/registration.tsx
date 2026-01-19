import React from "react";
import Registration from "../../forms/registration";

const RegistrationScreen = React.memo(({ navigation }:any)=> {
    return (
        <Registration 
        navigation={navigation}
        />
    )
})

export default RegistrationScreen;
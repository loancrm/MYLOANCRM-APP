import LeadFilesForm from "@/src/forms/files/leadFiles";
import AuthenticatedLayout from "@/src/layout/authLayout";
import React from "react";


const LeadFilesFormScreen = React.memo(({route}:any) => {

    const {leadId} = route.params


    


    return (
        <AuthenticatedLayout>
            <LeadFilesForm
            leadId={leadId}
            />
        </AuthenticatedLayout>
    )

})

export default LeadFilesFormScreen
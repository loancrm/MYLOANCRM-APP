import LoanLeadFiles from "@/src/forms/files/loanLeadFiles";
import AuthenticatedLayout from "@/src/layout/authLayout";
import React from "react";


const LoanLeadFilesFormScreen = React.memo(({route}:any) => {

    const {leadId,loanType} = route.params


    


    return (
        <AuthenticatedLayout>
            <LoanLeadFiles
            leadId={leadId}
            loanType={loanType}
            />
        </AuthenticatedLayout>
    )

})

export default LoanLeadFilesFormScreen
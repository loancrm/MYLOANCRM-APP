import React from "react"
import AuthenticatedLayout from "../../../layout/authLayout"
import FilesTable from "../../../tables/files"

const ListFilesScreens = React.memo(({navigation}:any) => {
    return (
        <AuthenticatedLayout>
        <FilesTable 
        navigation={navigation}
        />
        </AuthenticatedLayout>
    )
})

export default ListFilesScreens
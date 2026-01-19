// hook.ts (usePropriterBankStatements)
import { clearFilesUpload, putfilesLeadsKyc } from "@/src/features/files/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { useFormik } from "formik";
import moment from "moment";
import { useCallback, useEffect, useMemo, useState } from "react";

export function usePropriterBankStatements(data: any, leadData: any, refresh: any) {
  const dispatch = useAppDispatch();
  const { kycLeadsUpdate, kycLeadsUpdateloading, kycLeadsUpdateError } = useAppSelector(
    (state: RootState) => state.files
  );
  const [dirty, setDirty] = useState(false);
  const loading = useMemo(() => kycLeadsUpdateloading, [kycLeadsUpdateloading]);

  useEffect(() => {
    if (kycLeadsUpdate?.result) {
      dispatch(showSnackbar({ message: "Bank Statements Saved Successfully", type: "success" }));
      dispatch(clearFilesUpload());
      refresh && refresh();
    }

    if (kycLeadsUpdateError) {
      dispatch(showSnackbar({ message: kycLeadsUpdateError, type: "error" }));
    }
  }, [kycLeadsUpdate, kycLeadsUpdateError, dispatch, refresh]);

  // build initial values using data (if provided)
  const buildInitial = useCallback((src: any) => {
    // defaults
    let currentAccountStatements:any = [
      {
        name: "",
        from: "",
        to: "",
        password: "",
        currentAccountStatements: [],
      },
    ];
    let odAccountStatements:any = [
      {
        name: "",
        from: "",
        to: "",
        odlimit: "",
        password: "",
        odAccountStatements: [],
        odSactionLetter: [],
      },
    ];

    let selectedFiles: any = {
      currentAccountStatements: [{ filesData: [], links: [], uploadedFiles: [] }],
      odAccountStatements: [{ filesData: [], links: [], uploadedFiles: [] }],
      odSactionLetter: [{ filesData: [], links: [], uploadedFiles: [] }],
    };

    if (src) {
      if (Array.isArray(src.currentAccountStatements) && src.currentAccountStatements.length > 0) {
        currentAccountStatements = [];
        selectedFiles.currentAccountStatements = [];
        src.currentAccountStatements.forEach((statement: any) => {
          // keep dates as strings or null; UI handles conversion
          const fileData = {
            filesData: [],
            links: [],
            uploadedFiles: statement.currentAccountStatements || [],
          };
          selectedFiles.currentAccountStatements.push(fileData);
          currentAccountStatements.push({
            name:  statement.name ?? "",
            from:   statement.from
    ? new Date(moment(statement.from, "MM/DD/YYYY").format("YYYY-MM-DD"))
    : null,
            to: statement.to  ? new Date(moment(statement.to, "MM/DD/YYYY").format("YYYY-MM-DD"))
    : null,
            password: statement.password ?? "",
            currentAccountStatements: statement.currentAccountStatements ?? [],
          });
        });
      }

      if (Array.isArray(src.odAccountStatements) && src.odAccountStatements.length > 0) {
        odAccountStatements = [];
        selectedFiles.odAccountStatements = [];
        selectedFiles.odSactionLetter = [];
        src.odAccountStatements.forEach((statement: any) => {
          const fileData = {
            filesData: [],
            links: [],
            uploadedFiles: statement.odAccountStatements || [],
          };
          const fileData1 = {
            filesData: [],
            links: [],
            uploadedFiles: statement.odSactionLetter || [],
          };
          selectedFiles.odAccountStatements.push(fileData);
          selectedFiles.odSactionLetter.push(fileData1);

          odAccountStatements.push({
            name: statement.name ?? "",
            from: statement.from ? new Date(moment(statement.from, "MM/DD/YYYY").format("YYYY-MM-DD"))
    : null,
            to: statement.to ? new Date(moment(statement.to, "MM/DD/YYYY").format("YYYY-MM-DD"))
    : null,
            odlimit: statement.odlimit ?? "",
            password: statement.password ?? "",
            odAccountStatements: statement.odAccountStatements ?? [],
            odSactionLetter: statement.odSactionLetter ?? [],
          });
        });
      }
    }

    return {
      currentAccountStatements,
      odAccountStatements,
      selectedFiles,
    };
  }, []);

  const deafultValues = useMemo(() => buildInitial(data), [buildInitial, data]);

  const formik: any = useFormik({
    initialValues: deafultValues,
    enableReinitialize: true, // so initial values update when `data` changes
    onSubmit: () => {
      saveBankStatements();
    },
  });

  const saveBankStatements = useCallback(() => {
    let currentAccountStatements = JSON.parse(JSON.stringify(formik?.values?.currentAccountStatements || []));
    let odAccountStatements = JSON.parse(JSON.stringify(formik?.values?.odAccountStatements || []));
    let selectedFiles = formik?.values?.selectedFiles || {};

    for (let index = 0; index < currentAccountStatements.length; index++) {
      // allow empty dates; moment handles invalid gracefully
      currentAccountStatements[index]["from"] = currentAccountStatements[index]["from"]
        ? moment(currentAccountStatements[index]["from"]).format("MM/DD/YYYY")
        : "";
      currentAccountStatements[index]["to"] = currentAccountStatements[index]["to"]
        ? moment(currentAccountStatements[index]["to"]).format("MM/DD/YYYY")
        : "";
      currentAccountStatements[index]["currentAccountStatements"] = [];

      const sel = selectedFiles["currentAccountStatements"]?.[index];
      if (sel) {
        if (Array.isArray(sel.links)) {
          sel.links.forEach((l: any) => currentAccountStatements[index]["currentAccountStatements"].push(l));
        }
        if (Array.isArray(sel.uploadedFiles)) {
          sel.uploadedFiles.forEach((u: any) => currentAccountStatements[index]["currentAccountStatements"].push(u));
        }
      }
    }

    for (let index = 0; index < odAccountStatements.length; index++) {
      odAccountStatements[index]["from"] = odAccountStatements[index]["from"]
        ? moment(odAccountStatements[index]["from"]).format("MM/DD/YYYY")
        : "";
      odAccountStatements[index]["to"] = odAccountStatements[index]["to"]
        ? moment(odAccountStatements[index]["to"]).format("MM/DD/YYYY")
        : "";
      odAccountStatements[index]["odAccountStatements"] = [];
      odAccountStatements[index]["odSactionLetter"] = [];

      const selOd = selectedFiles["odAccountStatements"]?.[index];
      if (selOd) {
        if (Array.isArray(selOd.links)) {
          selOd.links.forEach((l: any) => odAccountStatements[index]["odAccountStatements"].push(l));
        }
        if (Array.isArray(selOd.uploadedFiles)) {
          selOd.uploadedFiles.forEach((u: any) => odAccountStatements[index]["odAccountStatements"].push(u));
        }
      }

      const selSanc = selectedFiles["odSactionLetter"]?.[index];
      if (selSanc) {
        if (Array.isArray(selSanc.links)) {
          selSanc.links.forEach((l: any) => odAccountStatements[index]["odSactionLetter"].push(l));
        }
        if (Array.isArray(selSanc.uploadedFiles)) {
          selSanc.uploadedFiles.forEach((u: any) => odAccountStatements[index]["odSactionLetter"].push(u));
        }
      }
    }

    const formData = {
      currentAccountStatements,
      odAccountStatements,
    };

    // dispatch the same action you were using
    dispatch(putfilesLeadsKyc({ id: leadData?.id, data: formData }));
  }, [dispatch, formik, leadData?.id]);

  const addcurrentAccountStatementsRow = useCallback(() => {
    const dataRow = {
      name: "",
      from: "",
      to: "",
      password: "",
      currentAccountStatements: [],
    };
    const fileData = { filesData: [], links: [], uploadedFiles: [] };

    const currentAccountStatements = formik?.values?.currentAccountStatements ? [...formik.values.currentAccountStatements] : [];
    const selectedFiles = { ...(formik?.values?.selectedFiles || {}) };

    currentAccountStatements.push(dataRow);
    selectedFiles.currentAccountStatements = selectedFiles.currentAccountStatements ? [...selectedFiles.currentAccountStatements, fileData] : [fileData];

    formik.setFieldValue("currentAccountStatements", currentAccountStatements);
    formik.setFieldValue("selectedFiles", selectedFiles);
    setDirty(true);
  }, [formik]);

  const addodAccountStatementsRow = useCallback(() => {
    const dataRow = {
      name: "",
      from: "",
      to: "",
      odlimit: "",
      password: "",
      odAccountStatements: [],
      odSactionLetter: [],
    };
    const fileData = { filesData: [], links: [], uploadedFiles: [] };
    const fileData1 = { filesData: [], links: [], uploadedFiles: [] };

    const odAccountStatements = formik?.values?.odAccountStatements ? [...formik.values.odAccountStatements] : [];
    const selectedFiles = { ...(formik?.values?.selectedFiles || {}) };

    odAccountStatements.push(dataRow);
    selectedFiles.odAccountStatements = selectedFiles.odAccountStatements ? [...selectedFiles.odAccountStatements, fileData] : [fileData];
    selectedFiles.odSactionLetter = selectedFiles.odSactionLetter ? [...selectedFiles.odSactionLetter, fileData1] : [fileData1];

    formik.setFieldValue("odAccountStatements", odAccountStatements);
    formik.setFieldValue("selectedFiles", selectedFiles);
    setDirty(true);
  }, [formik]);

  const deletecurrentAccountStatementsRow = useCallback((index: number) => {
    const currentAccountStatements = formik?.values?.currentAccountStatements ? [...formik.values.currentAccountStatements] : [];
    const selectedFiles = { ...(formik?.values?.selectedFiles || {}) };

    if (index >= 0 && index < currentAccountStatements.length) {
      currentAccountStatements.splice(index, 1);
    }
    if (selectedFiles.currentAccountStatements && selectedFiles.currentAccountStatements[index]) {
      selectedFiles.currentAccountStatements.splice(index, 1);
    }

    formik.setFieldValue("currentAccountStatements", currentAccountStatements);
    formik.setFieldValue("selectedFiles", selectedFiles);
    setDirty(true);
  }, [formik]);

  const deleteodAccountStatementsRow = useCallback((index: number) => {
    const odAccountStatements = formik?.values?.odAccountStatements ? [...formik.values.odAccountStatements] : [];
    const selectedFiles = { ...(formik?.values?.selectedFiles || {}) };

    if (index >= 0 && index < odAccountStatements.length) {
      odAccountStatements.splice(index, 1);
    }
    if (selectedFiles.odAccountStatements && selectedFiles.odAccountStatements[index]) {
      selectedFiles.odAccountStatements.splice(index, 1);
    }
    if (selectedFiles.odSactionLetter && selectedFiles.odSactionLetter[index]) {
      selectedFiles.odSactionLetter.splice(index, 1);
    }

    formik.setFieldValue("odAccountStatements", odAccountStatements);
    formik.setFieldValue("selectedFiles", selectedFiles);
    setDirty(true);
  }, [formik]);

  return {
    formik,
    addcurrentAccountStatementsRow,
    addodAccountStatementsRow,
    deletecurrentAccountStatementsRow,
    deleteodAccountStatementsRow,
    dirty,
    setDirty,
    loading,
  };
}

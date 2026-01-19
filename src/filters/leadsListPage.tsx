import { useFormik } from "formik";
import React, { useEffect, useMemo } from "react";
import { fetchUsers } from "../features/users/sllice";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import useDecodedUser from "../hooks/useDecodedUser";
import FilterModal from "../modal/filterModal";
import { RootState } from "../store/store";
import CustomInlineDropdown from "../ui/customInlineDropDown";
import CustomInlineDropdownForString from "../ui/customInlineDropDownForString";
import CustomInputField from "../ui/customTextField";
import CustomDatePicker from "../ui/reUsbaleDatePicker";

interface Props {
  open: any;
  handler: any;
  applyFilters: (filters: any) => void;
}

// --- Static option lists ---
const LEAD_INTERNAL_STATUS = [
  { id: "1,2,16", name: "All Leads" },
  { id: "1", name: "New Leads" },
  { id: "2", name: "Archived Leads" },
  { id: "16", name: "Follow ups" },
];

const PROPERTY_TYPE = ["own", "rented"];

const BUSINESS_ENTITY = ["proprietorship", "partnership", "llp", "privatelimited"];

const BUSINESS_TURNOVER = [
  "upto 1 crore",
  "1 to 3 crore",
  "3 - 5 Crores",
  "5 - 10 Crores",
  "Above 10 Crores",
];

const BUSINESS_NATURE = [
  "trading - wholesaler",
  "trading - reatail",
  "service provider",
  "constructions",
];

const LEAD_REMARKS = [
  { id: 1, name: "will share documents" },
  { id: 2, name: "office visit requested" },
  { id: 3, name: "discuss with partners" },
  { id: 4, name: "not responding" },
  { id: 5, name: "out of station" },
  { id: 6, name: "approx roi details" },
  { id: 7, name: "project confirmation" },
  { id: 8, name: "trying other banks" },
  { id: 9, name: "multiple bank confirmation" }, // fixed typo
];

const LeadsListPageFilters: React.FC<Props> = React.memo(
  ({ open, handler, applyFilters }) => {
    const dispatch = useAppDispatch();
    const { users } = useAppSelector((state: RootState) => state.users);

    useEffect(() => {
      dispatch(fetchUsers(0));
    }, [dispatch]);

    const { user, loading } = useDecodedUser();

    const userRole = useMemo(
      () => (user?.userType ? user.userType.toString() : ""),
      [user, loading]
    );

    const isAdmin = userRole === "1";

    const formik = useFormik({
      initialValues: {
        search: "",
        sourcedBy: "",
        leadInternalStatus: "",
        leadId: "",
        phone: "",
        city: "",
        propertyType: "",
        fromDate: null,
        toDate: null,
        businessEntity: "",
        contactPerson: "",
        secondaryPhone: "",
        businessTurnover: "",
        natureOfBusiness: "",
        leadRemarks: "",
        createdOn: null,
        createdBy: "",
        updatedRangeFrom: null,
        updatedRangeTo: null,
      },
      onSubmit: (values: any) => {
        const reqFilters: any = {};

        const addFilter = (key: string, value: any) => {
          if (value !== undefined && value !== null && value !== "") {
            reqFilters[key] = value;
          }
        };

        if (values.search?.length > 0) {
          addFilter("businessName-like", values.search);
        }

        addFilter("sourcedBy-eq", values.sourcedBy);

        // leadInternalStatus special handling
        if (values.leadInternalStatus === "1,2,16") {
          addFilter("leadInternalStatus-or", values.leadInternalStatus);
        } else if (values.leadInternalStatus?.length > 0) {
          addFilter("leadInternalStatus-eq", values.leadInternalStatus);
        }

        addFilter("id-like", values.leadId);
        addFilter("primaryPhone-like", values.phone);
        addFilter("city-like", values.city);
        addFilter("hadOwnHouse-like", values.propertyType);

        if (values.fromDate) addFilter("createdOn-gte", values.fromDate);
        if (values.toDate) addFilter("createdOn-lte", values.toDate);

        addFilter("businessEntity-like", values.businessEntity);
        addFilter("contactPerson-like", values.contactPerson);
        addFilter("secondaryPhone-like", values.secondaryPhone);
        addFilter("businessTurnover-like", values.businessTurnover);
        addFilter("natureOfBusiness-like", values.natureOfBusiness);

        addFilter("leadRemarks-eq", values.leadRemarks);
        addFilter("createdOn-like", values.createdOn);
        addFilter("createdBy-like", values.createdBy);
        addFilter("lastUpdatedOn-gte", values.updatedRangeFrom);
        addFilter("lastUpdatedOn-lte", values.updatedRangeTo);

        applyFilters(reqFilters);
        handler();
      },
    });

    const resetFilters = () => {
      applyFilters({});
      formik.resetForm();
      handler();
    };

    return (
      <FilterModal
        visible={open}
        onClose={handler}
        handleApplyFilters={formik.handleSubmit}
        handleResetFilters={resetFilters}
      >
        <CustomInputField
          label="Search"
          value={formik.values.search}
          placeholder="Search here"
          onChangeText={(value: any) => formik.setFieldValue("search", value)}
        />

        {isAdmin && (
          <CustomInlineDropdown
            selectKey="id"
            options={users || []}
            value={formik.values.sourcedBy}
            onSelect={(value: any) => formik.setFieldValue("sourcedBy", value)}
            placeholder="Select Sourced"
            style={{ marginBottom: 12 }}
          />
        )}

        <CustomInlineDropdown
          selectKey="id"
          options={LEAD_INTERNAL_STATUS}
          value={formik.values.leadInternalStatus}
          onSelect={(value: any) =>
            formik.setFieldValue("leadInternalStatus", value)
          }
          placeholder="Select Lead internal status"
          style={{ marginBottom: 12 }}
        />

        <CustomInputField
          label="Lead Id"
          value={formik.values.leadId}
          placeholder="Lead Id"
          onChangeText={(value: any) => formik.setFieldValue("leadId", value)}
        />

        <CustomInputField
          label="Phone Number"
          keyboardType="phone-pad"
          value={formik.values.phone}
          placeholder="Enter Phone Number"
          onChangeText={(value: any) => {
            if (!value || value.length <= 10) {
              formik.setFieldValue("phone", value);
            }
          }}
        />

        <CustomInputField
          label="City"
          value={formik.values.city}
          placeholder="Enter City Name"
          onChangeText={(value: any) => formik.setFieldValue("city", value)}
        />

        <CustomInlineDropdownForString
          options={PROPERTY_TYPE}
          value={formik.values.propertyType}
          onSelect={(value: any) =>
            formik.setFieldValue("propertyType", value)
          }
          placeholder="Select Property Type"
          style={{ marginBottom: 12 }}
        />

        <CustomDatePicker
          label="From Date"
          initialDate={formik.values.fromDate}
          placeholder="Select from date..."
          onDateChange={(value: any) => formik.setFieldValue("fromDate", value)}
        />

        <CustomDatePicker
          label="To Date"
          initialDate={formik.values.toDate}
          placeholder="Select to date..."
          onDateChange={(value: any) => formik.setFieldValue("toDate", value)}
        />

        <CustomInlineDropdownForString
          options={BUSINESS_ENTITY}
          value={formik.values.businessEntity}
          onSelect={(value: any) =>
            formik.setFieldValue("businessEntity", value)
          }
          placeholder="Select Business Entity"
          style={{ marginBottom: 12 }}
        />

        <CustomInputField
          label="Contact Person"
          value={formik.values.contactPerson}
          placeholder="Enter Contact Person Name"
          onChangeText={(value: any) =>
            formik.setFieldValue("contactPerson", value)
          }
        />

        <CustomInputField
          label="Secondary Phone"
          keyboardType="phone-pad"
          value={formik.values.secondaryPhone}
          placeholder="Enter Secondary Number"
          onChangeText={(value: any) => {
            if (!value || value.length <= 10) {
              formik.setFieldValue("secondaryPhone", value);
            }
          }}
        />

        <CustomInlineDropdownForString
          options={BUSINESS_TURNOVER}
          value={formik.values.businessTurnover}
          onSelect={(value: any) =>
            formik.setFieldValue("businessTurnover", value)
          }
          placeholder="Select Business Turnover"
          style={{ marginBottom: 12 }}
        />

        <CustomInlineDropdownForString
          options={BUSINESS_NATURE}
          value={formik.values.natureOfBusiness}
          onSelect={(value: any) =>
            formik.setFieldValue("natureOfBusiness", value)
          }
          placeholder="Select Nature Of Business"
          style={{ marginBottom: 12 }}
        />

        <CustomInlineDropdown
          selectKey="id"
          options={LEAD_REMARKS}
          value={formik.values.leadRemarks}
          onSelect={(value: any) =>
            formik.setFieldValue("leadRemarks", value)
          }
          placeholder="Select Lead remarks"
          style={{ marginBottom: 12 }}
        />

        <CustomDatePicker
          label="Created On"
          initialDate={formik.values.createdOn}
          placeholder="Select created on"
          onDateChange={(value: any) =>
            formik.setFieldValue("createdOn", value)
          }
        />

        {isAdmin && (
          <CustomInputField
            label="Created By"
            value={formik.values.createdBy}
            placeholder="Enter Created By"
            onChangeText={(value: any) =>
              formik.setFieldValue("createdBy", value)
            }
          />
        )}

        <CustomDatePicker
          label="Updated Range From"
          initialDate={formik.values.updatedRangeFrom}
          placeholder="Select updated range from"
          onDateChange={(value: any) =>
            formik.setFieldValue("updatedRangeFrom", value)
          }
        />

        <CustomDatePicker
          label="Updated Range To"
          initialDate={formik.values.updatedRangeTo}
          placeholder="Select updated range to"
          onDateChange={(value: any) =>
            formik.setFieldValue("updatedRangeTo", value)
          }
        />
      </FilterModal>
    );
  }
);

export default LeadsListPageFilters;

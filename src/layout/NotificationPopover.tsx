import { LinearGradient } from "expo-linear-gradient";
import moment from "moment";
import React, { useEffect } from "react";
import {
    Dimensions,
    FlatList,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { fetchNotifications } from "../features/notifications/slice";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import { RootState } from "../store/store";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function NotificationPopover({ onClose }: any) {
  const dispatch = useAppDispatch();



// const notifications = [
//     {
//         "id": 6413,
//         "accountId": 1234567,
//         "userId": 1,
//         "userName": "Fintalk",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "message": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "entityType": "LEAD",
//         "entityId": 2489735610,
//         "entityName": " HYDERABAD ELECTRIC SYNDICATE",
//         "activityLogId": 6413,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "newValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files to Credit Evaluation"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-05T09:58:27.000Z"
//     },
//     {
//         "id": 6410,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Files",
//         "message": "Changed Business Loan lead status from New to Files",
//         "entityType": "LEAD",
//         "entityId": 2489735610,
//         "entityName": " HYDERABAD ELECTRIC SYNDICATE",
//         "activityLogId": 6410,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Files"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-05T09:53:04.000Z"
//     },
//     {
//         "id": 6397,
//         "accountId": 1234567,
//         "userId": 2,
//         "userName": "B.SRIKANTH",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Files",
//         "message": "Changed Business Loan lead status from New to Files",
//         "entityType": "LEAD",
//         "entityId": 2531098746,
//         "entityName": "SAIKARAN PRODUCTIONS",
//         "activityLogId": 6397,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Files"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-05T09:10:07.000Z"
//     },
//     {
//         "id": 6389,
//         "accountId": 1234567,
//         "userId": 1,
//         "userName": "Fintalk",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "message": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 1673089425,
//         "entityName": "SREE SVRR PROJECTS",
//         "activityLogId": 6389,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Ready For Login to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-05T08:54:18.000Z"
//     },
//     {
//         "id": 6376,
//         "accountId": 1234567,
//         "userId": 1,
//         "userName": "Fintalk",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "message": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "entityType": "LEAD",
//         "entityId": 1673089425,
//         "entityName": "SREE SVRR PROJECTS",
//         "activityLogId": 6376,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "newValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Credit Evaluation to Ready For Login"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-05T08:52:27.000Z"
//     },
//     {
//         "id": 6373,
//         "accountId": 1234567,
//         "userId": 1,
//         "userName": "Fintalk",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "message": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "entityType": "LEAD",
//         "entityId": 1673089425,
//         "entityName": "SREE SVRR PROJECTS",
//         "activityLogId": 6373,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "newValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files to Credit Evaluation"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-05T08:47:20.000Z"
//     },
//     {
//         "id": 6344,
//         "accountId": 1234567,
//         "userId": 2,
//         "userName": "B.SRIKANTH",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Credit Evaluation to Files",
//         "message": "Changed Business Loan lead status from Credit Evaluation to Files",
//         "entityType": "LEAD",
//         "entityId": 1673089425,
//         "entityName": "SREE SVRR PROJECTS",
//         "activityLogId": 6344,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "newValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Credit Evaluation to Files"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-05T07:17:09.000Z"
//     },
//     {
//         "id": 6326,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files In Process to Files In Process",
//         "message": "Changed Business Loan lead status from Files In Process to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 1674832950,
//         "entityName": "SRI SAINATH MOBILES",
//         "activityLogId": 6326,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files In Process to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-05T06:59:26.000Z"
//     },
//     {
//         "id": 6324,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "message": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 1674832950,
//         "entityName": "SRI SAINATH MOBILES",
//         "activityLogId": 6324,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Ready For Login to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-05T06:59:13.000Z"
//     },
//     {
//         "id": 6322,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "message": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "entityType": "LEAD",
//         "entityId": 1674832950,
//         "entityName": "SRI SAINATH MOBILES",
//         "activityLogId": 6322,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "newValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Credit Evaluation to Ready For Login"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-05T06:59:05.000Z"
//     },
//     {
//         "id": 6318,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Files",
//         "message": "Changed Business Loan lead status from New to Files",
//         "entityType": "LEAD",
//         "entityId": 2340975816,
//         "entityName": "Sai Industries",
//         "activityLogId": 6318,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Files"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-05T06:33:30.000Z"
//     },
//     {
//         "id": 6246,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "message": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 3076482519,
//         "entityName": "AL-NOOR INDUSTRIES",
//         "activityLogId": 6246,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Ready For Login to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T12:46:29.000Z"
//     },
//     {
//         "id": 6244,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "message": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "entityType": "LEAD",
//         "entityId": 3076482519,
//         "entityName": "AL-NOOR INDUSTRIES",
//         "activityLogId": 6244,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "newValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Credit Evaluation to Ready For Login"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T12:46:24.000Z"
//     },
//     {
//         "id": 6242,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "message": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "entityType": "LEAD",
//         "entityId": 3076482519,
//         "entityName": "AL-NOOR INDUSTRIES",
//         "activityLogId": 6242,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "newValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files to Credit Evaluation"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T12:46:23.000Z"
//     },
//     {
//         "id": 6226,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Files",
//         "message": "Changed Business Loan lead status from New to Files",
//         "entityType": "LEAD",
//         "entityId": 5146378209,
//         "entityName": "R K Enterpises",
//         "activityLogId": 6226,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Files"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T11:36:30.000Z"
//     },
//     {
//         "id": 6217,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files In Process to Files In Process",
//         "message": "Changed Business Loan lead status from Files In Process to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 7125648390,
//         "entityName": "Sai kushmitha enterprices",
//         "activityLogId": 6217,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files In Process to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T11:19:42.000Z"
//     },
//     {
//         "id": 6213,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "message": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 7125648390,
//         "entityName": "Sai kushmitha enterprices",
//         "activityLogId": 6213,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Ready For Login to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T11:19:16.000Z"
//     },
//     {
//         "id": 6211,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "message": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "entityType": "LEAD",
//         "entityId": 7125648390,
//         "entityName": "Sai kushmitha enterprices",
//         "activityLogId": 6211,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "newValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Credit Evaluation to Ready For Login"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T11:19:10.000Z"
//     },
//     {
//         "id": 6196,
//         "accountId": 1234567,
//         "userId": 2,
//         "userName": "B.SRIKANTH",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "message": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 4735810692,
//         "entityName": "ss and sons",
//         "activityLogId": 6196,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Ready For Login to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T09:24:16.000Z"
//     },
//     {
//         "id": 6194,
//         "accountId": 1234567,
//         "userId": 2,
//         "userName": "B.SRIKANTH",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "message": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "entityType": "LEAD",
//         "entityId": 4735810692,
//         "entityName": "ss and sons",
//         "activityLogId": 6194,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "newValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Credit Evaluation to Ready For Login"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T09:24:08.000Z"
//     },
//     {
//         "id": 6193,
//         "accountId": 1234567,
//         "userId": 2,
//         "userName": "B.SRIKANTH",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "message": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "entityType": "LEAD",
//         "entityId": 4735810692,
//         "entityName": "ss and sons",
//         "activityLogId": 6193,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "newValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files to Credit Evaluation"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T09:24:05.000Z"
//     },
//     {
//         "id": 6191,
//         "accountId": 1234567,
//         "userId": 1,
//         "userName": "Fintalk",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "message": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "entityType": "LEAD",
//         "entityId": 7125648390,
//         "entityName": "Sai kushmitha enterprices",
//         "activityLogId": 6191,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "newValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files to Credit Evaluation"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T09:19:49.000Z"
//     },
//     {
//         "id": 6167,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Files",
//         "message": "Changed Business Loan lead status from New to Files",
//         "entityType": "LEAD",
//         "entityId": 7125648390,
//         "entityName": "Sai kushmitha enterprices",
//         "activityLogId": 6167,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Files"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T08:47:41.000Z"
//     },
//     {
//         "id": 6153,
//         "accountId": 1234567,
//         "userId": 246,
//         "userName": "S. Poojitha",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Archived",
//         "message": "Changed Business Loan lead status from New to Archived",
//         "entityType": "LEAD",
//         "entityId": 8192647305,
//         "entityName": "Lal and lal enterprises",
//         "activityLogId": 6153,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 2,
//                 "leadInternalStatusName": "Archived"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Archived"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T07:54:19.000Z"
//     },
//     {
//         "id": 6139,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files In Process to Files In Process",
//         "message": "Changed Business Loan lead status from Files In Process to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 3915278064,
//         "entityName": "LAVANYA ENTERPRISES",
//         "activityLogId": 6139,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files In Process to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T07:29:00.000Z"
//     },
//     {
//         "id": 6128,
//         "accountId": 1234567,
//         "userId": 1,
//         "userName": "Fintalk",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "message": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "entityType": "LEAD",
//         "entityId": 1673089425,
//         "entityName": "SREE SVRR PROJECTS",
//         "activityLogId": 6128,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "newValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files to Credit Evaluation"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T07:18:02.000Z"
//     },
//     {
//         "id": 6048,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "message": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 8264513709,
//         "entityName": "Universal Readymade Leather& Luggage",
//         "activityLogId": 6048,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Ready For Login to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T05:50:25.000Z"
//     },
//     {
//         "id": 6046,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "message": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "entityType": "LEAD",
//         "entityId": 8264513709,
//         "entityName": "Universal Readymade Leather& Luggage",
//         "activityLogId": 6046,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "newValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Credit Evaluation to Ready For Login"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T05:50:19.000Z"
//     },
//     {
//         "id": 6045,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "message": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "entityType": "LEAD",
//         "entityId": 8264513709,
//         "entityName": "Universal Readymade Leather& Luggage",
//         "activityLogId": 6045,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "newValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files to Credit Evaluation"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-04T05:50:18.000Z"
//     },
//     {
//         "id": 5944,
//         "accountId": 1234567,
//         "userId": 2,
//         "userName": "B.SRIKANTH",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Files",
//         "message": "Changed Business Loan lead status from New to Files",
//         "entityType": "LEAD",
//         "entityId": 1673089425,
//         "entityName": "SREE SVRR PROJECTS",
//         "activityLogId": 5944,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Files"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-03T12:26:09.000Z"
//     },
//     {
//         "id": 5908,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "message": "Changed Business Loan lead status from Ready For Login to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 3915278064,
//         "entityName": "LAVANYA ENTERPRISES",
//         "activityLogId": 5908,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Ready For Login to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-03T11:16:05.000Z"
//     },
//     {
//         "id": 5906,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "message": "Changed Business Loan lead status from Credit Evaluation to Ready For Login",
//         "entityType": "LEAD",
//         "entityId": 3915278064,
//         "entityName": "LAVANYA ENTERPRISES",
//         "activityLogId": 5906,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "newValues": {
//                 "leadInternalStatus": 11,
//                 "leadInternalStatusName": "Ready For Login"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Credit Evaluation to Ready For Login"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-03T11:15:53.000Z"
//     },
//     {
//         "id": 5905,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "message": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "entityType": "LEAD",
//         "entityId": 3915278064,
//         "entityName": "LAVANYA ENTERPRISES",
//         "activityLogId": 5905,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "newValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files to Credit Evaluation"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-03T11:15:52.000Z"
//     },
//     {
//         "id": 5903,
//         "accountId": 1234567,
//         "userId": 2,
//         "userName": "B.SRIKANTH",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Files",
//         "message": "Changed Business Loan lead status from New to Files",
//         "entityType": "LEAD",
//         "entityId": 4735810692,
//         "entityName": "ss and sons",
//         "activityLogId": 5903,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Files"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-03T11:13:35.000Z"
//     },
//     {
//         "id": 5767,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Files",
//         "message": "Changed Business Loan lead status from New to Files",
//         "entityType": "LEAD",
//         "entityId": 2547361809,
//         "entityName": "sri Venkateshwara  Enterprises",
//         "activityLogId": 5767,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Files"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-03T07:01:35.000Z"
//     },
//     {
//         "id": 5749,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Files",
//         "message": "Changed Business Loan lead status from New to Files",
//         "entityType": "LEAD",
//         "entityId": 3915278064,
//         "entityName": "LAVANYA ENTERPRISES",
//         "activityLogId": 5749,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Files"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-03T05:18:09.000Z"
//     },
//     {
//         "id": 5430,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "message": "Changed Business Loan lead status from Files to Credit Evaluation",
//         "entityType": "LEAD",
//         "entityId": 1674832950,
//         "entityName": "SRI SAINATH MOBILES",
//         "activityLogId": 5430,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "newValues": {
//                 "leadInternalStatus": 5,
//                 "leadInternalStatusName": "Credit Evaluation"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files to Credit Evaluation"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-02T07:29:54.000Z"
//     },
//     {
//         "id": 5408,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files In Process to Files In Process",
//         "message": "Changed Business Loan lead status from Files In Process to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 8023457196,
//         "entityName": "Sri Durga Freight Lines",
//         "activityLogId": 5408,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files In Process to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-02T07:26:54.000Z"
//     },
//     {
//         "id": 5393,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Files",
//         "message": "Changed Business Loan lead status from New to Files",
//         "entityType": "LEAD",
//         "entityId": 1674832950,
//         "entityName": "SRI SAINATH MOBILES",
//         "activityLogId": 5393,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Files"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-02T07:18:20.000Z"
//     },
//     {
//         "id": 5363,
//         "accountId": 1234567,
//         "userId": 254,
//         "userName": "G.Sony",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Files",
//         "message": "Changed Business Loan lead status from New to Files",
//         "entityType": "LEAD",
//         "entityId": 8264513709,
//         "entityName": "Universal Readymade Leather& Luggage",
//         "activityLogId": 5363,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 3,
//                 "leadInternalStatusName": "Files"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Files"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-02T05:52:46.000Z"
//     },
//     {
//         "id": 4928,
//         "accountId": 1234567,
//         "userId": 2,
//         "userName": "B.SRIKANTH",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files In Process to Files In Process",
//         "message": "Changed Business Loan lead status from Files In Process to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 8023457196,
//         "entityName": "Sri Durga Freight Lines",
//         "activityLogId": 4928,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files In Process to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-01T12:36:46.000Z"
//     },
//     {
//         "id": 4926,
//         "accountId": 1234567,
//         "userId": 2,
//         "userName": "B.SRIKANTH",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from Files In Process to Files In Process",
//         "message": "Changed Business Loan lead status from Files In Process to Files In Process",
//         "entityType": "LEAD",
//         "entityId": 6209784351,
//         "entityName": "ANK Handlooms",
//         "activityLogId": 4926,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "newValues": {
//                 "leadInternalStatus": 12,
//                 "leadInternalStatusName": "Files In Process"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from Files In Process to Files In Process"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-01T12:36:06.000Z"
//     },
//     {
//         "id": 4868,
//         "accountId": 1234567,
//         "userId": 136,
//         "userName": "M.Nadiya",
//         "type": "status_change",
//         "title": "Changed Business Loan lead status from New to Follow Ups",
//         "message": "Changed Business Loan lead status from New to Follow Ups",
//         "entityType": "LEAD",
//         "entityId": 6314298570,
//         "entityName": "Jhansi Xerox Shop",
//         "activityLogId": 4868,
//         "metadata": {
//             "oldValues": {
//                 "leadInternalStatus": 1,
//                 "leadInternalStatusName": "New"
//             },
//             "newValues": {
//                 "leadInternalStatus": 16,
//                 "leadInternalStatusName": "Follow Ups"
//             },
//             "module": "leads",
//             "action": "STATUS_CHANGE",
//             "status": "SUCCESS",
//             "description": "Changed Business Loan lead status from New to Follow Ups"
//         },
//         "isRead": false,
//         "readAt": null,
//         "createdAt": "2025-12-01T11:58:47.000Z"
//     }
// ]

const {notifications} = useAppSelector((state:RootState) => state.notifications)


useEffect(() => {
    dispatch(fetchNotifications())
},[dispatch])

  console.log("notifications => ", notifications);
  console.log("notifications length => ", notifications.length);


const renderItem = ({ item }: { item: any }) => {
  const isRead = item?.isRead ?? false;
  const title = item?.title ?? "No Title";
  const actionType = item?.metadata?.action ?? "UPDATE";
  const entityName = item?.entityName?.trim?.() || "N/A";
  const createdAt = item?.createdAt ? moment(item.createdAt).fromNow() : "";
  const userName = item?.userName ?? "Unknown";

  return (
    <Pressable style={styles.card}>
      <LinearGradient
        colors={isRead ? ["#ffffff", "#fafafa"] : ["#f0f4ff", "#e8f0ff"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.cardGradient}
      >
        {/* Unread indicator */}
        {!isRead && <View style={styles.unreadDot} />}

        <View style={styles.leftIconContainer}>
          <LinearGradient
            colors={["#667eea", "#764ba2"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.leftIcon}
          >
            <Icon name="notifications" size={18} color="#fff" />
          </LinearGradient>
        </View>

        <View style={styles.cardContent}>
          {/* title */}
          <Text style={styles.titleText} numberOfLines={2}>
            {title}
          </Text>

          {/* action / type chip */}
          <View style={styles.statusRow}>
            {!isRead && (
              <View style={styles.statusChipNew}>
                <Text style={styles.statusChipText}>NEW</Text>
              </View>
            )}

            <View style={styles.statusChipType}>
              <Text style={styles.statusChipTypeText}>{actionType}</Text>
            </View>
          </View>

          {/* lead name */}
          <View style={styles.leadContainer}>
            <Icon name="business-outline" size={14} color="#667eea" />
            <Text style={styles.leadName} numberOfLines={1}>
              {entityName}
            </Text>
          </View>

          {/* footer */}
          <View style={styles.footerRow}>
            <View style={styles.metaContainer}>
              <Icon name="time-outline" size={12} color="#999" />
              <Text style={styles.metaText}>
                {createdAt} • {userName}
              </Text>
            </View>

            {isRead ? (
              <Icon name="checkmark-done" size={16} color="#4caf50" />
            ) : (
              <View style={styles.unreadBadge} />
            )}
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
};


  return (
    <Pressable style={styles.overlay} onPress={onClose}>
      <View 
        style={styles.popup}
        onStartShouldSetResponder={() => true}
      >
        {/* Header with Gradient */}
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerGradient}
        >
          <View style={styles.headerRow}>
            <View style={styles.headerTitleContainer}>
              <Icon name="notifications" size={24} color="#fff" />
              <Text style={styles.headerText}>Notifications</Text>
              {notifications.filter((n: any) => !n.isRead).length > 0 && (
                <View style={styles.headerBadge}>
                  <Text style={styles.headerBadgeText}>
                    {notifications.filter((n: any) => !n.isRead).length}
                  </Text>
                </View>
              )}
            </View>

            <TouchableOpacity 
              onPress={onClose}
              style={styles.closeButton}
              activeOpacity={0.7}
            >
              <View style={styles.closeButtonInner}>
                <Icon name="close" size={20} color="#667eea" />
              </View>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* FlatList */}
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          style={styles.list}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name="notifications-off-outline" size={64} color="#ddd" />
              <Text style={styles.emptyText}>No notifications</Text>
              <Text style={styles.emptySubText}>You're all caught up!</Text>
            </View>
          }
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "flex-start",
    alignItems: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
    zIndex: 9999,
    elevation: 9999,
  },

  popup: {
    width: "92%",
    height: SCREEN_HEIGHT * 0.75,
    maxHeight: 600,
    backgroundColor: "#FFFFFF",
    marginTop: 75,
    marginRight: 12,
    borderRadius: 24,
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
      },
      android: {
        elevation: 16,
      },
    }),
    zIndex: 10000,
    flexDirection: "column",
  },

  list: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },

  listContent: {
    paddingTop: 16,
    paddingBottom: 40,
    paddingHorizontal: 12,
    flexGrow: 1,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },

  emptyText: {
    fontSize: 18,
    color: "#999",
    fontWeight: "600",
    marginTop: 16,
  },

  emptySubText: {
    fontSize: 14,
    color: "#bbb",
    fontWeight: "400",
    marginTop: 8,
  },

  headerGradient: {
    paddingTop: 20,
    paddingBottom: 16,
    paddingHorizontal: 20,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  headerText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },

  headerBadge: {
    backgroundColor: "#ff4757",
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    paddingHorizontal: 8,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 4,
  },

  headerBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },

  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  closeButtonInner: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },

  card: {
    marginBottom: 12,
    marginHorizontal: 4,
    borderRadius: 16,
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },

  cardGradient: {
    flexDirection: "row",
    padding: 14,
    borderRadius: 16,
    position: "relative",
  },

  unreadDot: {
    position: "absolute",
    left: 6,
    top: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ff4757",
    zIndex: 1,
  },

  leftIconContainer: {
    marginRight: 12,
  },

  leftIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#667eea",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },

  cardContent: {
    flex: 1,
  },

  titleText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a1a1a",
    lineHeight: 20,
    marginBottom: 8,
  },

  statusRow: {
    flexDirection: "row",
    marginBottom: 8,
    gap: 8,
  },

  statusChipNew: {
    backgroundColor: "#ff4757",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },

  statusChipText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  statusChipType: {
    backgroundColor: "#fff3cd",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ffc107",
  },

  statusChipTypeText: {
    color: "#856404",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.3,
  },

  leadContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 6,
  },

  leadName: {
    fontSize: 13,
    fontWeight: "600",
    color: "#667eea",
    flex: 1,
  },

  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },

  metaContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flex: 1,
  },

  metaText: {
    color: "#666",
    fontSize: 11,
    fontWeight: "500",
  },

  unreadBadge: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#667eea",
  },
});

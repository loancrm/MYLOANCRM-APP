import React from "react";
import { usePostSubscriptionForm } from "../hooks/usePostSubscription";
import {Button, ScrollView,Text, StyleSheet, Switch, TextInput, View} from 'react-native'

const PostSubscription = React.memo(({navigation,plan}:any) => {

    const {formik} = usePostSubscriptionForm(plan)

    return (
  <ScrollView contentContainerStyle={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Account ID"
                value={formik.values.accountId}
                onChangeText={formik.handleChange("accountId")}
                onBlur={formik.handleBlur("accountId")}
            />
            {formik.touched.accountId && formik.errors.accountId && <Text style={styles.error}>{formik.errors.accountId}</Text>}

            <TextInput style={styles.input}
                placeholder="Name"
                value={formik.values.name}
                onChangeText={formik.handleChange("name")}
                onBlur={formik.handleBlur("name")}
            />
            {formik.touched.plan_name && formik.errors.plan_name && <Text style={styles.error}>{formik.errors.plan_name}</Text>}
            <TextInput
                style={styles.input}
                placeholder="Plan Type"
                value={formik.values.plan_type}
                onChangeText={formik.handleChange("plan_type")}
                onBlur={formik.handleBlur("plan_type")}
            />
            {formik.touched.plan_type && formik.errors.plan_type && <Text style={styles.error}>{formik.errors.plan_type}</Text>}

            {/* Price */}
            <TextInput
                style={styles.input}
                placeholder="Price"
                keyboardType="numeric"
                value={formik.values.price}
                onChangeText={formik.handleChange("price")}
                onBlur={formik.handleBlur("price")}
            />
            {formik.touched.price && formik.errors.price && <Text style={styles.error}>{formik.errors.price}</Text>}

            {/* Duration Days */}
            <TextInput
                style={styles.input}
                placeholder="Duration (Days)"
                keyboardType="numeric"
                value={formik.values.durationDays}
                onChangeText={formik.handleChange("durationDays")}
                onBlur={formik.handleBlur("durationDays")}
            />
            {formik.touched.durationDays && formik.errors.durationDays && <Text style={styles.error}>{formik.errors.durationDays}</Text>}
            <View style={styles.switchContainer}>
                <Text>Auto Renew</Text>
                {/* <Switch
                    value={formik.values.auto_renew}
                    onValueChange={(value) => formik.setFieldValue("auto_renew", value)}
                /> */}
            </View>

            <Button title="Submit" onPress={formik.handleSubmit as any} />
        </ScrollView>
    )
})

const styles = StyleSheet.create({
    container: { padding: 20, backgroundColor: "#fff" },
    input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 10 },
    error: { color: "red", marginBottom: 10 },
    switchContainer: { flexDirection: "row", alignItems: "center", marginBottom: 20, justifyContent: "space-between" },
});

export default PostSubscription
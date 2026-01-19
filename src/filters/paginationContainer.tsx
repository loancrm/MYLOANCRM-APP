import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  handlePrevPage: () => void;
  handleNextPage: () => void;
  page: number;
  count: number;       // items per page
  totalCount: number;  // total items
};

const PaginationContainer: React.FC<Props> = ({
  handlePrevPage,
  handleNextPage,
  page,
  count,
  totalCount,
}) => {
  const totalPages = Math.max(Math.ceil((totalCount || 0) / (count || 1)), 1);
  const isFirstPage = page === 1;
  const isLastPage = page >= totalPages;

  return (
    <View style={styles.container}>
      <View style={styles.leftGroup}>
        {/* Prev circle */}
        <TouchableOpacity
          onPress={!isFirstPage ? handlePrevPage : undefined}
          disabled={isFirstPage}
          activeOpacity={0.7}
          style={[
            styles.circle,
            (isFirstPage || totalPages === 0) && styles.circleDisabled,
          ]}
        >
          <Text
            style={[
              styles.circleText,
              (isFirstPage || totalPages === 0) && styles.circleTextDisabled,
            ]}
          >
            ‹
          </Text>
        </TouchableOpacity>

        {/* Center text */}
        <Text style={styles.infoText}>
          {page} of {totalPages}
        </Text>

        {/* Next circle */}
        <TouchableOpacity
          onPress={!isLastPage ? handleNextPage : undefined}
          disabled={isLastPage}
          activeOpacity={0.7}
          style={[
            styles.circle,
            (isLastPage || totalPages === 0) && styles.circleDisabled,
          ]}
        >
          <Text
            style={[
              styles.circleText,
              (isLastPage || totalPages === 0) && styles.circleTextDisabled,
            ]}
          >
            ›
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PaginationContainer;

const PRIMARY = "#3B5BFF";
const CIRCLE_SIZE = 32;

const styles = StyleSheet.create({
  container: {
    paddingTop:2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    backgroundColor: "transaparent",
  },
  leftGroup: {
    flexDirection: "row",
    alignItems: "center",
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: PRIMARY,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 4,
  },
  circleText: {
    color: "#FFFFFF",
    fontSize: 16,
    lineHeight: 18,      // <= key part for vertical centering
    fontWeight: "600",
    textAlign: "center",
    textAlignVertical: "center", // Android help
  },
  circleDisabled: {
    backgroundColor: "#E5E7EB",
  },
  circleTextDisabled: {
    color: "#9CA3AF",
  },
  infoText: {
    fontSize: 14,
    color: "#111827",
    marginHorizontal: 6,
  },
});


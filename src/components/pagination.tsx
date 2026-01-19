import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  page: number;
  totalCount: number;
  limit: number; 
  onNext: () => void;
  onPrev: () => void;
}

const PaginationReUsable = ({ page, totalCount, limit, onNext, onPrev }: Props) => {
  const totalPages = Math.ceil(totalCount / limit);
  const isFirst = page === 1;
  const isLast = page === totalPages;

  // Generate pagination numbers like the screenshot
  const generatePages = () => {
    const arr: (number | string)[] = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) arr.push(i);
    } else {
      if (page <= 3) {
        arr.push(1, 2, 3, "...", totalPages);
      } else if (page >= totalPages - 2) {
        arr.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        arr.push(1, "...", page - 1, page, page + 1, "...", totalPages);
      }
    }
    return arr;
  };

  return (
    <View style={styles.container}>

      {/* Prev Arrow */}
      <TouchableOpacity
        disabled={isFirst}
        onPress={onPrev}
        style={[styles.square, isFirst && styles.disabled]}
      >
        <Text style={[styles.arrow, isFirst && styles.disabledText]}>{'<'}</Text>
      </TouchableOpacity>

      {/* Page Numbers */}
      {generatePages().map((num, index) => {
        const isActive = num === page;

        if (num === "...") {
          return (
            <View key={index} style={styles.square}>
              <Text style={styles.dots}>...</Text>
            </View>
          );
        }

        return (
          <TouchableOpacity
            key={index}
            onPress={() => typeof num === "number" && console.log("set page", num)}
            style={[styles.square, isActive && styles.activeSquare]}
          >
            <Text style={[styles.numText, isActive && styles.activeNumText]}>
              {num}
            </Text>
          </TouchableOpacity>
        );
      })}

      {/* Next Arrow */}
      <TouchableOpacity
        disabled={isLast}
        onPress={onNext}
        style={[styles.square, isLast && styles.disabled]}
      >
        <Text style={[styles.arrow, isLast && styles.disabledText]}>{'>'}</Text>
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  square: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eaeaea",
  },

  arrow: {
    fontSize: 18,
    color: "#222",
  },

  disabled: {
    opacity: 0.4,
  },

  disabledText: {
    color: "#999",
  },

  activeSquare: {
    backgroundColor: "#000",
    borderColor: "#000",
  },

  activeNumText: {
    color: "#fff",
    fontWeight: "700",
  },

  numText: {
    fontSize: 15,
    color: "#111",
    fontWeight: "600",
  },

  dots: {
    fontSize: 18,
    color: "#555",
  },
});

export default PaginationReUsable;
 
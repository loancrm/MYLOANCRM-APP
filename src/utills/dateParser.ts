export const parseBackendDate = (dateString: string): Date | null => {
  try {
    // 🛑 1. Empty or invalid input
    if (!dateString || typeof dateString !== "string") {
      console.warn("parseBackendDate: Invalid or empty date string", dateString);
      return null;
    }

    // 🧩 2. Handle common backend format: MM/DD/YYYY
    const parts = dateString.split("/");

    if (parts.length === 3) {
      const [month, day, year] = parts.map(Number);

      // 🧠 Validate parts
      if (
        !isNaN(month) &&
        !isNaN(day) &&
        !isNaN(year) &&
        month >= 1 &&
        month <= 12 &&
        day >= 1 &&
        day <= 31 &&
        year > 1900
      ) {
        const parsedDate = new Date(year, month - 1, day);

        // Double-check for invalid dates like Feb 31
        if (!isNaN(parsedDate.getTime())) {
          return parsedDate;
        } else {
          console.warn("parseBackendDate: Invalid day/month combination", dateString);
          return null;
        }
      } else {
        console.warn("parseBackendDate: Invalid numeric parts", { month, day, year });
        return null;
      }
    }

    // 🧭 3. Fallback to native Date parser for ISO-like formats
    const parsed = new Date(dateString);
    if (!isNaN(parsed.getTime())) {
      return parsed;
    }

    // ❌ 4. If everything fails, return null
    console.warn("parseBackendDate: Unrecognized date format", dateString);
    return null;

  } catch (error) {
    console.error("parseBackendDate: Exception while parsing date", error);
    return null;
  }
};

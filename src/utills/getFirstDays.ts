
export function getFirstDays() {
  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth();

  function format(y:any, m:any) {
    m = String(m + 1).padStart(2, '0');
    return `${y}-${m}-01`;
  }

  const thisMonth = format(year, month);
  // Calculate the next month, handle December -> January transition
  const nextMonthDate = new Date(year, month + 1, 1);
  const nextMonth = format(nextMonthDate.getFullYear(), nextMonthDate.getMonth());

  return {thisMonth, nextMonth}
}

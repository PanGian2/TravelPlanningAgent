export const formatDate = (date) => {
  const enteredDate = new Date(date);
  return enteredDate.toLocaleDateString();
};

export const getNumberOfDays = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = end - start;
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  return diffDays;
};

export const toDefaultFormat = (date) => {
  const enteredDate = new Date(date);
  const formattedDate = `${enteredDate.getFullYear()}-${(
    enteredDate.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}-${enteredDate.getDate().toString().padStart(2, "0")}`;
  return formattedDate;
};

export const getTime = (date) => {
  const enteredDate = new Date(date);
  // const hours = enteredDate.getHours().toString().padStart(2, "0");
  // const minutes = enteredDate.getMinutes().toString().padStart(2, "0");
  return enteredDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  // return `${hours}:${minutes}`;
};

export const getFullDayNames = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  // Function to get the ordinal suffix for the date (1st, 2nd, 3rd, etc.)
  function getOrdinalSuffix(day) {
    if (day > 3 && day < 21) return "th"; // Covers 11th to 20th
    switch (day % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  }

  // Format function for a single date
  function formatFullDate(date) {
    const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
    const day = date.getDate();
    const monthName = date.toLocaleDateString("en-US", { month: "long" });

    return `${dayName}, ${day}${getOrdinalSuffix(day)} ${monthName}`;
  }
  const days = [];
  for (let i = start; i <= end; i.setDate(i.getDate() + 1)) {
    days.push(formatFullDate(new Date(i)));
  }
  return days;
};

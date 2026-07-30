export function formatDate(date = new Date()) {
  const YYYY = date.getFullYear();
  const MM = String(date.getMonth() + 1).padStart(2, "0");
  const DD = String(date.getDate()).padStart(2, "0");
  const H = String(date.getHours()).padStart(2, "0");
  const i = String(date.getMinutes()).padStart(2, "0");
  const period = H >= 12 ? "PM" : "AM";

  return `generated: ${DD}-${MM}-${YYYY} ${H}:${i} ${period}`;
}
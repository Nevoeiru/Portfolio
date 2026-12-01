export function calculateAge(
  birthYear,
  birthMonth,
  birthDay,
  referenceDate = new Date()
) {
  const today =
    referenceDate instanceof Date ? referenceDate : new Date(referenceDate);

  let age = today.getFullYear() - birthYear;
  const currentMonth = today.getMonth() + 1;
  const currentDay = today.getDate();

  if (
    currentMonth < birthMonth ||
    (currentMonth === birthMonth && currentDay < birthDay)
  ) {
    age -= 1;
  }

  return Math.max(0, age);
}

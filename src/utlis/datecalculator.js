const calculateDueDate = (birthDate, months) => {
  const dueDate = new Date(birthDate);
  dueDate.setMonth(dueDate.getMonth() + months);
  return dueDate;
};
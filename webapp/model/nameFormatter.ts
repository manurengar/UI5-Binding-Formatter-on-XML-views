const formatFullName = (firstName: string, lastName: string): string => {
  const fName = (firstName ?? '').toString().trim();
  const lName = (lastName ?? '').toString().trim();

  if(!fName && !lName) return '';
  if(!lName) return fName;
  return `${lName}, ${fName}.`;
}

export default {
  formatFullName
}
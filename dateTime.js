const now = new Date();
const formattedDate = now.toISOString().replace('T', ' ').substring(0, 19);
console.log(formattedDate);
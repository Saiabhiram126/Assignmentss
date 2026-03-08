export function getEmployeeDetails(id) {
  // Mock employee data
  const employees = {
    1: {
      id: 1,
      name: "John Smith",
      position: "Senior Developer",
      salary: 75000,
      department: "Engineering"
    },
    2: {
      id: 2,
      name: "Sarah Johnson",
      position: "Product Manager",
      salary: 65000,
      department: "Product"
    },
    3: {
      id: 3,
      name: "Mike Davis",
      position: "Designer",
      salary: 55000,
      department: "Design"
    }
  };
  return employees[id] || null;
}
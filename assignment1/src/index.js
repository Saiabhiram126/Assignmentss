// Import modules
import calculateTax from "./tax.js";
import { getEmployeeDetails } from "./employee.js";

// Function to display payroll information
const displayPayrollInfo = (employeeId) => {
  const employee = getEmployeeDetails(employeeId);

  if (!employee) {
    console.log(`Employee with ID ${employeeId} not found.`);
    return;
  }

  const tax = calculateTax(employee.salary);
  const netSalary = employee.salary - tax;

  console.log("=== PAYROLL SYSTEM ===");
  console.log(`Name: ${employee.name}`);
  console.log(`Position: ${employee.position}`);
  console.log(`Department: ${employee.department}`);
  console.log(`Gross Salary: $${employee.salary.toFixed(2)}`);
  console.log(`Tax Deduction: $${tax.toFixed(2)}`);
  console.log(`Net Salary: $${netSalary.toFixed(2)}`);
  console.log("=====================");
};

// Display payroll for multiple employees
console.log("\n");
displayPayrollInfo(1);
console.log("\n");
displayPayrollInfo(2);
console.log("\n");
displayPayrollInfo(3);
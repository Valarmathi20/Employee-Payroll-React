import React, { useState } from "react";

function SalaryForm() {
  const [employee, setEmployee] = useState({
    name: "",
    id: "",
    basicPay: "",
    allowances: "",
    deductions: "",
  });

  const [salaryData, setSalaryData] = useState([]); // Array to store all employee data

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Calculate Net Salary
    const net =
      parseFloat(employee.basicPay) +
      parseFloat(employee.allowances) -
      parseFloat(employee.deductions);

    // Store employee data along with net salary
    const newEmployee = { ...employee, netSalary: net };
    setSalaryData([...salaryData, newEmployee]);

    // Reset form
    setEmployee({
      name: "",
      id: "",
      basicPay: "",
      allowances: "",
      deductions: "",
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Payroll Management</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Employee Name"
          value={employee.name}
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <input
          type="number"
          name="id"
          placeholder="Employee ID"
          value={employee.id}
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <input
          type="number"
          name="basicPay"
          placeholder="Basic Pay"
          value={employee.basicPay}
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <input
          type="number"
          name="allowances"
          placeholder="Allowances"
          value={employee.allowances}
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <input
          type="number"
          name="deductions"
          placeholder="Deductions"
          value={employee.deductions}
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <button type="submit">Calculate & Save Salary</button>
      </form>

      <hr />

      <h3>Salary Records</h3>
      {salaryData.length === 0 && <p>No employee records yet.</p>}
      {salaryData.map((emp, index) => (
        <div
          key={index}
          style={{
            marginTop: "10px",
            border: "1px solid #000",
            padding: "10px",
          }}
        >
          <p>Employee ID: {emp.id}</p>
          <p>Employee Name: {emp.name}</p>
          <p>Basic Pay: {emp.basicPay}</p>
          <p>Allowances: {emp.allowances}</p>
          <p>Deductions: {emp.deductions}</p>
          <p>
            <strong>Net Salary: {emp.netSalary}</strong>
          </p>
        </div>
      ))}
    </div>
  );
}

export default SalaryForm;

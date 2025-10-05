import React, { useState } from "react";

function PayrollManagement() {
  const [employee, setEmployee] = useState({
    name: "",
    id: "",
    basicPay: "",
    allowances: "",
    deductions: "",
  });

  const [salaryRecords, setSalaryRecords] = useState([]); 

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

   
    const netSalary =
      parseFloat(employee.basicPay) +
      parseFloat(employee.allowances) -
      parseFloat(employee.deductions);

  
    const newRecord = { ...employee, netSalary };
    setSalaryRecords([...salaryRecords, newRecord]);

   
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

        <button type="submit">Add Employee Salary</button>
      </form>

      <hr />

      <h3>All Salary Records</h3>
      {salaryRecords.length === 0 && <p>No employees added yet.</p>}

      {salaryRecords.map((emp, index) => (
        <div
          key={index}
          style={{
            border: "1px solid black",
            marginTop: "10px",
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

export default PayrollManagement;

import React, { useState } from "react";

type Employee = {
  id: number;
  name: string;
  email: string;
  department: string;
  status: "Active" | "Inactive";
};

export default function App() {
  const [employees] = useState<Employee[]>([
    { id: 1, name: "Rohit", email: "rohit1@gmail.com", department: "IT", status: "Active" },
    { id: 2, name: "Amit", email: "amit2@gmail.com", department: "HR", status: "Inactive" },
    { id: 3, name: "John", email: "john3@gmail.com", department: "Finance", status: "Active" },
    { id: 4, name: "Sara", email: "sara4@gmail.com", department: "Marketing", status: "Inactive" },
    { id: 5, name: "Vikram", email: "vikram5@gmail.com", department: "IT", status: "Active" },
    { id: 6, name: "Anita", email: "anita6@gmail.com", department: "HR", status: "Active" },
    { id: 7, name: "Kiran", email: "kiran7@gmail.com", department: "Finance", status: "Inactive" },
    { id: 8, name: "Neha", email: "neha8@gmail.com", department: "Marketing", status: "Active" },

    { id: 9, name: "Arjun", email: "arjun9@gmail.com", department: "IT", status: "Active" },
    { id: 10, name: "Pooja", email: "pooja10@gmail.com", department: "HR", status: "Inactive" },
    { id: 11, name: "Rahul", email: "rahul11@gmail.com", department: "Finance", status: "Active" },
    { id: 12, name: "Meera", email: "meera12@gmail.com", department: "Marketing", status: "Inactive" },
    { id: 13, name: "Suresh", email: "suresh13@gmail.com", department: "IT", status: "Active" },
    { id: 14, name: "Divya", email: "divya14@gmail.com", department: "HR", status: "Active" },
    { id: 15, name: "Ravi", email: "ravi15@gmail.com", department: "Finance", status: "Inactive" },
    { id: 16, name: "Lakshmi", email: "lakshmi16@gmail.com", department: "Marketing", status: "Active" },

    { id: 17, name: "Naveen", email: "naveen17@gmail.com", department: "IT", status: "Active" },
    { id: 18, name: "Swathi", email: "swathi18@gmail.com", department: "HR", status: "Inactive" },
    { id: 19, name: "Karthik", email: "karthik19@gmail.com", department: "Finance", status: "Active" },
    { id: 20, name: "Priya", email: "priya20@gmail.com", department: "Marketing", status: "Inactive" },
    { id: 21, name: "Manoj", email: "manoj21@gmail.com", department: "IT", status: "Active" },
    { id: 22, name: "Anjali", email: "anjali22@gmail.com", department: "HR", status: "Active" },
    { id: 23, name: "Rakesh", email: "rakesh23@gmail.com", department: "Finance", status: "Inactive" },
    { id: 24, name: "Sneha", email: "sneha24@gmail.com", department: "Marketing", status: "Active" }
  ]);

  // SEARCH INPUTS
  const [searchName, setSearchName] = useState("");
  const [searchDept, setSearchDept] = useState("");
  const [searchStatus, setSearchStatus] = useState("");

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // FILTER LOGIC (NAME + DEPARTMENT + STATUS)
  const filteredEmployees = employees.filter((emp) => {
    const nameMatch = emp.name.toLowerCase().includes(searchName.toLowerCase());
    const deptMatch = emp.department.toLowerCase().includes(searchDept.toLowerCase());
    const statusMatch = emp.status.toLowerCase().includes(searchStatus.toLowerCase());

    return nameMatch && deptMatch && statusMatch;
  });

  // PAGINATION LOGIC
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentEmployees = filteredEmployees.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Employee Dashboard</h2>

      {/* SEARCH BARS */}
      <div style={{ marginBottom: "15px" }}>
        <input
          placeholder="Search Name"
          value={searchName}
          onChange={(e) => {
            setSearchName(e.target.value);
            setCurrentPage(1);
          }}
          style={{ marginRight: "10px", padding: "6px" }}
        />

        <input
          placeholder="Search Department"
          value={searchDept}
          onChange={(e) => {
            setSearchDept(e.target.value);
            setCurrentPage(1);
          }}
          style={{ marginRight: "10px", padding: "6px" }}
        />

        <input
          placeholder="Search Status (Active/Inactive)"
          value={searchStatus}
          onChange={(e) => {
            setSearchStatus(e.target.value);
            setCurrentPage(1);
          }}
          style={{ padding: "6px" }}
        />
      </div>

      {/* TABLE */}
      <table border={1} cellPadding={10} style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {currentEmployees.length > 0 ? (
            currentEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td style={{ color: emp.status === "Active" ? "green" : "red" }}>
                  {emp.status}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} style={{ textAlign: "center" }}>
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div style={{ marginTop: "15px" }}>
        <button onClick={prevPage} disabled={currentPage === 1}>
          Previous
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {currentPage} of {totalPages}
        </span>

        <button onClick={nextPage} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}
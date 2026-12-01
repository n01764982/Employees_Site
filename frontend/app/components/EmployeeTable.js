"use client";

import { useState } from "react";

export default function EmployeeTable({ employees, onDelete, onEdit }) {
  const [sortField, setSortField] = useState("firstname");
  const [sortDirection, setSortDirection] = useState("asc");

  const user = JSON.parse(localStorage.getItem("user"));

  const handleSort = (field) => {
    if (field === sortField) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedEmployees = [...employees].sort((a, b) => {
    let valueA = a[sortField];
    let valueB = b[sortField];

    if (sortField === "salary") {
      return sortDirection === "asc"
        ? Number(valueA) - Number(valueB)
        : Number(valueB) - Number(valueA);
    }

    valueA = String(valueA ?? "").toLowerCase();

    valueB = String(valueB ?? "").toLowerCase();

    if (sortDirection === "asc") {
      return valueA.localeCompare(valueB);
    }

    return valueB.localeCompare(valueA);
  });

  const getSortIcon = (field) => {
    if (field !== sortField) {
      return "↕";
    }

    return sortDirection === "asc" ? "▲" : "▼";
  };

  if (!employees?.length) {
    return (
      <div className="rounded border bg-white p-4 text-center text-gray-500">
        No records found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border bg-white shadow">
      <table className="min-w-full">
        <thead className="bg-slate-800 text-white">
          <tr>
            <th
              onClick={() => handleSort("firstname")}
              className="cursor-pointer px-4 py-3 text-left"
            >
              First Name {getSortIcon("firstname")}
            </th>

            <th
              onClick={() => handleSort("lastname")}
              className="cursor-pointer px-4 py-3 text-left"
            >
              Last Name {getSortIcon("lastname")}
            </th>

            <th
              onClick={() => handleSort("email")}
              className="cursor-pointer px-4 py-3 text-left"
            >
              Email {getSortIcon("email")}
            </th>

            <th
              onClick={() => handleSort("salary")}
              className="cursor-pointer px-4 py-3 text-left"
            >
              Salary {getSortIcon("salary")}
            </th>

            <th className="px-4 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {sortedEmployees.map((employee) => (
            <tr key={employee._id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-3">{employee.firstname}</td>
              <td className="px-4 py-3">{employee.lastname}</td>
              <td className="px-4 py-3">{employee.email}</td>

              <td className="px-4 py-3">
                ${Number(employee.salary).toLocaleString()}
              </td>

              <td className="px-4 py-3 text-center">
                {(user.role === "admin" || user.role === "manager") && (
                  <button
                    onClick={() => onEdit(employee)}
                    className="mr-2 rounded bg-amber-500 px-3 py-1 text-white hover:bg-amber-600"
                  >
                    Edit
                  </button>
                )}

                {user.role === "admin" && (
                  <button
                    onClick={() => onDelete(employee.email)}
                    className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

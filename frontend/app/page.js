"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import EmployeeTable from "./components/EmployeeTable.js";
import EmployeeForm from "./components/EmployeeForm.js";

import { employeeService } from "./services/employeeService.js";

export default function Home() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [emailSearch, setEmailSearch] = useState("");
  const [firstnameSearch, setFirstnameSearch] = useState("");
  const [lastnameSearch, setLastnameSearch] = useState("");
  const [salaryFilter, setSalaryFilter] = useState("");

  const handleEmployeeResponse = (response) => {
    console.log("Employee API Response:", response);

    if (!response.ok) {
      setEmployees([]);

      setError(
        response.error ||
          response.message ||
          `Request failed with status ${response.status}`,
      );

      return false;
    }

    const employeeData = Array.isArray(response.data)
      ? response.data
      : response.data
        ? [response.data]
        : [];

    console.log(
      `${employeeData.length} Employees received from server:`,
      employeeData,
    );

    setEmployees(employeeData);
    setError("");

    return true;
  };

  const getAllEmployees = async () => {
    try {
      const response = await employeeService.getAll();
      handleEmployeeResponse(response);
    } catch (err) {
      console.error(err);

      setEmployees([]);
      setError(err.message || "Unable to load employees");
    }
  };

  useEffect(() => {
    const initialize = async () => {
      try {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        if (!token || !storedUser) {
          router.push("/login");
          return;
        }

        setUser(JSON.parse(storedUser));

        await getAllEmployees();
      } catch (err) {
        console.error(err);

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    initialize();
  }, [router]);

  const createEmployee = async (employee) => {
    try {
      const response = await employeeService.create(employee);
      handleEmployeeResponse(response);
    } catch (err) {
      console.error(err);

      setEmployees([]);
      setError(err.message || "Unable to create employee");
    }
  };

  const updateEmployee = async (employee) => {
    try {
      const response = await employeeService.update(employee.email, employee);
      handleEmployeeResponse(response);

      setEditingEmployee(null);

      setSuccess(response.message || "Employee updated successfully");

      await getAllEmployees();
    } catch (err) {
      console.error(err);

      setEmployees([]);
      setError(err.message || "Unable to create employee");
    }
  };

  const deleteEmployee = async (email) => {
    const confirmed = window.confirm(`Delete ${email}?`);

    if (!confirmed) {
      return;
    }

    try {
      const response = await employeeService.delete(email);
      handleEmployeeResponse(response);

      setSuccess(response.message || "Employee deleted successfully");

      await getAllEmployees();
    } catch (err) {
      console.error(err);

      setEmployees([]);
      setError(err.message || "Unable to delete employee");
    }
  };

  const searchByEmail = async () => {
    try {
      const response = await employeeService.getByEmail(emailSearch);
      handleEmployeeResponse(response);
    } catch (err) {
      console.error(err);

      setEmployees([]);
      setError(err.message || "Unable to create employee");
    }
  };

  const searchByName = async () => {
    try {
      const response = await employeeService.search(
        firstnameSearch,
        lastnameSearch,
      );

      handleEmployeeResponse(response);
    } catch (err) {
      console.error(err);

      setEmployees([]);
      setError(err.message || "Unable to create employee");
    }
  };

  const filterBySalary = async () => {
    try {
      const response = await employeeService.searchBySalary(salaryFilter);
      handleEmployeeResponse(response);
    } catch (err) {
      console.error(err);

      setEmployees([]);
      setError(err.message || "Unable to create employee");
    }
  };

  const loadTestQuery = async () => {
    try {
      const response = await employeeService.getTestEmployees();
      handleEmployeeResponse(response);
    } catch (err) {
      console.error(err);

      setEmployees([]);
      setError(err.message || "Unable to create employee");
    }
  };

  const resetFilters = async () => {
    setEmailSearch("");
    setFirstnameSearch("");
    setLastnameSearch("");
    setSalaryFilter("");
    setError("");
    setSuccess("");

    await getAllEmployees();
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    router.push("/login");
  };

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-800">
              Employee Management System
            </h1>

            <p className="mt-2 text-gray-600">
              Welcome{" "}
              <span className="font-semibold">
                {user?.firstname} {user?.lastname}
              </span>{" "}
              ({user?.role})
            </p>
          </div>

          <button
            onClick={logout}
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        {(user?.role === "admin" || user?.role === "manager") && (
          <div className="mb-6 rounded-lg bg-white p-6 shadow">
            <h2 className="mb-4 text-2xl font-semibold">
              {editingEmployee ? "Edit Employee" : "Add Employee"}
            </h2>

            <EmployeeForm
              key={editingEmployee?.email || "new"}
              initialValues={editingEmployee}
              onSubmit={editingEmployee ? updateEmployee : createEmployee}
            />
          </div>
        )}

        {success && (
          <div className="mb-6 rounded bg-green-100 p-4 text-green-700">
            {success}
          </div>
        )}

        {error && (
          <div className="mb-6 rounded bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        <div className="mb-6 rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold">Search & Filters</h2>

          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <input
                value={emailSearch}
                onChange={(e) => setEmailSearch(e.target.value)}
                placeholder="Email"
                className="w-full rounded border p-2"
              />

              <button
                onClick={searchByEmail}
                className="mt-2 rounded bg-blue-600 px-4 py-2 text-white"
              >
                Search Email
              </button>
            </div>

            <div>
              <input
                value={firstnameSearch}
                onChange={(e) => setFirstnameSearch(e.target.value)}
                placeholder="First Name"
                className="mb-2 w-full rounded border p-2"
              />

              <input
                value={lastnameSearch}
                onChange={(e) => setLastnameSearch(e.target.value)}
                placeholder="Last Name"
                className="w-full rounded border p-2"
              />

              <button
                onClick={searchByName}
                className="mt-2 rounded bg-purple-600 px-4 py-2 text-white"
              >
                Search Name
              </button>
            </div>

            <div>
              <input
                value={salaryFilter}
                onChange={(e) => setSalaryFilter(e.target.value)}
                placeholder="Salary"
                className="w-full rounded border p-2"
              />

              <button
                onClick={filterBySalary}
                className="mt-2 rounded bg-orange-600 px-4 py-2 text-white"
              >
                Filter Salary
              </button>
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              onClick={loadTestQuery}
              className="rounded bg-slate-700 px-4 py-2 text-white"
            >
              Test Query
            </button>

            <button
              onClick={resetFilters}
              className="rounded bg-gray-500 px-4 py-2 text-white"
            >
              Reset
            </button>
          </div>
        </div>

        <EmployeeTable
          employees={employees}
          user={user}
          onDelete={deleteEmployee}
          onEdit={setEditingEmployee}
        />
      </div>
    </main>
  );
}

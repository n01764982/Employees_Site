"use client";

import { useState } from "react";

export default function EmployeeForm({
  initialValues,
  onSubmit,
}) {
  const [employee, setEmployee] = useState(
    initialValues || {
      firstname: "",
      lastname: "",
      email: "",
      gender: "",
      city: "",
      designation: "",
      salary: "",
    }
  );

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    const result = await onSubmit(employee);

    if (!result) {
      return;
    }

    if (result.status === false) {
      if (
        result.errors &&
        Array.isArray(result.errors)
      ) {
        setError(result.errors.join(", "));
      } else {
        setError(
          result.message ||
            "Validation failed"
        );
      }

      return;
    }

    if (!initialValues) {
      setEmployee({
        firstname: "",
        lastname: "",
        email: "",
        gender: "",
        city: "",
        designation: "",
        salary: "",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border bg-white p-6 shadow"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <input
          type="text"
          name="firstname"
          placeholder="First Name"
          value={employee.firstname}
          onChange={handleChange}
          className="rounded border p-2 focus:border-blue-500 focus:outline-none"
        />

        <input
          type="text"
          name="lastname"
          placeholder="Last Name"
          value={employee.lastname}
          onChange={handleChange}
          className="rounded border p-2 focus:border-blue-500 focus:outline-none"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={employee.email}
          onChange={handleChange}
          disabled={!!initialValues}
          className="rounded border p-2 focus:border-blue-500 focus:outline-none disabled:bg-gray-100"
        />

        <select
          name="gender"
          value={employee.gender}
          onChange={handleChange}
          className="rounded border p-2 focus:border-blue-500 focus:outline-none"
        >
          <option value="">
            Select Gender
          </option>
          <option value="male">
            Male
          </option>
          <option value="female">
            Female
          </option>
          <option value="non-binary">
            Non-Binary
          </option>
          <option value="prefer not to say">
            Prefer Not To Say
          </option>
        </select>

        <input
          type="text"
          name="city"
          placeholder="City"
          value={employee.city}
          onChange={handleChange}
          className="rounded border p-2 focus:border-blue-500 focus:outline-none"
        />

        <input
          type="text"
          name="designation"
          placeholder="Designation"
          value={employee.designation}
          onChange={handleChange}
          className="rounded border p-2 focus:border-blue-500 focus:outline-none"
        />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={employee.salary}
          onChange={handleChange}
          className="rounded border p-2 focus:border-blue-500 focus:outline-none"
        />
      </div>

      {error && (
        <div className="rounded border border-red-300 bg-red-50 p-3 text-red-700 whitespace-pre-line">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="rounded bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
      >
        {initialValues
          ? "Update Employee"
          : "Create Employee"}
      </button>
    </form>
  );
}
"use client";

import { useState } from "react";
import { employeeService } from "@/services/employeeService";

export default function SearchPage() {
  const [result, setResult] = useState([]);
  const [email, setEmail] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [salary, setSalary] = useState("");
  const [error, setError] = useState("");

  const searchByEmail = async () => {
    setError("");
    setResult([]);

    const response = await employeeService.getByEmail(email);

    if (!response.ok) {
      setError(response.data.message || "Employee not found");
      return;
    }

    setResult(Array.isArray(response.data) ? response.data : [response.data]);
  };

  const searchByName = async () => {
    setError("");
    setResult([]);

    const response = await employeeService.search(firstname, lastname);

    if (!response.ok) {
      setError(response.data.message || "Search failed");
      return;
    }

    setResult(Array.isArray(response.data) ? response.data : [response.data]);
  };

  const searchSalary = async () => {
    setError("");
    setResult([]);

    const response = await employeeService.searchBySalary(salary);

    if (!response.ok) {
      setError(response.data.message || "Search failed");
      return;
    }

    setResult(Array.isArray(response.data) ? response.data : [response.data]);
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold">Employee Search</h1>

      {error && (
        <div className="rounded border border-red-300 bg-red-50 p-3 text-red-700">
          {error}
        </div>
      )}

      {/* Search By Email */}
      <div>
        <h2 className="mb-2 text-lg font-semibold">Search By Email</h2>

        <input
          className="rounded border p-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          type="button"
          onClick={searchByEmail}
          className="ml-2 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      <hr />

      {/* Search By Name */}
      <div>
        <h2 className="mb-2 text-lg font-semibold">Search By Name</h2>

        <input
          className="mr-2 rounded border p-2"
          placeholder="First Name"
          value={firstname}
          onChange={(e) => setFirstname(e.target.value)}
        />

        <input
          className="mr-2 rounded border p-2"
          placeholder="Last Name"
          value={lastname}
          onChange={(e) => setLastname(e.target.value)}
        />

        <button
          type="button"
          onClick={searchByName}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      <hr />

      {/* Search By Salary */}
      <div>
        <h2 className="mb-2 text-lg font-semibold">Search By Salary</h2>

        <input
          className="rounded border p-2"
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <button
          type="button"
          onClick={searchSalary}
          className="ml-2 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      <hr />

      <div>
        <h2 className="mb-2 text-lg font-semibold">Search Results</h2>

        {result.length === 0 ? (
          <p className="text-gray-500">No results to display.</p>
        ) : (
          <pre className="overflow-auto rounded bg-gray-100 p-4">
            {JSON.stringify(result, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
}

const API = process.env.NEXT_PUBLIC_API_URL;

console.log("API URL:", API);

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
};

const parseResponse = async (res) => {
  const serverResponse = await res.json();

  console.log(`server response : `, serverResponse)

  return {
    ok: res.ok,
    status: res.status,
    message: serverResponse.message ?? null,
    data: serverResponse.data ?? null,
    error: serverResponse.error ?? null,
  };
};

export const employeeService = {
  // =====================================
  // GET ALL EMPLOYEES
  // =====================================

  getAll: async () => {
    const res = await fetch(`${API}/employees`, {
      headers: getAuthHeaders(),
    });

    return parseResponse(res);
  },

  // =====================================
  // GET EMPLOYEE BY EMAIL
  // =====================================

  getByEmail: async (email) => {
    if (!email?.trim()) {
      return {
        ok: false,
        status: 400,
        data: {
          message: "Email is required",
        },
      };
    }

    const res = await fetch(
      `${API}/employees/email/${encodeURIComponent(email)}`,
      {
        headers: getAuthHeaders(),
      },
    );

    return parseResponse(res);
  },

  // =====================================
  // SEARCH BY FIRST NAME
  // =====================================

  getByFirstName: async (name) => {

    if (!name?.trim()) {
      return {
        ok: false,
        status: 400,
        data: {
          message: "Firstname is required",
        },
      };
    }

    const res = await fetch(
      `${API}/employees/firstname/${encodeURIComponent(name)}`,
      {
        headers: getAuthHeaders(),
      },
    );
    return parseResponse(res);
  },

  // =====================================
  // SEARCH BY FIRST OR LAST NAME
  // =====================================

  search: async (firstname, lastname) => {
    const query = new URLSearchParams();

    if (firstname) {
      query.append("firstname", firstname);
    }

    if (lastname) {
      query.append("lastname", lastname);
    }

    const res = await fetch(`${API}/employees/search?${query.toString()}`, {
      headers: getAuthHeaders(),
    });

    return parseResponse(res);
  },

  // =====================================
  // FILTER BY SALARY
  // =====================================

  searchBySalary: async (salary) => {

    if (!salary?.toString().trim()) {
    return {
      ok: false,
      status: 400,
      data: {
        message: "Salary is required",
      },
    };
  }

    const res = await fetch(`${API}/employees/salary?value=${salary}`, {
      headers: getAuthHeaders(),
    });

    return parseResponse(res);
  },

  // =====================================
  // TEST QUERY
  // =====================================

  getTestEmployees: async () => {
    const res = await fetch(`${API}/employees/test`, {
      headers: getAuthHeaders(),
    });
    return parseResponse(res);
  },

  // =====================================
  // CREATE EMPLOYEE
  // =====================================

  create: async (employee) => {
    const res = await fetch(`${API}/employees/create`, {
      method: "POST",

      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },

      body: JSON.stringify(employee),
    });
    return parseResponse(res);
  },

  // =====================================
  // UPDATE EMPLOYEE
  // =====================================

  update: async (email, data) => {
    const res = await fetch(
      `${API}/employees/edit/${encodeURIComponent(email)}`,
      {
        method: "PATCH",

        headers: {
          ...getAuthHeaders(),
          "Content-Type": "application/json",
        },

        body: JSON.stringify(data),
      },
    );
    return parseResponse(res);
  },

  // =====================================
  // DELETE EMPLOYEE
  // =====================================

  delete: async (email) => {
    const encodedEmail = encodeURIComponent(email);

    const res = await fetch(`${API}/employees/delete/${encodedEmail}`, {
      method: "DELETE",

      headers: getAuthHeaders(),
    });

    return parseResponse(res);
  },
};

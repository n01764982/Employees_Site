const API = process.env.NEXT_PUBLIC_API_URL;

export const authService = {
  register: async (user) => {

    console.log(`user to register : `, user)
    
    const res = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json", },
      body: JSON.stringify(user),
    });

    return await res.json();
  },

  login: async (email, password) => {

    const res = await fetch(`${API}/auth/login`, {
      method: "POST",

      headers: { "Content-Type": "application/json", },
      
      body: JSON.stringify({
        email,
        password,
      }),
    });

    return await res.json();
  },

  logout: async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  me: async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return await res.json();
  },
};

// src/utils/api.js

export const apiFetch = async (url, options = {}) => {
  try {
    const res = await fetch(url, {
      credentials: "include", // 🔥 أهم سطر
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      },
      ...options
    });

    // 🧠 handle errors
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || "Request failed");
    }

    return res;

  } catch (err) {
    console.error("API ERROR:", err.message);
    throw err;
  }
};
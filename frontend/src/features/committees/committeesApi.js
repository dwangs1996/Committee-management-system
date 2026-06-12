const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function getCommittees() {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/committees`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load committees");
  }

  return data.committees;
}

export async function createCommittee(committeeData) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/committees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(committeeData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create committee");
  }

  return data.committee;
}
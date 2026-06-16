const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function getDashboardSummary() {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/dashboard/summary`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load dashboard summary");
  }

  return data.summary;
}
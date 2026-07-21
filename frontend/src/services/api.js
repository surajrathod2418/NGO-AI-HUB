const API_BASE_URL = "https://ngo-ai-hub1-production.up.railway.app";

async function handleResponse(response) {
  const body = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(body?.detail || body?.message || "Request failed");
  }

  return body;
}

export async function getNGOs() {
  const response = await fetch(`${API_BASE_URL}/ngo/list`);
  return handleResponse(response);
}

export async function registerNGO(data) {
  const response = await fetch(`${API_BASE_URL}/ngo/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

export async function loginUser(credentials) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });
  return handleResponse(response);
}

export async function getVolunteers() {
  const response = await fetch(`${API_BASE_URL}/volunteers/`);
  return handleResponse(response);
}

export async function registerVolunteer(data) {
  const response = await fetch(`${API_BASE_URL}/volunteers/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

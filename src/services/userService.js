const BASE_URL = "https://jsonplaceholder.typicode.com/users";

// LOGIN
export async function loginUser(email) {
  const res = await fetch(BASE_URL);
  const users = await res.json();

  return users.find((user) => user.email === email);
}

// READ
export async function getUsers() {
  const res = await fetch(BASE_URL, { cache: "no-store" });
  return res.json();
}

// READ by ID
export async function getUserById(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  return res.json();
}

// CREATE
export async function createUser(data) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

// UPDATE
export async function updateUser(id, data) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

// DELETE
export async function deleteUser(id) {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
}

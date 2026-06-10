const BASE = 'https://dummyjson.com'

export async function fetchUsers() {
  const res = await fetch(`${BASE}/users?limit=100`)
  if (!res.ok) throw new Error(`Failed to fetch users: ${res.status}`)
  const data = await res.json()
  return data.users
}

export async function fetchUser(id) {
  const res = await fetch(`${BASE}/users/${id}`)
  if (!res.ok) throw new Error(`Failed to fetch user ${id}: ${res.status}`)
  return res.json()
}

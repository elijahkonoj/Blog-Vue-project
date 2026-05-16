const BASE_URL = "https://api.oluwasetemi.dev/";

export async function getPosts() {
  const response = await fetch(`${BASE_URL}tasks`);

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  const data = await response.json();
  console.log("DATA:", data);
  return data.data;
}

export async function getPost(id) {
  const response = await fetch(`${BASE_URL}/tasks/${id}`);

  console.log("STATUS:", response.status);
  
  if (!response.ok) {
    throw new Error("Post not found");
  }

  const data = await response.json();
  return data.data;
}
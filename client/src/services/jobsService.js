// const API_URL = "http://localhost:5000";

// export async function fetchJobs() {
//   const response = await fetch(`${API_URL}/jobs`);

//   if (!response.ok) {
//     throw new Error("Failed to fetch jobs");
//   }

//   const data = await response.json();
//   return data.jobs;
// }

const API_URL = "http://localhost:5000";

export async function fetchJobs(cursor = null) {
  const url = new URL(`${API_URL}/jobs`);

  if (cursor) {
    url.searchParams.append("cursor", cursor);
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch jobs");
  }

  return response.json();
}

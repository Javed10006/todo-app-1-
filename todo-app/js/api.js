
const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function fetchTasks() {
  let response;

  try {
    response = await fetch(API_URL);
  } catch (error) {
    throw new Error("We could not reach the server. Please check your internet connection and try again.");
  }

  if (!response.ok) {
    throw new Error("The server had a problem sending your tasks. Please try again in a moment.");
  }
  try {
    return await response.json();  
  } catch (error) {
    throw new Error("The tasks came back in a format we could not read. Please try again.");
  }
}

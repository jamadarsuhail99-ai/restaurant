/**
 * Fetch menu data from JSON file
 */
export async function fetchMenuData() {
  try {
    const response = await fetch("menu.json"); // fetch menu.json file
    if (!response.ok) throw new Error("Menu JSON not found"); // handle missing file
    const data = await response.json(); // parse JSON data
    return data; // return array of menu items
  } catch (error) {
    console.error("Error fetching menu:", error); // log errors
    return []; // return empty array on failure
  }
}



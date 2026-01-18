export async function fetchMenuData() {
    try {
        const response = await fetch("data/menu.json");
        if (!response.ok) throw new Error("Failed to load menu");
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}
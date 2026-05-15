
export async function fetchInitialClients() {
    try {
        const response = await fetch('https://randomuser.me/api/?results=5&nat=us');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        
        return data.results.map(user => ({
            id: Date.now() + Math.random(), 
            name: `${user.name.first} ${user.name.last}`,
            email: user.email,
            company: "Freelance Inc.",
            notes: "Imported from RandomUser API"
        }));
    } catch (error) {
        console.error("Failed to fetch clients:", error);
        return [];
    }
}

export function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}
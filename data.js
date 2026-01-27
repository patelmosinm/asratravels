const defaultData = {
    heroImages: [
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1469&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=1471&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1470&auto=format&fit=crop"
    ],
    vehicles: [
        {
            id: 1,
            name: "4 Seater Car",
            capacity: "4 Passengers",
            image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1470&auto=format&fit=crop"
        },
        {
            id: 2,
            name: "6 Seater Car",
            capacity: "6 Passengers",
            image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1470&auto=format&fit=crop"
        },
        {
            id: 3,
            name: "13 Seater Traveler",
            capacity: "13 Passengers",
            image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1469&auto=format&fit=crop"
        },
        {
            id: 4,
            name: "17 Seater Traveler",
            capacity: "17 Passengers",
            image: "https://images.unsplash.com/photo-1632245889029-e417938f79b9?q=80&w=1469&auto=format&fit=crop"
        },
        {
            id: 5,
            name: "20 Seater Traveler",
            capacity: "20 Passengers",
            image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=1471&auto=format&fit=crop"
        },
        {
            id: 6,
            name: "26 Seater Bus",
            capacity: "26 Passengers",
            image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1469&auto=format&fit=crop"
        },
        {
            id: 7,
            name: "32 Seater Bus",
            capacity: "32 Passengers",
            image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1469&auto=format&fit=crop"
        },
        {
            id: 8,
            name: "45 Seater Bus",
            capacity: "45 Passengers",
            image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1469&auto=format&fit=crop"
        }
    ],
    packages: [
        {
            id: 1,
            name: "Kashmir Tour Package",
            badge: "Romantic",
            location: "Srinagar - Gulmarg",
            image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?q=80&w=1470&auto=format&fit=crop"
        },
        {
            id: 2,
            name: "Goa Holiday Package",
            badge: "Family",
            location: "North - South Goa",
            image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1374&auto=format&fit=crop"
        },
        {
            id: 3,
            name: "Mahabaleshwar Tour",
            badge: "Adventure",
            location: "Mahabaleshwar - Panchgani",
            image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1470&auto=format&fit=crop"
        },
        {
            id: 4,
            name: "Lonavala - Khandala",
            badge: "Nature",
            location: "Lonavala Khandala",
            image: "https://images.unsplash.com/photo-1596328546171-77a37b5e8b36?q=80&w=1470&auto=format&fit=crop"
        },
        {
            id: 5,
            name: "Group Tours",
            badge: "Group",
            location: "Family - Corporate - Trips",
            image: "https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?q=80&w=1470&auto=format&fit=crop"
        },
        {
            id: 6,
            name: "School & College Trips",
            badge: "Student",
            location: "Industrial - Hill Station",
            image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1470&auto=format&fit=crop"
        },
        {
            id: 7,
            name: "Kerala Tour Package",
            badge: "Kerala",
            location: "Munnar - Alleppey",
            image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1632&auto=format&fit=crop"
        },
        {
            id: 8,
            name: "Golden Triangle",
            badge: "Culture",
            location: "Delhi - Agra - Jaipur",
            image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1471&auto=format&fit=crop"
        }
    ]
};

// Function to initialize data if not present
function initializeData() {
    if (!localStorage.getItem('asraData')) {
        localStorage.setItem('asraData', JSON.stringify(defaultData));
    }
}

// Function to get data
function getData() {
    const data = localStorage.getItem('asraData');
    return data ? JSON.stringify(JSON.parse(data)) : JSON.stringify(defaultData); // Return string for compatibility if needed, but usually we handle objects
}

// Helper to return object directly
function getAsraData() {
    initializeData();
    try {
        let data = JSON.parse(localStorage.getItem('asraData'));

        // Automatic Migration: Fix 5 Seater -> 6 Seater
        // This ensures users who already have data get the update without clearing cache
        if (data && data.vehicles) {
            const vehicleToUpdate = data.vehicles.find(v => v.id === 2);
            if (vehicleToUpdate && vehicleToUpdate.name === "5 Seater Car") {
                vehicleToUpdate.name = "6 Seater Car";
                vehicleToUpdate.capacity = "6 Passengers";
                saveData(data); // Save the updated data
                console.log("Migrated data: Updated 5 Seater to 6 Seater");
            }
        }

        return data;
    } catch (e) {
        console.error("Error parsing ASRA data:", e);
        localStorage.removeItem('asraData');
        initializeData(); // Re-initialize with defaults
        return JSON.parse(localStorage.getItem('asraData'));
    }
}

// Function to save data
function saveData(newData) {
    localStorage.setItem('asraData', JSON.stringify(newData));
}

// Global: Disable right-click
document.addEventListener('contextmenu', event => event.preventDefault());

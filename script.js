document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');

    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }

    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    });

    // 2. Load Dynamic Data
    const appData = getAsraData();

    // 3. Render Vehicles
    const vehicleContainer = document.getElementById('vehicle-container');
    if (vehicleContainer && appData && Array.isArray(appData.vehicles)) {
        let vehicleHTML = '';
        appData.vehicles.forEach(vehicle => {
            const waMessage = encodeURIComponent(`Hi, I am interested in booking: ${vehicle.name} (${vehicle.capacity}). Please provide more details.`);
            vehicleHTML += `
                <div class="vehicle-card" data-id="${vehicle.id}">
                    <img src="${vehicle.image}" alt="${vehicle.name}" class="vehicle-img">
                    <div class="vehicle-info">
                        <h3>${vehicle.name}</h3>
                        <p class="capacity">Capacity: ${vehicle.capacity}</p>
                        <a href="https://api.whatsapp.com/send?phone=918888905444&text=${waMessage}" target="_blank" rel="noopener noreferrer" class="btn-book"><i class="fa-brands fa-whatsapp"></i> Book This</a>
                    </div>
                </div>
            `;
        });
        vehicleContainer.innerHTML = vehicleHTML;
    }

    // 4. Render Packages
    const packagesContainer = document.getElementById('packages-container');

    if (packagesContainer && appData && Array.isArray(appData.packages)) {
        let packageHTML = '';
        appData.packages.forEach(pkg => {
            const waMessage = encodeURIComponent(`Hi, I want to enquire about the package: ${pkg.name} (${pkg.location}). Please provide more details.`);
            packageHTML += `
                <div class="vehicle-card package-card" data-id="${pkg.id}">
                    <div class="package-badge">${pkg.badge}</div>
                    <img src="${pkg.image}" alt="${pkg.name}" class="vehicle-img">
                    <div class="vehicle-info">
                        <h3>${pkg.name}</h3>
                        <p class="location"><i class="fa-solid fa-location-dot"></i> ${pkg.location}</p>
                        <a href="https://api.whatsapp.com/send?phone=918888905444&text=${waMessage}" target="_blank" rel="noopener noreferrer" class="btn-book"><i class="fa-regular fa-paper-plane"></i> Enquire Now</a>
                    </div>
                </div>
            `;
        });
        packagesContainer.innerHTML = packageHTML;
    }

    // 5. Hero Image Slider (Flashing Images)
    const heroSection = document.querySelector('.hero');
    if (heroSection && appData.heroImages.length > 0) {
        let currentImageIndex = 0;

        // Initial Image
        heroSection.style.backgroundImage = `url('${appData.heroImages[0]}')`;

        // Change image every 3 seconds
        setInterval(() => {
            currentImageIndex = (currentImageIndex + 1) % appData.heroImages.length;
            heroSection.style.backgroundImage = `url('${appData.heroImages[currentImageIndex]}')`;
        }, 3000);
    }

    console.log("ASRA Website Scripts & Content Loaded");
});

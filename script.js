// Vehicle Fleet Data
const fleetData = {
  Sedan: [
    { 
      name: 'Toyota Glanza', 
      img: 'assets/img/cars/glanza.jpeg', 
      features: ['AC', '4 Seater', 'Smooth Ride', 'Compact Design'] 
    },
    { 
      name: 'Hyundai Aura', 
      img: 'assets/img/cars/aura.webp', 
      features: ['AC', '4 Seater', 'Fuel Efficient', 'Comfortable'] 
    },
    { 
      name: 'Dzire', 
      img: 'assets/img/cars/dzire1.jpg', 
      features: ['AC', '4 Seater', 'Fuel Efficient', 'Comfortable City Ride'] 
    },
    { 
      name: 'Etios', 
      img: 'assets/img/cars/etios.jpg', 
      features: ['AC', '4 Seater', 'Smooth Ride', 'Reliable Sedan'] 
    },
  ],
  SUV: [
    { 
      name: 'Innova Crysta', 
      img: 'assets/img/cars/innova2.jpg', 
      features: ['AC', '6-7 Seater', 'Spacious Luggage', 'Comfort Ride'] 
    },
    { 
      name: 'Innova Hycross', 
      img: 'assets/img/cars/hycross.jpg', 
      features: ['AC', '7 Seater', 'Hybrid Drive', 'Luxury Interior'] 
    },
    { 
      name: 'KIA Carens', 
      img: 'assets/img/cars/carens1.jpg', 
      features: ['AC', '6 Seater', 'Stylish & Spacious', 'Smooth Ride'] 
    },
    { 
      name: 'Ertiga', 
      img: 'assets/img/cars/ertiga1.jpg', 
      features: ['AC', '7 Seater', 'Family MPV', 'Fuel Efficient'] 
    },
    { 
      name: 'Fortuner', 
      img: 'assets/img/cars/fortuner.jpg', 
      features: ['AC', '7 Seater', 'Premium SUV', 'Powerful Drive'] 
    },
  ],
  Bus: [
    { 
      name: 'Force Urbania', 
      img: 'assets/img/cars/urbania.jpg', 
      features: ['AC', '17 Seater', 'Spacious Cabin', 'Luxury Ride'] 
    },
    { 
      name: 'Tempo Traveller', 
      img: 'assets/img/cars/traveller.jpg', 
      features: ['12-17 Seater', 'Ideal for Groups', 'Comfortable Journey'] 
    },
    { 
      name: 'Force Monobus 26', 
      img: 'assets/img/cars/monobus_26.jpg', 
      features: ['AC', '26 Seater', 'Large Group Travel', 'Smooth Suspension'] 
    },
  ],
};

// Smooth Scrolling for Anchor Links
document.addEventListener('DOMContentLoaded', function() {
  // Smooth scroll for all anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip if it's just "#"
      if (href === '#') return;
      
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        e.preventDefault();
        
        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu && mobileMenu.classList.contains('active')) {
          toggleMobileMenu();
        }
        
        // Calculate offset for fixed header
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIcon = document.getElementById('menuIcon');
  
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
  }
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    if (mobileMenu && mobileMenu.classList.contains('active')) {
      if (!mobileMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        toggleMobileMenu();
      }
    }
  });
  
  function toggleMobileMenu() {
    if (mobileMenu) {
      mobileMenu.classList.toggle('active');
      if (menuIcon) {
        menuIcon.textContent = mobileMenu.classList.contains('active') ? '✕' : '☰';
      }
    }
  }

  // Vehicle Tabs Functionality
  const vehicleTabs = document.querySelectorAll('.vehicle-tab');
  const vehiclesGrid = document.getElementById('vehiclesGrid');
  
  if (vehicleTabs.length > 0 && vehiclesGrid) {
    // Initialize with first category
    let activeCategory = 'Sedan';
    renderVehicles(activeCategory);
    
    vehicleTabs.forEach(tab => {
      tab.addEventListener('click', function() {
        // Remove active class from all tabs
        vehicleTabs.forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked tab
        this.classList.add('active');
        
        // Get category from data attribute
        activeCategory = this.getAttribute('data-category');
        renderVehicles(activeCategory);
      });
    });
  }
  
  function renderVehicles(category) {
    if (!vehiclesGrid || !fleetData[category]) return;
    
    const vehicles = fleetData[category];
    vehiclesGrid.innerHTML = vehicles.map(vehicle => `
      <div class="vehicle-card">
        <img
          src="${vehicle.img}"
          alt="${vehicle.name} Rental Mumbai Maharashtra - Travel Empire"
          class="vehicle-image"
          loading="lazy"
        />
        <div class="vehicle-content">
          <h4 class="vehicle-name">${vehicle.name}</h4>
          <ul class="vehicle-features">
            ${vehicle.features.map(feature => `<li class="vehicle-feature-item">• ${feature}</li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');
  }

  // Set current year in footer
  const currentYearElement = document.getElementById('currentYear');
  if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
  }

  // Header scroll effect (optional - add shadow on scroll)
  let lastScroll = 0;
  const header = document.querySelector('.header');
  
  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
  });
});

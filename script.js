// Image data array
const images = [
    // Nature (5)
    { id: 1, category: "nature", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Forest Path" },
    { id: 2, category: "nature", image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Misty Mountains" },
    { id: 3, category: "nature", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Mountain Lake" },
    { id: 4, category: "nature", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Beautiful Landscape" },
    { id: 5, category: "nature", image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "National Park" },
    
    // Animals (5)
    { id: 6, category: "animals", image: "https://images.pexels.com/photos/792381/pexels-photo-792381.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Tiger Resting" },
    { id: 7, category: "animals", image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Cute Dog" },
    { id: 8, category: "animals", image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Red Fox" },
    { id: 9, category: "animals", image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Curious Cat" },
    { id: 10, category: "animals", image: "https://images.unsplash.com/photo-1555169062-013468b47731?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Colorful Parrot" },

    // Technology (5)
    { id: 11, category: "technology", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Circuit Board" },
    { id: 12, category: "technology", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Coding Setup" },
    { id: 13, category: "technology", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Data Matrix" },
    { id: 14, category: "technology", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Cyber Security" },
    { id: 15, category: "technology", image: "https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Modern Gadgets" },

    // Travel (5)
    { id: 16, category: "travel", image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Wanderlust" },
    { id: 17, category: "travel", image: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Mountain Trip" },
    { id: 18, category: "travel", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Beach Vacation" },
    { id: 19, category: "travel", image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Boat Journey" },
    { id: 20, category: "travel", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Road Trip" }
];

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.getElementById('close-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let currentImageIndex = 0;
let currentFilteredImages = [];

// Initialize Gallery
function initGallery() {
    // Show loading spinner briefly to simulate data fetching
    setTimeout(() => {
        loadImages('all');
    }, 500);
}

// Load Images into Grid
function loadImages(filter = 'all') {
    galleryGrid.innerHTML = '';
    
    currentFilteredImages = filter === 'all' 
        ? images 
        : images.filter(img => img.category === filter);

    if (currentFilteredImages.length === 0) {
        galleryGrid.innerHTML = '<p>No images found.</p>';
        return;
    }

    currentFilteredImages.forEach((image, index) => {
        const item = document.createElement('div');
        item.classList.add('gallery-item');
        // Add animation delay for staggered effect
        item.style.animationDelay = `${index * 0.05}s`;
        
        item.innerHTML = `
            <div class="image-container">
                <img src="${image.image}" alt="${image.title}" loading="lazy">
                <button class="delete-btn" title="Delete Image"><i class="fas fa-trash"></i></button>
                <div class="image-overlay">
                    <i class="fas fa-search-plus"></i>
                </div>
            </div>
            <div class="item-info">
                <h3>${image.title}</h3>
                <span>${image.category.charAt(0).toUpperCase() + image.category.slice(1)}</span>
            </div>
        `;
        
        // Handle delete click
        const deleteBtn = item.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent opening lightbox
            if(confirm('Are you sure you want to delete this image?')) {
                const mainIndex = images.findIndex(img => img.id === image.id);
                if (mainIndex > -1) {
                    images.splice(mainIndex, 1);
                    const activeFilterBtn = document.querySelector('.filter-btn.active');
                    const currentFilter = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
                    loadImages(currentFilter);
                }
            }
        });
        
        // Add click event for lightbox
        item.addEventListener('click', () => openLightbox(index));
        
        galleryGrid.appendChild(item);
    });
}

// Filter Functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        loadImages(filterValue);
    });
});

// Lightbox Functionality
function openLightbox(index) {
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Disable background scroll
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // Enable background scroll
}

function updateLightboxImage() {
    const imageObj = currentFilteredImages[currentImageIndex];
    lightboxImg.src = imageObj.image;
    lightboxImg.alt = imageObj.title;
    lightboxCaption.textContent = imageObj.title;
}

function showNextImage() {
    currentImageIndex++;
    if (currentImageIndex >= currentFilteredImages.length) {
        currentImageIndex = 0; // Loop back to first
    }
    updateLightboxImage();
}

function showPrevImage() {
    currentImageIndex--;
    if (currentImageIndex < 0) {
        currentImageIndex = currentFilteredImages.length - 1; // Loop back to last
    }
    updateLightboxImage();
}

// Event Listeners for Lightbox
closeBtn.addEventListener('click', closeLightbox);
nextBtn.addEventListener('click', showNextImage);
prevBtn.addEventListener('click', showPrevImage);

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
        closeLightbox();
    }
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
});

// Image Upload Functionality
const imageUpload = document.getElementById('image-upload');
imageUpload.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const dataUrl = event.target.result;
            const title = prompt("Enter a title for your image:", "My Upload") || "My Upload";
            let category = prompt("Enter category (nature, animals, technology, travel):", "nature");
            
            // Normalize category
            category = category ? category.toLowerCase().trim() : "nature";
            const validCategories = ["nature", "animals", "technology", "travel"];
            if (!validCategories.includes(category)) {
                category = "nature"; // fallback
            }
            
            const newImage = {
                id: images.length + 1,
                category: category,
                image: dataUrl,
                title: title
            };
            
            images.unshift(newImage); // Add to the top of the gallery
            
            // Re-render gallery based on current filter
            const activeFilterBtn = document.querySelector('.filter-btn.active');
            const currentFilter = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
            
            if (currentFilter === 'all' || currentFilter === category) {
                loadImages(currentFilter);
            } else {
                // Switch to 'all' filter if the uploaded image doesn't match the current category
                document.querySelector('[data-filter="all"]').click();
            }
            
            // Reset input
            imageUpload.value = '';
        };
        reader.readAsDataURL(file);
    }
});

// Start the application
initGallery();

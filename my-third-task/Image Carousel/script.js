const images = [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwhiYYvhaeyCQE2qpv7BA0szEiO1fRr_7Qhg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8nvj8QONHX4dG6UET0QrwUjg7HIYadwpsWA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs_mA4kVz7tMX_Lw5GDlSzcOlyy8NAdLY8eA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU16JYs6w_xBSJTRw3uOnJ_tTO3LAFnRhIFw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7RSzBp2oZChfPDxmRovtHzTIpTQcBIvwRmQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-OtBColyLJj6IZ5pB9c7yEK84eV4UdGkDvQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8xDV0efCwKGNpkfzBE7NJTHhPFkNQiU_fOQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUximTR226PmQjuC6DTiqEPC2EsDz_mosjKA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF4PXqrZzE1qvKTf53rpxwAr21bwmiZXoVpw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ-n-A4NOuG8Z5KEmYpKkQOsJa9L2bep0plw&s'
];

let currentImageIndex = 0;
const carouselImg = document.getElementById('carousel-img');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const downloadBtn = document.getElementById('downloadBtn');


// Function to update the image source
function updateImage() {
    carouselImg.src = images[currentImageIndex];
}

// Event listener for the "Next" button
nextBtn.addEventListener('click', () => {
    currentImageIndex++;
    if (currentImageIndex >= images.length) {
        currentImageIndex = 0; // Loop back to the first image
    }
    updateImage();
});

// Event listener for the "Previous" button
prevBtn.addEventListener('click', () => {
    currentImageIndex--;
    if (currentImageIndex < 0) {
        currentImageIndex = images.length - 1; // Loop back to the last image
    }
    updateImage();
});

// Initial load
updateImage();
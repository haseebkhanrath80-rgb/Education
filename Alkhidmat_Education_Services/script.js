// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Service Calculator
const checkboxes = document.querySelectorAll('.service-checkbox');
const totalDisplay = document.getElementById('selection-total');
const cartTotalElement = document.getElementById('cart-total');
const cartQtyElement = document.getElementById('cart-qty');

function updateTotal() {
    let total = 0;
    let count = 0;
    
    checkboxes.forEach(box => {
        if (box.checked) {
            total += parseInt(box.value);
            count++;
        }
    });

    const formattedTotal = total.toLocaleString();

    if (totalDisplay) totalDisplay.textContent = formattedTotal;
    if (cartTotalElement) cartTotalElement.textContent = formattedTotal;
    if (cartQtyElement) cartQtyElement.textContent = count;
}

checkboxes.forEach(box => {
    box.addEventListener('change', updateTotal);
});

// Add to Cart Animation (Mock)
window.addToCart = function() {
    const btn = document.querySelector('button[onclick="addToCart()"]');
    const originalText = btn.innerText;
    
    btn.innerText = "Added to Cart!";
    btn.classList.add('bg-green-600');
    
    setTimeout(() => {
        btn.innerText = originalText;
        btn.classList.remove('bg-green-600');
    }, 2000);
}

// Number Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200; // The lower the slower

const animateCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText.replace(/,/g, ''); // Remove commas if any
            
            // Lower inc to slow and higher to slow
            const inc = target / speed;

            if (count < target) {
                // Add inc to count and output in counter
                counter.innerText = Math.ceil(count + inc);
                // Call function every ms
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target.toLocaleString();
            }
        };

        updateCount();
    });
};

// Intersection Observer for Counters
const statsSection = document.querySelector('.counter');
if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) {
            animateCounters();
            observer.disconnect();
        }
    });
    
    // Find the section containing counters
    const section = statsSection.closest('section');
    if(section) observer.observe(section);
}

// Simple Slider (Optional enhancement if Swiper not used)
// We are using CSS Scroll Snap for simplicity in the HTML, so JS isn't strictly needed for basic sliding.

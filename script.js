// Buy Now Function
function buyNow(product, quantity, price) {
    const modal = document.getElementById('paymentModal');
    const orderDetails = document.getElementById('orderDetails');
    
    orderDetails.innerHTML = `
        <p><strong>Product:</strong> ${quantity} ${product}</p>
        <p><strong>Price:</strong> ₹${price}</p>
        <p><strong>You Save:</strong> ₹${calculateDiscount(product, quantity, price)}</p>
    `;
    
    modal.style.display = 'block';
}

// Calculate Discount
function calculateDiscount(product, quantity, price) {
    const originalPrices = {
        'Diamonds': {'100': 100, '310': 310, '520': 520, '1060': 1060},
        'UC': {'60': 90, '300': 450},
        'CC': {'1000': 80, '5000': 350}
    };
    
    if (originalPrices[product] && originalPrices[product][quantity]) {
        return originalPrices[product][quantity] - price;
    }
    return 0;
}

// Process Payment
function processPayment(method) {
    const methods = {
        'gpay': 'Google Pay',
        'phonepe': 'PhonePe',
        'paytm': 'Paytm',
        'bank': 'Bank Transfer'
    };
    
    alert(`Redirecting to ${methods[method]} for payment...\n\nIn production, integrate actual payment gateway here.`);
    
    // Close modal after payment simulation
    setTimeout(() => {
        document.getElementById('paymentModal').style.display = 'none';
        alert('Payment Successful! Your order will be delivered instantly.');
    }, 2000);
}

// Close Modal
document.querySelector('.close').addEventListener('click', function() {
    document.getElementById('paymentModal').style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('paymentModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
});

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'linear-gradient(135deg, #5a67d8 0%, #6b46a1 100%)';
        navbar.style.padding = '0.5rem 0';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        navbar.style.padding = '1rem 0';
    }
});
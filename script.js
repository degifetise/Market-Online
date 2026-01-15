
        // Sample product data
        const products = [
            {
                id: 1,
                name: "Wireless Headphones",
                price: 200,
                image: "img/headphone1.jpg",
                video: "img/headphone11.mp4",
                description: "Experience immersive sound with these premium wireless headphones featuring active noise cancellation, 30-hour battery life, and premium comfort for all-day wear.",
                longDescription: "<p>These wireless noise-canceling headphones deliver <strong>studio-quality audio</strong> with deep bass and clear highs. The comfortable memory-foam earcups and lightweight construction make them ideal for long listening sessions. Built-in microphones support crystal-clear calls and voice assistant commands.</p><p><strong>Why Choose These Headphones?</strong></p><ul><li>Experience unparalleled sound isolation and comfort</li><li>Perfect for travel, work, or leisure</li><li>Advanced noise cancellation technology</li></ul>",
                specs: [
                    "Active Noise Cancellation (ANC)",
                    "Up to 30 hours battery life",
                    "Bluetooth 5.2",
                    "Fast charge: 10 min = 5 hours playback",
                    "Includes: Charging cable, Carry case"
                ],
                rating: 4.5
            },
            {
                id: 2,
                name: "iphone 16 Pro Max",
                price: 1000,
                image: "img/iphone.jpg",
                video: "img/iphone2.mp4",
                description: "The latest flagship smartphone with a 6.7-inch Super Retina XDR display, A15 Bionic chip, and professional-grade camera system for stunning photos and videos.",
                longDescription: "<p>Featuring <strong>industry-leading performance</strong> and a pro-grade camera system, this smartphone captures stunning photos and 4K video. The durable glass and aluminum frame, plus advanced thermal design, make it both premium and robust for everyday use.</p><p><strong>Camera Highlights:</strong></p><ul><li>12MP triple-lens system</li><li>Night mode and ProRAW</li><li>Cinematic video stabilization</li></ul>",
                specs: [
                    "6.7-inch Super Retina XDR display",
                    "A15 Bionic chip",
                    "Pro camera system: 12MP triple-lens",
                    "Storage options: 128/256/512GB",
                    "IP68 water and dust resistance"
                ],
                rating: 4.8
            },
            {
                id: 3,
                name: "Smart Watch Series 5",
                price: 50,
                image: "img/smart.jpg",
                video: "img/s.mp4",
                description: "Stay connected and track your fitness with this advanced smartwatch featuring heart rate monitoring, GPS, blood oxygen sensor, and always-on retina display.",
                longDescription: "<p>This smartwatch helps you monitor health metrics and stay connected on the go. With <strong>built-in GPS</strong> and robust fitness tracking, it supports multiple sports modes and provides actionable insights through the companion app.</p><p><strong>Health Features:</strong></p><ul><li>Heart rate and blood oxygen monitoring</li><li>ECG and fall detection</li><li>Sleep tracking and activity goals</li></ul>",
                specs: [
                    "Heart rate monitoring",
                    "Built-in GPS",
                    "Blood oxygen (SpO2) sensor",
                    "Water resistant up to 50m",
                    "Battery life: up to 36 hours"
                ],
                rating: 4.3
            },
            {
                id: 4,
                name: "Gaming Laptop Pro",
                price: 1500,
                image: "img/laptop.jpg",
                video: "img/laptop4.mp4",
                description: "Powerful gaming laptop with RTX 3070 graphics, 16GB RAM, 1TB SSD, and a 144Hz refresh rate display for the ultimate gaming experience.",
                longDescription: "<p>Designed for <strong>demanding games and creative workloads</strong>, this laptop combines a high-refresh display with desktop-class graphics and fast storage. It includes advanced cooling and customizable RGB keyboard options.</p><p><strong>Performance Specs:</strong></p><ul><li>NVIDIA RTX 3070 for smooth gaming</li><li>144Hz IPS display for fluid visuals</li><li>Up to 16GB RAM and 1TB SSD</li></ul>",
                specs: [
                    "NVIDIA RTX 3070 GPU",
                    "16GB DDR4 RAM",
                    "1TB NVMe SSD",
                    "15.6\" 144Hz IPS display",
                    "RGB backlit keyboard"
                ],
                rating: 4.7
            },
            {
                id: 5,
                name: "4K Ultra HD Smart TV",
                price: 1000,
                image: "img/tv.jpg",
                video: "img/tv.mp4",
                description: "55-inch 4K Ultra HD Smart TV with HDR, Dolby Vision, and built-in streaming apps for a cinematic viewing experience at home.",
                longDescription: "<p>Enjoy <strong>cinematic picture quality</strong> with support for Dolby Vision and HDR10+. The smart platform includes popular streaming apps and smooth motion handling for fast-moving scenes.</p><p><strong>Smart Features:</strong></p><ul><li>Voice control with Alexa and Google Assistant</li><li>Built-in apps for Netflix, YouTube, etc.</li><li>4K UHD resolution with vibrant colors</li></ul>",
                specs: [
                    "55-inch 4K UHD panel",
                    "HDR10+ and Dolby Vision",
                    "Built-in streaming apps",
                    "Multiple HDMI 2.1 inputs",
                    "Voice assistant support"
                ],
                rating: 4.6
            },
            {
                id: 6,
                name: "Tablet Pro 11-inch",
                price: 1200,
                image: "img/tablet.jpg",
                video: "img/tablet.mp4",
                description: "Lightweight 11-inch tablet with a high-resolution display, long battery life, and support for stylus input for productivity and creativity on the go.",
                longDescription: "<p>This tablet features a <strong>vibrant Retina display</strong> and powerful A12 Bionic chip for smooth multitasking. The stylus support allows for precise drawing and note-taking, making it ideal for students and professionals alike.</p><p><strong>Key Benefits:</strong></p><ul><li>Lightweight and portable design</li><li>All-day battery life</li><li>Versatile for work and entertainment</li></ul>",
                specs: [
                    "11-inch Retina display",
                    "A12 Bionic chip",
                    "Up to 10 hours battery life",
                    "Supports stylus input",
                    "64GB storage"
                ],
                rating: 4.4
            }
            
        ];

        // Sample reviews data
        const sampleReviews = [
            {
                id: 1,
                name: "Alex Johnson",
                rating: 5,
                date: "2023-10-15",
                text: "Absolutely love this product! The sound quality is incredible and the noise cancellation works perfectly on my daily commute.",
                avatar: "https://randomuser.me/api/portraits/men/32.jpg"
            },
            {
                id: 2,
                name: "Maria Garcia",
                rating: 4,
                date: "2023-10-10",
                text: "Great product overall. The battery life is as advertised and they're very comfortable to wear for extended periods.",
                avatar: "https://randomuser.me/api/portraits/women/44.jpg"
            },
            {
                id: 3,
                name: "David Chen",
                rating: 5,
                date: "2023-10-05",
                text: "Worth every penny! The sound is crystal clear and the build quality is excellent. Would definitely recommend to anyone looking for premium headphones.",
                avatar: "https://randomuser.me/api/portraits/men/67.jpg"
            }
        ];

        // Cart data
        let cart = [];
        let currentProductId = null;
        let reviews = [...sampleReviews];

        // DOM Elements
        const productsGrid = document.getElementById('products-grid');
        const productDetailsPage = document.getElementById('product-details-page');
        const viewDetailsLink = document.getElementById('view-details-link');
        const cartIcon = document.getElementById('cart-icon');
        const cartModal = document.getElementById('cart-modal');
        const closeCart = document.getElementById('close-cart');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotalPrice = document.getElementById('cart-total-price');
        const cartCount = document.querySelector('.cart-count');
        const reviewForm = document.getElementById('review-form');
        const reviewsList = document.getElementById('reviews-list');
        const starRating = document.getElementById('star-rating');
        const ratingValue = document.getElementById('rating-value');

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            renderProducts();
            renderReviews();
            setupEventListeners();
        });

        // Render products on the homepage
        function renderProducts() {
            productsGrid.innerHTML = '';
            
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                
                // Generate star rating HTML
                let starsHtml = '';
                const fullStars = Math.floor(product.rating);
                const hasHalfStar = product.rating % 1 >= 0.5;
                
                for (let i = 0; i < 5; i++) {
                    if (i < fullStars) {
                        starsHtml += '<i class="fas fa-star"></i>';
                    } else if (i === fullStars && hasHalfStar) {
                        starsHtml += '<i class="fas fa-star-half-alt"></i>';
                    } else {
                        starsHtml += '<i class="far fa-star"></i>';
                    }
                }
                
                productCard.innerHTML = `
                    <img src="${product.image}" alt="${product.name}" class="product-img">
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <div class="product-price">$${product.price.toFixed(2)}</div>
                        <div class="product-rating">
                            ${starsHtml} <span>(${product.rating})</span>
                        </div>
                        <button class="btn view-details-btn" data-id="${product.id}">View Details</button>
                    </div>
                `;
                
                productsGrid.appendChild(productCard);
            });
        }

        // Render reviews on product details page
        function renderReviews() {
            reviewsList.innerHTML = '';
            
            reviews.forEach(review => {
                const reviewCard = document.createElement('div');
                reviewCard.className = 'review-card';
                
                // Generate star rating HTML
                let starsHtml = '';
                for (let i = 0; i < 5; i++) {
                    if (i < review.rating) {
                        starsHtml += '<i class="fas fa-star"></i>';
                    } else {
                        starsHtml += '<i class="far fa-star"></i>';
                    }
                }
                
                reviewCard.innerHTML = `
                    <div class="review-header">
                        <img src="${review.avatar}" alt="${review.name}" class="reviewer-img">
                        <div class="reviewer-info">
                            <h4>${review.name}</h4>
                            <div class="review-date">${review.date}</div>
                        </div>
                    </div>
                    <div class="review-rating">
                        ${starsHtml}
                    </div>
                    <p class="review-text">${review.text}</p>
                `;
                
                reviewsList.appendChild(reviewCard);
            });
        }

        // Show product details page
        function showProductDetails(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            
            currentProductId = productId;
            
            // Update product details
            document.getElementById('detail-product-title').textContent = product.name;
            document.getElementById('detail-product-price').textContent = `$${product.price.toFixed(2)}`;
            document.getElementById('detail-product-img').src = product.image;
            document.getElementById('detail-product-video').src = product.video;
            document.getElementById('detail-product-description').textContent = product.description;

            // Populate extended description and specs at bottom
            const longDescEl = document.getElementById('detail-product-long-description');
            const specsEl = document.getElementById('detail-product-specs');
            if(longDescEl) longDescEl.innerHTML = product.longDescription || product.description || '';
            if(specsEl){
                specsEl.innerHTML = '';
                if(product.specs && product.specs.length){
                    product.specs.forEach(s => {
                        const li = document.createElement('li');
                        li.innerHTML = s;
                        specsEl.appendChild(li);
                    });
                } else {
                    specsEl.innerHTML = '<li>No specifications available.</li>';
                }
            }
            
            // Hide products grid and show product details page
            document.getElementById('products').style.display = 'none';
            document.querySelector('.hero').style.display = 'none';
            document.getElementById('about').style.display = 'none';
            productDetailsPage.style.display = 'block';
            
            // Scroll to top
            window.scrollTo({top: 0, behavior: 'smooth'});
            
            // Update URL
            history.pushState(null, '', `#product-${productId}`);
        }

        // Show homepage
        function showHomepage() {
            document.getElementById('products').style.display = 'block';
            document.querySelector('.hero').style.display = 'block';
            document.getElementById('about').style.display = 'block';
            productDetailsPage.style.display = 'none';
            
            // Update URL
            history.pushState(null, '', window.location.pathname);
        }

        // Add product to cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            
            // Check if product already in cart
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                });
            }
            
            updateCartUI();
            
            // Show confirmation
            alert(`${product.name} added to cart!`);
        }

        // Update cart UI
        function updateCartUI() {
            // Update cart count
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
            
            // Update cart items in modal
            cartItemsContainer.innerHTML = '';
            
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p style="text-align: center; color: #777;">Your cart is empty</p>';
                cartTotalPrice.textContent = '$0.00';
                return;
            }
            
            let totalPrice = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                totalPrice += itemTotal;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity}</div>
                        <div style="margin-top: 10px;">
                            <button class="btn" style="padding: 5px 10px; font-size: 14px;" data-id="${item.id}" data-action="decrease">-</button>
                            <span style="margin: 0 10px;">${item.quantity}</span>
                            <button class="btn" style="padding: 5px 10px; font-size: 14px;" data-id="${item.id}" data-action="increase">+</button>
                            <button class="btn" style="padding: 5px 10px; font-size: 14px; margin-left: 10px; background-color: #dc3545;" data-id="${item.id}" data-action="remove">Remove</button>
                        </div>
                    </div>
                `;
                
                cartItemsContainer.appendChild(cartItem);
            });
            
            cartTotalPrice.textContent = `$${totalPrice.toFixed(2)}`;
        }

        // Setup event listeners
        function setupEventListeners() {
            // View details button clicks
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('view-details-btn')) {
                    const productId = parseInt(e.target.getAttribute('data-id'));
                    showProductDetails(productId);
                }
                
                // Add to cart button on details page
                if (e.target.id === 'add-to-cart-detail') {
                    addToCart(currentProductId);
                }
                
                // Buy now button
                if (e.target.id === 'buy-now') {
                    addToCart(currentProductId);
                    cartModal.classList.add('active');
                }
                
                // Cart icon click
                if (e.target.closest('#cart-icon')) {
                    cartModal.classList.add('active');
                }
                
                // Close cart button
                if (e.target.id === 'close-cart') {
                    cartModal.classList.remove('active');
                }
                
                // Cart item actions (increase, decrease, remove)
                if (e.target.hasAttribute('data-action')) {
                    const productId = parseInt(e.target.getAttribute('data-id'));
                    const action = e.target.getAttribute('data-action');
                    
                    const itemIndex = cart.findIndex(item => item.id === productId);
                    
                    if (itemIndex !== -1) {
                        if (action === 'increase') {
                            cart[itemIndex].quantity += 1;
                        } else if (action === 'decrease') {
                            cart[itemIndex].quantity -= 1;
                            if (cart[itemIndex].quantity <= 0) {
                                cart.splice(itemIndex, 1);
                            }
                        } else if (action === 'remove') {
                            cart.splice(itemIndex, 1);
                        }
                        
                        updateCartUI();
                    }
                }
            });
            
            // Close cart when clicking outside
            document.addEventListener('click', function(e) {
                if (cartModal.classList.contains('active') && 
                    !cartModal.contains(e.target) && 
                    !e.target.closest('#cart-icon')) {
                    cartModal.classList.remove('active');
                }
            });
            
            // Star rating interaction
            const stars = starRating.querySelectorAll('i');
            stars.forEach(star => {
                star.addEventListener('mouseover', function() {
                    const rating = parseInt(this.getAttribute('data-rating'));
                    highlightStars(rating);
                });
                
                star.addEventListener('click', function() {
                    const rating = parseInt(this.getAttribute('data-rating'));
                    ratingValue.value = rating;
                    highlightStars(rating);
                });
            });
            
            starRating.addEventListener('mouseleave', function() {
                const currentRating = parseInt(ratingValue.value);
                highlightStars(currentRating);
            });
            
            // Review form submission
            reviewForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = document.getElementById('reviewer-name').value;
                const rating = parseInt(ratingValue.value);
                const text = document.getElementById('review-text').value;
                
                if (rating === 0) {
                    alert('Please select a rating');
                    return;
                }
                
                // Add new review
                const newReview = {
                    id: reviews.length + 1,
                    name: name,
                    rating: rating,
                    date: new Date().toISOString().split('T')[0],
                    text: text,
                    avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 70)}.jpg`
                };
                
                reviews.unshift(newReview); // Add to beginning
                renderReviews();
                
                // Reset form
                reviewForm.reset();
                ratingValue.value = 0;
                highlightStars(0);
                
                alert('Thank you for your review!');
            });
            
            // Navigation links
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', function(e) {
                    // Remove active class from all links
                    document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
                    
                    // Add active class to clicked link
                    this.classList.add('active');
                    
                    // If Home link is clicked, show homepage
                    if (this.textContent === 'Home' || this.getAttribute('href') === '#') {
                        e.preventDefault();
                        showHomepage();
                    }
                });
            });
            
            // View details link in navigation
            viewDetailsLink.addEventListener('click', function(e) {
                e.preventDefault();
                // Show details for the first product by default
                showProductDetails(1);
            });
            
            // Handle browser back/forward buttons
            window.addEventListener('popstate', function() {
                if (window.location.hash.startsWith('#product-')) {
                    const productId = parseInt(window.location.hash.replace('#product-', ''));
                    showProductDetails(productId);
                } else {
                    showHomepage();
                }
            });
        }

        // Highlight stars based on rating
        function highlightStars(rating) {
            const stars = starRating.querySelectorAll('i');
            stars.forEach(star => {
                const starRatingValue = parseInt(star.getAttribute('data-rating'));
                if (starRatingValue <= rating) {
                    star.classList.remove('far');
                    star.classList.add('fas', 'active');
                } else {
                    star.classList.remove('fas', 'active');
                    star.classList.add('far');
                }
            });
        }

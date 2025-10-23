const currentDate = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = currentDate.toLocaleDateString('en-US', options);

   
   
   
    const swiperEl = document.querySelector("swiper-container");
    Object.assign(swiperEl, {
      slidesPerView: 2,
      spaceBetween: 20,
      loop: true,
      autoplay: {
          delay: 2500,
          disableOnInteraction: false,
      },
      navigation: false,
      pagination: false,
      breakpoints: {
          576: {
              slidesPerView: 3,
              spaceBetween: 20,
          },
          768: {
              slidesPerView: 4,
              spaceBetween: 30,
          },
          1024: {
              slidesPerView: 5,
              spaceBetween: 40,
          },
      },
    });
    swiperEl.initialize();
   
   
   
   
   
   
    // Add this JavaScript code to make the countdown timer work
    document.addEventListener('DOMContentLoaded', function() {
        // Set the date we're counting down to (1 week from now)
        const countDownDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).getTime();

        // Update the countdown every 1 second
        const x = setInterval(function() {
            // Get today's date and time
            const now = new Date().getTime();

            // Find the distance between now and the countdown date
            const distance = countDownDate - now;

            // Time calculations for days, hours, minutes and seconds
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Display the result
            document.getElementById("days").innerHTML = days.toString().padStart(2, '0');
            document.getElementById("hours").innerHTML = hours.toString().padStart(2, '0');
            document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, '0');
            document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, '0');

            // If the countdown is finished, write some text
            if (distance < 0) {
                clearInterval(x);
                document.querySelector(".countdown-timer").innerHTML = "EXPIRED";
            }
        }, 1000);
    });

    // Cart Dropdown Functionality
    document.addEventListener('DOMContentLoaded', function() {
        const cartIcon = document.querySelector('.icon-link .fa-shopping-cart').parentElement;
        const cartDropdown = document.querySelector('.cart-dropdown');
        
        // Toggle cart dropdown
        cartIcon.addEventListener('click', function(e) {
            e.preventDefault();
            cartDropdown.classList.toggle('show');
        });

        // Close cart dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!cartIcon.contains(e.target) && !cartDropdown.contains(e.target)) {
                cartDropdown.classList.remove('show');
            }
        });

        // Quantity buttons functionality
        const quantityInputs = document.querySelectorAll('.quantity input');
        quantityInputs.forEach(input => {
            const minusBtn = input.previousElementSibling;
            const plusBtn = input.nextElementSibling;

            minusBtn.addEventListener('click', () => {
                if (input.value > 1) {
                    input.value = parseInt(input.value) - 1;
                }
            });

            plusBtn.addEventListener('click', () => {
                input.value = parseInt(input.value) + 1;
            });
        });

        // Remove item functionality
        const removeButtons = document.querySelectorAll('.remove-item');
        removeButtons.forEach(button => {
            button.addEventListener('click', () => {
                button.closest('.cart-item').remove();
            });
        });
    });

    document.addEventListener('DOMContentLoaded', function() {
        const unifiedAuthBtn = document.getElementById('unifiedAuthBtn');
        const unifiedAuthDropdown = document.getElementById('unifiedAuthDropdown');
        const authOptions = document.getElementById('authOptions');
        const userMenu = document.getElementById('userMenu');

        // Check if user is logged in (simulate with localStorage)
        let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

        function updateAuthUI() {
            if (isLoggedIn) {
                authOptions.style.display = 'none';
                userMenu.style.display = 'block';
                unifiedAuthBtn.classList.add('logged-in');
            } else {
                authOptions.style.display = 'block';
                userMenu.style.display = 'none';
                unifiedAuthBtn.classList.remove('logged-in');
            }
        }

        updateAuthUI(); // Initial update

        // Toggle dropdown when clicking unified auth button
        unifiedAuthBtn.addEventListener('click', function(e) {
            e.preventDefault();
            unifiedAuthDropdown.classList.toggle('show');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!unifiedAuthBtn.contains(e.target) && !unifiedAuthDropdown.contains(e.target)) {
                unifiedAuthDropdown.classList.remove('show');
            }
        });

        // Handle Sign In modal form submission
        const signinForm = document.querySelector('#signinModal form');
        signinForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulate login
            isLoggedIn = true;
            localStorage.setItem('isLoggedIn', 'true');
            updateAuthUI();
            // Close modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('signinModal'));
            modal.hide();
            unifiedAuthDropdown.classList.remove('show');
        });

        // Handle Sign Up modal form submission
        const signupForm = document.querySelector('#signupModal form');
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulate signup and login
            isLoggedIn = true;
            localStorage.setItem('isLoggedIn', 'true');
            updateAuthUI();
            // Close modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('signupModal'));
            modal.hide();
            unifiedAuthDropdown.classList.remove('show');
        });

        // Handle Sign Out - specifically target the Sign Out link in the Support section
        const signOutLink = document.querySelector('.account-link .fa-sign-out-alt').parentElement;
        if (signOutLink) {
            signOutLink.addEventListener('click', function(e) {
                e.preventDefault();
                isLoggedIn = false;
                localStorage.removeItem('isLoggedIn');
                updateAuthUI();
                unifiedAuthDropdown.classList.remove('show');
            });
        }
    });

    // Show/hide button based on scroll position
    window.onscroll = function() {
        const button = document.getElementById("backToTop");
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            button.style.display = "block";
        } else {
            button.style.display = "none";
        }
    };

    // Scroll to top when button is clicked
    document.getElementById("backToTop").onclick = function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    window.addEventListener('load', function() {
        const loader = document.querySelector('.plorixa-loader');
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1000); // Shows loader for at least 1 second
    });

    
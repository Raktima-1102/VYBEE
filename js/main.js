
/* =====================================================
   VYBEE — COMPLETE EVENT BOOKING PLATFORM
   Frontend demo using localStorage
===================================================== */


/* =====================================================
   1. EVENT DATA
===================================================== */

const events = [
    { id: 1, name: "Neon Music Festival", category: "Music", date: "12 December 2026", location: "Bengaluru", price: 999, image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800" },
    { id: 2, name: "Tech Innovation Summit", category: "Technology", date: "18 December 2026", location: "Bengaluru", price: 1499, image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800" },
    { id: 3, name: "Creative Art Exhibition", category: "Arts & Culture", date: "22 December 2026", location: "Bengaluru", price: 499, image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800" },
    { id: 4, name: "Bangalore Food Carnival", category: "Food", date: "26 December 2026", location: "Bengaluru", price: 599, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800" },
    { id: 5, name: "Indie Music Night", category: "Music", date: "28 December 2026", location: "Bengaluru", price: 799, image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800" },
    { id: 6, name: "Future of AI Conference", category: "Technology", date: "30 December 2026", location: "Bengaluru", price: 1299, image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800" },
    { id: 7, name: "Startup Founders Meetup", category: "Business", date: "15 December 2026", location: "Bengaluru", price: 699, image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800" },
    { id: 8, name: "Bangalore Sports Fest", category: "Sports", date: "20 December 2026", location: "Bengaluru", price: 899, image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800" },
    { id: 9, name: "Creative Design Workshop", category: "Workshops", date: "24 December 2026", location: "Bengaluru", price: 399, image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800" },
    { id: 10, name: "Mindful Living Experience", category: "Lifestyle", date: "31 December 2026", location: "Bengaluru", price: 549, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800" }
];


/* =====================================================
   2. STORAGE HELPERS
===================================================== */

function getStorage(key, fallback = null) {
    try {
        const value = localStorage.getItem(key);
        return value !== null ? JSON.parse(value) : fallback;
    } catch (error) {
        console.error("Storage read error:", error);
        return fallback;
    }
}

function setStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error("Storage write error:", error);
        alert("Your browser could not save this information. Please check your browser storage settings.");
        return false;
    }
}

function getCurrentUser() {
    return getStorage("vybeeCurrentUser");
}

function getWishlist() {
    return getStorage("vybeeWishlist", []);
}

function getBookings() {
    return getStorage("vybeeBookingHistory", []);
}

function formatPrice(amount) {
    return "₹" + Number(amount || 0).toLocaleString("en-IN");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function showFormMessage(element, message, type = "error") {
    if (!element) return;

    element.textContent = message;
    element.className = `form-message ${type}`;
    element.style.display = "block";
}


/* =====================================================
   3. DATE HELPERS
===================================================== */

function parseEventDate(dateText) {
    if (!dateText) return null;

    const parts = dateText.split(" ");

    const months = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    const monthIndex = months.indexOf(parts[1]);

    if (parts.length !== 3 || monthIndex === -1) {
        return null;
    }

    const parsedDate = new Date(
        Number(parts[2]),
        monthIndex,
        Number(parts[0])
    );

    return Number.isNaN(parsedDate.getTime()) ? null : parsedDate;
}


/* =====================================================
   4. WISHLIST FUNCTIONS
===================================================== */

function toggleWishlist(eventId) {
    const user = getCurrentUser();

    if (!user) {
        alert("Please log in to save events to your wishlist.");
        window.location.href = "login.html";
        return;
    }

    let wishlist = getWishlist();

    if (wishlist.includes(eventId)) {
        wishlist = wishlist.filter(id => id !== eventId);
    } else {
        wishlist.push(eventId);
    }

    setStorage("vybeeWishlist", wishlist);
    renderWishlist();

    document.querySelectorAll(`[data-wishlist="${eventId}"]`)
        .forEach(button => {
            const saved = wishlist.includes(eventId);
            button.classList.toggle("saved", saved);
            button.textContent = saved ? "♥ Saved" : "♡ Wishlist";
        });
}


/* =====================================================
   5. EVENT CARD DESIGN
===================================================== */

function createEventCard(event) {
    const eventDate = parseEventDate(event.date);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const daysLeft = eventDate
        ? Math.ceil((eventDate - today) / 86400000)
        : -1;

    let badge = "";

    if ([1, 2, 5].includes(event.id)) {
        badge = '<span class="event-badge trending-badge">🔥 TRENDING</span>';
    } else if ([3, 4, 6].includes(event.id)) {
        badge = '<span class="event-badge featured-badge">✦ FEATURED</span>';
    }

    let countdown = "";

    if (daysLeft > 0) {
        countdown = `<p class="event-countdown">⏳ ${daysLeft} days to go</p>`;
    } else if (daysLeft === 0) {
        countdown = '<p class="event-countdown today-countdown">Happening today!</p>';
    } else {
        countdown = '<p class="event-countdown past-countdown">Event date passed</p>';
    }

    const saved = getWishlist().includes(event.id);

    return `
        <article class="event-card upgraded-event-card">
            <div class="event-image-wrapper">
                <img src="${event.image}" alt="${escapeHTML(event.name)}" loading="lazy">
                ${badge}

                <button
                    type="button"
                    class="wishlist-btn ${saved ? "saved" : ""}"
                    data-wishlist="${event.id}"
                    onclick="toggleWishlist(${event.id})"
                    aria-label="Add ${escapeHTML(event.name)} to wishlist">
                    ${saved ? "♥ Saved" : "♡ Wishlist"}
                </button>
            </div>

            <div class="event-info">
                <span class="event-category">${escapeHTML(event.category.toUpperCase())}</span>
                <h3>${escapeHTML(event.name)}</h3>
                <p>📅 ${escapeHTML(event.date)}</p>
                <p>📍 ${escapeHTML(event.location)}</p>
                ${countdown}

                <div class="event-bottom">
                    <span class="event-price">${formatPrice(event.price)}</span>
                    <a href="event-details.html?id=${event.id}" class="event-link">View Details →</a>
                </div>
            </div>
        </article>
    `;
}


/* =====================================================
   6. HOMEPAGE EVENTS
===================================================== */

const featuredContainer = document.getElementById("featured-events");

if (featuredContainer) {
    featuredContainer.innerHTML = events.slice(0, 3).map(createEventCard).join("");
}

const upcomingContainer = document.getElementById("upcoming-events");

if (upcomingContainer) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingEvents = [...events]
        .filter(event => parseEventDate(event.date) >= today)
        .sort((a, b) => parseEventDate(a.date) - parseEventDate(b.date))
        .slice(0, 3);

    upcomingContainer.innerHTML = upcomingEvents.map(createEventCard).join("");
}


/* =====================================================
   7. EXPLORE EVENTS — SEARCH, FILTER AND SORT
===================================================== */

const allEventsContainer = document.getElementById("all-events");

if (allEventsContainer) {
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortFilter = document.getElementById("sortFilter");
    const eventCount = document.getElementById("eventCount");
    const noEvents = document.getElementById("noEvents");

    function filterEvents() {
        const searchText = searchInput?.value.toLowerCase().trim() || "";
        const selectedCategory = categoryFilter?.value.toLowerCase() || "all";
        const selectedSort = sortFilter?.value || "default";

        let filteredEvents = events.filter(event => {
            const searchableText = `${event.name} ${event.location} ${event.category}`.toLowerCase();

            return searchableText.includes(searchText) &&
                (selectedCategory === "all" || event.category.toLowerCase() === selectedCategory);
        });

        if (selectedSort === "price-low") filteredEvents.sort((a, b) => a.price - b.price);
        if (selectedSort === "price-high") filteredEvents.sort((a, b) => b.price - a.price);
        if (selectedSort === "date") filteredEvents.sort((a, b) => parseEventDate(a.date) - parseEventDate(b.date));
        if (selectedSort === "name") filteredEvents.sort((a, b) => a.name.localeCompare(b.name));

        allEventsContainer.innerHTML = filteredEvents.map(createEventCard).join("");

        if (eventCount) eventCount.textContent = `${filteredEvents.length} event(s) found`;
        if (noEvents) noEvents.hidden = filteredEvents.length !== 0;
    }

    searchInput?.addEventListener("input", filterEvents);
    categoryFilter?.addEventListener("change", filterEvents);
    sortFilter?.addEventListener("change", filterEvents);

    const requestedCategory = new URLSearchParams(window.location.search).get("category");

    if (requestedCategory && categoryFilter) {
        const matchingOption = [...categoryFilter.options].find(option =>
            option.value.toLowerCase() === requestedCategory.toLowerCase()
        );

        if (matchingOption) categoryFilter.value = matchingOption.value;
    }

    filterEvents();
}


/* =====================================================
   8. EVENT DETAILS PAGE
===================================================== */

const detailsContainer = document.getElementById("event-details");

if (detailsContainer) {
    const params = new URLSearchParams(window.location.search);
    const eventId = Number(params.get("id"));
    const selectedEvent = events.find(event => event.id === eventId);

    if (!selectedEvent) {
        detailsContainer.innerHTML = `
            <h2>Event not found</h2>
            <p>Please return to the events page and select an event.</p>
            <a href="events.html">Explore Events</a>
        `;
    } else {
        detailsContainer.innerHTML = `
            <div class="details-main">
                <img src="${selectedEvent.image}" alt="${escapeHTML(selectedEvent.name)}">

                <div class="details-content">
                    <span class="event-category">${escapeHTML(selectedEvent.category.toUpperCase())}</span>
                    <h1>${escapeHTML(selectedEvent.name)}</h1>
                    <p>📅 ${escapeHTML(selectedEvent.date)}</p>
                    <p>📍 ${escapeHTML(selectedEvent.location)}</p>

                    <h3>About This Event</h3>
                    <p>
                        Get ready for an unforgettable experience at
                        ${escapeHTML(selectedEvent.name)}! Discover something new,
                        connect with people, and enjoy an amazing event experience
                        with VYBEE.
                    </p>

                    <button type="button" class="wishlist-btn"
                        data-wishlist="${selectedEvent.id}"
                        onclick="toggleWishlist(${selectedEvent.id})">
                        ${getWishlist().includes(selectedEvent.id) ? "♥ Saved" : "♡ Wishlist"}
                    </button>
                </div>
            </div>

            <aside class="details-sidebar">
                <h2>Select Your Tickets</h2>

                <div class="ticket-option">
                    <div>
                        <strong>General Admission</strong>
                        <p>Choose your preferred number of tickets</p>
                    </div>

                    <select id="ticketQuantity" aria-label="Ticket quantity">
                        <option value="0">0</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                    </select>
                </div>

                <div class="ticket-total">
                    <span>Total</span>
                    <span id="ticketTotal">${formatPrice(0)}</span>
                </div>

                <button type="button" class="book-btn" id="bookNow">Choose Seats →</button>
                <p id="bookingMessage" class="details-message"></p>
            </aside>
        `;

        const ticketQuantity = document.getElementById("ticketQuantity");
        const ticketTotal = document.getElementById("ticketTotal");
        const bookNow = document.getElementById("bookNow");
        const bookingMessage = document.getElementById("bookingMessage");

        ticketQuantity.addEventListener("change", () => {
            ticketTotal.textContent = formatPrice(Number(ticketQuantity.value) * selectedEvent.price);
        });

        bookNow.addEventListener("click", () => {
            const quantity = Number(ticketQuantity.value);

            if (quantity === 0) {
                bookingMessage.textContent = "Please select at least one ticket.";
                return;
            }

            setStorage("vybeeBooking", {
                eventId: selectedEvent.id,
                eventName: selectedEvent.name,
                quantity,
                unitPrice: selectedEvent.price,
                total: quantity * selectedEvent.price,
                seats: []
            });

            window.location.href = "seat-selection.html";
        });
    }
}


/* =====================================================
   9. LOGIN AND SIGN UP
===================================================== */

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput = document.getElementById("signupName");
        const emailInput = document.getElementById("signupEmail");
        const passwordInput = document.getElementById("signupPassword");
        const signupMessage = document.getElementById("signupMessage");

        const name = nameInput?.value.trim() || "";
        const email = emailInput?.value.trim().toLowerCase() || "";
        const password = passwordInput?.value || "";

        if (!name || !email || !password) {
            showFormMessage(signupMessage, "Please fill in all the fields.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showFormMessage(signupMessage, "Please enter a valid email address.");
            return;
        }

        if (password.length < 6) {
            showFormMessage(signupMessage, "Your password must contain at least 6 characters.");
            return;
        }

        const users = getStorage("vybeeUsers", []);

        if (!Array.isArray(users)) {
            showFormMessage(signupMessage, "We couldn't read your saved accounts. Please refresh and try again.");
            return;
        }

        const existingUser = users.find(user =>
            user.email.toLowerCase() === email
        );

        if (existingUser) {
            showFormMessage(signupMessage, "An account with this email already exists. Please log in.");
            return;
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            phone: ""
        };

        users.push(newUser);

        if (!setStorage("vybeeUsers", users)) {
            showFormMessage(signupMessage, "Your account could not be saved. Please try again.");
            return;
        }

        const currentUser = {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            phone: ""
        };

        if (!setStorage("vybeeCurrentUser", currentUser)) {
            showFormMessage(signupMessage, "Your account was created, but we couldn't sign you in. Please log in.");
            return;
        }

        showFormMessage(signupMessage, "🎉 Your VYBEE account is ready! Taking you to the homepage...", "success");

        signupForm.reset();

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    });
}


const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const emailInput = document.getElementById("loginEmail");
        const passwordInput = document.getElementById("loginPassword");
        const loginMessage = document.getElementById("loginMessage");

        const email = emailInput?.value.trim().toLowerCase() || "";
        const password = passwordInput?.value || "";

        if (!email || !password) {
            showFormMessage(loginMessage, "Please enter your email and password.");
            return;
        }

        const users = getStorage("vybeeUsers", []);

        if (!Array.isArray(users) || users.length === 0) {
            showFormMessage(loginMessage, "No account found yet. Please create an account using Sign Up.");
            return;
        }

        const user = users.find(account =>
            account.email.toLowerCase() === email &&
            account.password === password
        );

        if (!user) {
            showFormMessage(loginMessage, "Incorrect email or password. Please check your details and try again.");
            return;
        }

        const currentUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone || ""
        };

        if (!setStorage("vybeeCurrentUser", currentUser)) {
            showFormMessage(loginMessage, "We couldn't complete your login. Please try again.");
            return;
        }

        showFormMessage(loginMessage, `Welcome back, ${user.name}! Redirecting to VYBEE...`, "success");

        loginForm.reset();

        setTimeout(() => {
            window.location.href = "index.html";
        }, 700);
    });
}


/* =====================================================
   10. LOGOUT
===================================================== */

function logoutUser() {
    localStorage.removeItem("vybeeCurrentUser");
    alert("You have been logged out.");
    window.location.href = "index.html";
}


/* =====================================================
   11. NAVIGATION USER STATUS
===================================================== */

function updateNavigation() {
    const user = getCurrentUser();

    document.querySelectorAll("[data-user-name]").forEach(element => {
        element.textContent = user ? user.name : "My Account";
    });

    document.querySelectorAll("[data-auth-link]").forEach(element => {
        if (user) {
            element.textContent = "Logout";
            element.href = "#";
            element.onclick = event => {
                event.preventDefault();
                logoutUser();
            };
        } else {
            element.textContent = "Login";
            element.href = "login.html";
            element.onclick = null;
        }
    });
}


/* =====================================================
   12. WISHLIST PAGE
===================================================== */

function renderWishlist() {
    const container = document.getElementById("wishlistContainer");
    if (!container) return;

    const wishlist = getWishlist();
    const savedEvents = events.filter(event => wishlist.includes(event.id));

    if (savedEvents.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h2>Your wishlist is waiting!</h2>
                <p>Save events you love and find them here.</p>
                <a href="events.html" class="primary-btn">Explore Events</a>
            </div>
        `;
        return;
    }

    container.innerHTML = savedEvents.map(createEventCard).join("");
}


/* =====================================================
   13. USER PROFILE PAGE
===================================================== */

const profileForm = document.getElementById("profileForm");

if (profileForm) {
    const user = getCurrentUser();

    if (!user) {
        window.location.href = "login.html";
    } else {
        const nameInput = document.getElementById("profileName");
        const emailInput = document.getElementById("profileEmail");
        const phoneInput = document.getElementById("profilePhone");

        if (nameInput) nameInput.value = user.name || "";
        if (emailInput) emailInput.value = user.email || "";
        if (phoneInput) phoneInput.value = user.phone || "";

        profileForm.addEventListener("submit", event => {
            event.preventDefault();

            const updatedUser = {
                ...user,
                name: nameInput.value.trim(),
                phone: phoneInput.value.trim()
            };

            if (!updatedUser.name) {
                alert("Please enter your name.");
                return;
            }

            if (!setStorage("vybeeCurrentUser", updatedUser)) return;

            const users = getStorage("vybeeUsers", []);
            const updatedUsers = users.map(account =>
                account.id === user.id
                    ? { ...account, name: updatedUser.name, phone: updatedUser.phone }
                    : account
            );

            setStorage("vybeeUsers", updatedUsers);

            alert("Your profile has been updated!");
            updateNavigation();
        });
    }
}


/* =====================================================
   14. SEAT SELECTION PAGE
===================================================== */

const seatGrid = document.getElementById("seatGrid");

if (seatGrid) {
    const booking = getStorage("vybeeBooking");

    if (!booking) {
        seatGrid.innerHTML = `
            <p>No event selected. Please choose an event first.</p>
            <a href="events.html">Explore Events</a>
        `;
    } else {
        const rows = ["A", "B", "C", "D", "E"];
        const seatsPerRow = 8;
        const bookedSeats = ["A3", "A4", "B5", "C2", "D6"];

        let selectedSeats = booking.seats || [];

        const info = document.getElementById("seatEventInfo");
        const selectedDisplay = document.getElementById("selectedSeats");
        const totalDisplay = document.getElementById("seatTotal");
        const continueButton = document.getElementById("continueToBooking");

        if (info) {
            info.innerHTML = `
                <h2>${escapeHTML(booking.eventName)}</h2>
                <p>${booking.quantity} ticket(s) selected</p>
                <p>Price per ticket: ${formatPrice(booking.unitPrice)}</p>
            `;
        }

        function updateSeatSummary() {
            if (selectedDisplay) {
                selectedDisplay.textContent = selectedSeats.length
                    ? selectedSeats.join(", ")
                    : "No seats selected";
            }

            if (totalDisplay) {
                totalDisplay.textContent = formatPrice(selectedSeats.length * booking.unitPrice);
            }
        }

        function renderSeats() {
            seatGrid.innerHTML = rows.map(row => `
                <div class="seat-row">
                    <span class="seat-row-label">${row}</span>
                    ${Array.from({ length: seatsPerRow }, (_, index) => {
                        const seat = row + (index + 1);
                        const isBooked = bookedSeats.includes(seat);
                        const isSelected = selectedSeats.includes(seat);

                        return `
                            <button
                                type="button"
                                class="seat ${isBooked ? "booked" : ""} ${isSelected ? "selected" : ""}"
                                data-seat="${seat}"
                                ${isBooked ? "disabled" : ""}
                                aria-label="Seat ${seat}">
                                ${index + 1}
                            </button>
                        `;
                    }).join("")}
                </div>
            `).join("");

            seatGrid.querySelectorAll("[data-seat]").forEach(button => {
                button.addEventListener("click", () => {
                    const seat = button.dataset.seat;

                    if (selectedSeats.includes(seat)) {
                        selectedSeats = selectedSeats.filter(item => item !== seat);
                    } else if (selectedSeats.length < booking.quantity) {
                        selectedSeats.push(seat);
                    } else {
                        alert(`You can select only ${booking.quantity} seat(s).`);
                        return;
                    }

                    updateSeatSummary();
                    renderSeats();
                });
            });

            updateSeatSummary();
        }

        continueButton?.addEventListener("click", () => {
            if (selectedSeats.length !== booking.quantity) {
                alert(`Please select exactly ${booking.quantity} seat(s).`);
                return;
            }

            booking.seats = selectedSeats;
            booking.total = selectedSeats.length * booking.unitPrice;

            setStorage("vybeeBooking", booking);
            window.location.href = "booking.html";
        });

        renderSeats();
    }
}


/* =====================================================
   15. BOOKING FORM
===================================================== */

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    const booking = getStorage("vybeeBooking");
    const user = getCurrentUser();
    const summary = document.getElementById("bookingSummary");

    if (!booking) {
        if (summary) {
            summary.innerHTML = `
                <p>No booking found.</p>
                <a href="events.html" class="event-link">Explore Events →</a>
            `;
        }

        const submitButton = bookingForm.querySelector("button[type='submit'], button");
        if (submitButton) submitButton.disabled = true;
    } else {
        if (summary) {
            summary.innerHTML = `
                <p><strong>${escapeHTML(booking.eventName)}</strong></p>
                <p>Tickets: ${booking.quantity}</p>
                <p>Seats: ${escapeHTML(booking.seats?.join(", ") || "Not selected")}</p>
                <p class="summary-total">Total: ${formatPrice(booking.total)}</p>
            `;
        }

        const nameInput = document.getElementById("fullName");
        const emailInput = document.getElementById("email");

        if (user) {
            if (nameInput) nameInput.value = user.name || "";
            if (emailInput) emailInput.value = user.email || "";
        }

        bookingForm.addEventListener("submit", event => {
            event.preventDefault();

            const phoneInput = document.getElementById("phone");

            const customer = {
                name: nameInput?.value.trim() || "",
                email: emailInput?.value.trim() || "",
                phone: phoneInput?.value.trim() || ""
            };

            if (!customer.name || !customer.email || !customer.phone) {
                alert("Please complete all customer details.");
                return;
            }

            setStorage("vybeeCustomer", customer);
            window.location.href = "checkout.html";
        });
    }
}


/* =====================================================
   16. COUPON SYSTEM
===================================================== */

const couponCodes = {
    "VYBEE10": 10,
    "WELCOME15": 15,
    "EVENT20": 20
};

function applyCoupon() {
    const input = document.getElementById("couponCode");
    const message = document.getElementById("couponMessage");
    const booking = getStorage("vybeeBooking");

    if (!input || !booking) return;

    const code = input.value.trim().toUpperCase();

    if (!couponCodes[code]) {
        if (message) message.textContent = "Invalid coupon code. Please try another.";
        return;
    }

    const discountPercent = couponCodes[code];
    const discount = Math.round(booking.total * discountPercent / 100);

    booking.coupon = code;
    booking.discountPercent = discountPercent;
    booking.discount = discount;
    booking.finalTotal = booking.total - discount;

    setStorage("vybeeBooking", booking);

    if (message) {
        message.textContent = `${code} applied! You saved ${formatPrice(discount)}.`;
    }

    updateCheckoutTotals();
}

function updateCheckoutTotals() {
    const booking = getStorage("vybeeBooking");
    if (!booking) return;

    const subtotal = document.getElementById("checkoutSubtotal");
    const discount = document.getElementById("discountAmount");
    const finalTotal = document.getElementById("finalTotal");

    if (subtotal) subtotal.textContent = formatPrice(booking.total);
    if (discount) discount.textContent = "-" + formatPrice(booking.discount || 0);
    if (finalTotal) finalTotal.textContent = formatPrice(booking.finalTotal ?? booking.total);
}


/* =====================================================
   17. CHECKOUT PAGE
===================================================== */

const payNowButton = document.getElementById("payNow");

if (payNowButton) {
    const booking = getStorage("vybeeBooking");
    const customer = getStorage("vybeeCustomer");

    const checkoutSummary = document.getElementById("checkoutSummary");
    const paymentMessage = document.getElementById("paymentMessage");

    if (!booking || !customer) {
        if (checkoutSummary) {
            checkoutSummary.innerHTML = `
                <p>Your booking information is missing.</p>
                <a href="events.html" class="event-link">Explore Events →</a>
            `;
        }

        payNowButton.disabled = true;
    } else {
        if (checkoutSummary) {
            checkoutSummary.innerHTML = `
                <p><strong>${escapeHTML(booking.eventName)}</strong></p>
                <p>Customer: ${escapeHTML(customer.name)}</p>
                <p>Tickets: ${booking.quantity}</p>
                <p>Seats: ${escapeHTML(booking.seats?.join(", ") || "Not selected")}</p>
                <p>Email: ${escapeHTML(customer.email)}</p>
            `;
        }

        updateCheckoutTotals();

        document.getElementById("applyCouponButton")?.addEventListener("click", applyCoupon);

        payNowButton.addEventListener("click", () => {
            const selectedPayment = document.querySelector('input[name="payment"]:checked');

            if (!selectedPayment) {
                if (paymentMessage) paymentMessage.textContent = "Please select a payment method.";
                return;
            }

            const completedBooking = {
                ...booking,
                customer,
                paymentMethod: selectedPayment.value,
                total: booking.finalTotal ?? booking.total,
                bookingReference: "VYB" + Date.now(),
                bookingDate: new Date().toLocaleDateString("en-IN"),
                status: "Confirmed"
            };

            setStorage("vybeeCompletedBooking", completedBooking);

            const history = getBookings();
            history.push(completedBooking);
            setStorage("vybeeBookingHistory", history);

            window.location.href = "confirmation.html";
        });
    }
}


/* =====================================================
   18. QR-STYLE TICKET PATTERN
===================================================== */

function createQRPattern(reference) {
    let seed = 0;

    for (const character of reference) {
        seed = (seed * 31 + character.charCodeAt(0)) >>> 0;
    }

    let cells = "";

    for (let row = 0; row < 21; row++) {
        for (let column = 0; column < 21; column++) {
            seed = (seed * 1664525 + 1013904223) >>> 0;

            const isFinderArea =
                (row < 7 && column < 7) ||
                (row < 7 && column > 13) ||
                (row > 13 && column < 7);

            let filled = seed % 2 === 0;

            if (isFinderArea) {
                const finderRow = row % 14;
                const finderColumn = column % 14;

                filled =
                    finderRow === 0 ||
                    finderRow === 6 ||
                    finderColumn === 0 ||
                    finderColumn === 6 ||
                    (finderRow >= 2 && finderRow <= 4 &&
                    finderColumn >= 2 && finderColumn <= 4);
            }

            cells += `<span class="${filled ? "qr-dark" : "qr-light"}"></span>`;
        }
    }

    return `<div class="qr-pattern" aria-label="Decorative QR-style ticket pattern">${cells}</div>`;
}


/* =====================================================
   19. BOOKING CONFIRMATION PAGE
===================================================== */

const confirmationContent = document.getElementById("confirmationContent");

if (confirmationContent) {
    const completedBooking = getStorage("vybeeCompletedBooking");

    if (!completedBooking) {
        confirmationContent.innerHTML = `
            <h2>No completed booking found.</h2>
            <p>Please explore events to make a booking.</p>
            <a href="events.html" class="primary-btn">Explore Events</a>
        `;
    } else {
        const confirmedEvent = events.find(event => event.id === completedBooking.eventId);

        confirmationContent.innerHTML = `
            <div class="success-icon">✓</div>
            <span class="section-label">BOOKING CONFIRMED</span>
            <h1>You're All <span>Set!</span></h1>
            <p>Your demo booking has been completed successfully.</p>

            <div class="digital-ticket">
                <div class="ticket-header">
                    <h2>${escapeHTML(completedBooking.eventName)}</h2>
                    <span>VYBEE.</span>
                </div>

                <div class="ticket-details">
                    <div class="ticket-detail">
                        <small>ATTENDEE</small>
                        <strong>${escapeHTML(completedBooking.customer?.name || "Guest")}</strong>
                    </div>
                    <div class="ticket-detail">
                        <small>EVENT DATE</small>
                        <strong>${escapeHTML(confirmedEvent?.date || "Date unavailable")}</strong>
                    </div>
                    <div class="ticket-detail">
                        <small>LOCATION</small>
                        <strong>${escapeHTML(confirmedEvent?.location || "Location unavailable")}</strong>
                    </div>
                    <div class="ticket-detail">
                        <small>NUMBER OF TICKETS</small>
                        <strong>${completedBooking.quantity}</strong>
                    </div>
                    <div class="ticket-detail">
                        <small>SEATS</small>
                        <strong>${escapeHTML(completedBooking.seats?.join(", ") || "General Admission")}</strong>
                    </div>
                    <div class="ticket-detail">
                        <small>PAYMENT METHOD</small>
                        <strong>${escapeHTML(completedBooking.paymentMethod || "Not available")}</strong>
                    </div>
                    <div class="ticket-detail">
                        <small>TOTAL PAID (DEMO)</small>
                        <strong>${formatPrice(completedBooking.total)}</strong>
                    </div>
                </div>

                <div class="ticket-qr-area">
                    ${createQRPattern(completedBooking.bookingReference || "VYBEE")}
                    <p>DEMO DIGITAL TICKET</p>
                </div>

                <div class="ticket-reference">
                    <p>BOOKING REFERENCE</p>
                    <strong>${escapeHTML(completedBooking.bookingReference || "Not available")}</strong>
                </div>
            </div>

            <div class="confirmation-actions">
                <button type="button" class="primary-btn" id="printTicket">Print Digital Ticket</button>
                <a href="bookings.html" class="secondary-btn">My Bookings</a>
                <a href="events.html" class="secondary-btn">Explore More Events</a>
            </div>
        `;

        document.getElementById("printTicket")?.addEventListener("click", () => window.print());
    }
}


/* =====================================================
   20. BOOKING CANCELLATION SYSTEM
===================================================== */

// Only future events can be cancelled.
// Events happening today or in the past cannot be cancelled.

function isBookingCancellable(booking) {
    const event = events.find(item => item.id === Number(booking.eventId));

    if (!event) return false;

    const eventDate = parseEventDate(event.date);

    if (!eventDate) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    eventDate.setHours(0, 0, 0, 0);

    return eventDate > today;
}


// Update booking statistics after cancellation.

function updateBookingStatistics() {
    const history = getBookings();

    const totalBookings = document.getElementById("totalBookings");
    const totalTickets = document.getElementById("totalTickets");
    const totalSpent = document.getElementById("totalSpent");

    const ticketCount = history.reduce((total, booking) => {
        return total + Number(
            booking.quantity ||
            (Array.isArray(booking.seats) ? booking.seats.length : 0) ||
            0
        );
    }, 0);

    const spent = history.reduce((total, booking) => {
        const amount = Number(booking.total || 0);
        return total + (Number.isFinite(amount) ? amount : 0);
    }, 0);

    if (totalBookings) totalBookings.textContent = history.length;
    if (totalTickets) totalTickets.textContent = ticketCount;

    if (totalSpent) {
        totalSpent.textContent = spent.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        });
    }
}


// Cancel a selected booking.

function cancelBooking(bookingIndex) {
    const history = getBookings();

    if (!Array.isArray(history) || !history[bookingIndex]) {
        alert("We couldn't find this booking. Please refresh the page.");
        return;
    }

    const selectedBooking = history[bookingIndex];

    if (!isBookingCancellable(selectedBooking)) {
        alert("This booking cannot be cancelled because the event is happening today, has already passed, or its event date is unavailable.");
        return;
    }

    const confirmed = window.confirm(
        `Are you sure you want to cancel your booking for "${selectedBooking.eventName}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    const updatedHistory = history.filter((booking, index) => {
        return index !== bookingIndex;
    });

    if (!setStorage("vybeeBookingHistory", updatedHistory)) {
        alert("We couldn't cancel your booking. Please try again.");
        return;
    }

    // Clear the active ticket if it belongs to this booking.
    const activeBooking = getStorage("vybeeCompletedBooking");

    if (
        activeBooking &&
        activeBooking.bookingReference === selectedBooking.bookingReference
    ) {
        localStorage.removeItem("vybeeCompletedBooking");
    }

    updateBookingStatistics();
    renderBookings();

    alert("Your booking has been cancelled successfully.");
}


// Render booking history.

function renderBookings() {
    const container = document.getElementById("bookingsContainer");

    if (!container) return;

    const history = getBookings();

    if (!Array.isArray(history) || history.length === 0) {
        container.innerHTML = `
            <div class="booking-empty">
                <div class="empty-icon">🎟️</div>
                <h2>No bookings yet!</h2>
                <p>Your event tickets will appear here.</p>
                <a href="events.html" class="primary-btn">Discover Events</a>
            </div>
        `;

        updateBookingStatistics();
        return;
    }

    container.innerHTML = [...history].reverse().map((booking, reversedIndex) => {
        const originalIndex = history.length - 1 - reversedIndex;
        const cancellable = isBookingCancellable(booking);

        return `
            <article class="booking-history-card">

                <div>
                    <span class="event-category">CONFIRMED</span>

                    <h3>${escapeHTML(booking.eventName)}</h3>

                    <p>Booking ID: ${escapeHTML(booking.bookingReference || "Not available")}</p>

                    <p>Tickets: ${Number(booking.quantity || 0)}</p>

                    <p>Seats: ${escapeHTML(booking.seats?.join(", ") || "General Admission")}</p>

                    <p>Booking date: ${escapeHTML(booking.bookingDate || "")}</p>

                    <p>Attendee: ${escapeHTML(booking.customer?.name || "Guest")}</p>

                    <strong>${formatPrice(booking.total)}</strong>

                    <div class="booking-actions" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">

                        <button
                            type="button"
                            class="primary-btn"
                            data-view-ticket="${originalIndex}">
                            🎟️ View / Download Ticket
                        </button>

                        ${
                            cancellable
                                ? `
                                    <button
                                        type="button"
                                        class="cancel-booking-btn"
                                        data-cancel-booking="${originalIndex}"
                                        style="background:#dc3545;color:#fff;border:0;border-radius:9px;padding:11px 17px;font-weight:700;cursor:pointer;">
                                        Cancel Booking
                                    </button>
                                `
                                : `
                                    <span style="color:#aaa4bd;font-size:12px;align-self:center;">
                                        Cancellation unavailable
                                    </span>
                                `
                        }

                    </div>
                </div>

            </article>
        `;
    }).join("");

    updateBookingStatistics();
}


// Handle booking card buttons using event delegation.

if (bookingsContainer) {
    bookingsContainer.addEventListener("click", event => {

        const cancelButton = event.target.closest("[data-cancel-booking]");

        if (cancelButton) {
            const index = Number(cancelButton.dataset.cancelBooking);
            cancelBooking(index);
            return;
        }

        const ticketButton = event.target.closest("[data-view-ticket]");

        if (ticketButton) {
            const index = Number(ticketButton.dataset.viewTicket);
            const history = getBookings();
            const selectedBooking = history[index];

            if (!selectedBooking) {
                alert("We couldn't find this booking. Please refresh the page.");
                return;
            }

            setStorage("vybeeCompletedBooking", selectedBooking);
            window.location.href = "confirmation.html";
        }
    });
}


/* =====================================================
   21. DARK / LIGHT MODE
===================================================== */

const themeToggle = document.getElementById("themeToggle");

function applySavedTheme() {
    const theme = localStorage.getItem("vybeeTheme") || "dark";
    document.body.classList.toggle("light-mode", theme === "light");

    if (themeToggle) {
        themeToggle.textContent = theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode";
    }
}

themeToggle?.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-mode");
    localStorage.setItem("vybeeTheme", isLight ? "light" : "dark");
    applySavedTheme();
});


/* =====================================================
   22. INITIAL PAGE SETUP
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    updateNavigation();
    renderWishlist();
    renderBookings();
    updateBookingStatistics();
    applySavedTheme();
});

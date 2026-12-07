# 🎟️ VYBEE — Event Discovery & Booking Platform

### Discover Experiences. Explore Events. Make Memories.

VYBEE is a modern, responsive event discovery and booking web application designed to make finding and booking events easier, more engaging, and convenient.

The platform provides users with an interactive space where they can explore different types of events, discover upcoming experiences, save their favourite events, select seats, and manage their bookings through a unified interface.

From music festivals and technology conferences to creative workshops, sports events, and lifestyle experiences, VYBEE brings different event categories together in one place.

The project focuses on combining an attractive user interface with practical front-end functionality to create a smooth and user-friendly event booking experience.

🌐 **Live Website:** https://raktima-1102.github.io/VYBEE/

📂 **GitHub Repository:** https://github.com/Raktima-1102/VYBEE

## 📸 Project Preview

![VYBEE Homepage](screenshots/homepage.png)

### Explore Events
![VYBEE Events Page](screenshots/events.png)

---

## 📌 Table of Contents

- About the Project
- Project Objectives
- Key Features
- Website Pages
- Technologies Used
- Project Structure
- How the Application Works
- Data Storage and Functionality
- Installation and Setup
- Deployment
- Future Enhancements
- Limitations
- Developer

---

## 💡 About the Project

Finding interesting events and managing event bookings can involve visiting multiple platforms and navigating different interfaces.

VYBEE aims to simplify this experience by providing a centralized event discovery and booking platform.

Users can browse available events, search according to their interests, explore event details, add events to their wishlist, select seats, and proceed through a structured booking and checkout process.

The website is developed using HTML, CSS, and JavaScript, with LocalStorage used to demonstrate user accounts, wishlist management, and booking data persistence within the browser.

The interface follows a modern, dark-themed visual design with vibrant accent colours, interactive components, responsive layouts, and clear navigation.

## 🎯 Project Objectives

The primary objectives of developing VYBEE are:

1. **Simplify Event Discovery:** Provide a centralized platform to explore different events and categories.
2. **Improve User Experience:** Design an intuitive and visually engaging interface with easy navigation.
3. **Implement Interactive Features:** Develop practical functionality using JavaScript rather than creating only static web pages.
4. **Demonstrate Booking Workflows:** Build a complete front-end booking journey, from event selection to ticket confirmation.
5. **Manage User Preferences:** Allow users to save favourite events and maintain their booking information.
6. **Ensure Responsiveness:** Make the website accessible across desktops, tablets, and mobile devices.
7. **Apply Front-End Development Concepts:** Demonstrate the use of HTML, CSS, JavaScript, DOM manipulation, and browser storage.

---

## ✨ Key Features

### 1. Homepage and Event Discovery

The homepage introduces users to the VYBEE platform through a visually engaging hero section, featured events, upcoming events, and event categories.

- Attractive landing page with clear navigation.
- Featured and trending event sections.
- Upcoming event highlights.
- Quick navigation to event listings.
- Visually appealing event cards with images and pricing.

### 2. Event Exploration and Search

The Explore Events page allows users to browse and discover available events.

- Display of multiple events with relevant information.
- Search events by name.
- Filter events by category.
- Sort events according to available sorting options, including price and name.
- Display event counts.
- Event cards with category labels, pricing, and countdown information.

### 3. Event Details

Each event has a dedicated details page that presents its information before booking.

- Event title and description.
- Event image and category.
- Date and location.
- Ticket pricing.
- Ticket quantity selection.
- Automatic calculation of the booking amount.
- Option to proceed with booking.

### 4. User Registration and Login

VYBEE includes a front-end authentication interface that demonstrates basic account management.

- New user registration.
- Existing user login.
- Input validation.
- Duplicate email detection during registration.
- Password visibility controls.
- Password strength feedback.
- Dynamic navigation based on login status.
- Logout functionality.

### 5. Wishlist Management

Users can save events they are interested in and access them later.

- Add or remove events from the wishlist.
- Display saved events on a dedicated wishlist page.
- Dynamic wishlist count displayed near the navigation icon.
- Persistent wishlist data using LocalStorage.
- Login requirement for wishlist actions.

### 6. Interactive Seat Selection

The seat selection interface allows users to choose seats before continuing with their booking.

- Interactive seat layout.
- Multiple seat rows and seat numbers.
- Visual distinction between available, selected, and unavailable seats.
- Selection and deselection of seats.
- Dynamic selected-seat count.
- Automatic ticket total calculation.
- Booking summary before proceeding.

### 7. Attendee Information and Booking

The booking page collects the information required to demonstrate an event reservation.

- Attendee name.
- Email address.
- Contact number.
- Booking summary.
- Selected event and ticket information.
- Form validation.
- Continuation to checkout.

### 8. Coupon and Discount System

The checkout page includes a promotional coupon feature.

Available demonstration coupon codes:

| Coupon Code | Discount |
|---|---:|
| VYBEE10 | 10% |
| WELCOME15 | 15% |
| EVENT20 | 20% |

- Coupon code validation.
- Automatic discount calculation.
- Updated final payable amount.
- Display of subtotal and discount information.

### 9. Checkout and Payment Simulation

The checkout interface demonstrates a structured payment experience.

- Booking summary.
- Final amount calculation.
- Coupon application.
- Multiple payment method options.
- Payment form interaction.
- Simulated payment confirmation.

**Note:** The payment functionality is for demonstration purposes only. No actual payment gateway is connected.

### 10. Digital Ticket and Booking Confirmation

After completing the simulated checkout process, users are directed to a confirmation page.

- Booking confirmation details.
- Event and attendee information.
- Selected seats and ticket details.
- Unique booking reference.
- Decorative QR-style ticket pattern.
- Print or save ticket functionality through the browser's print interface.

### 11. User Profile

The profile section provides a simple account management interface.

- Display user information.
- Update profile name and phone number.
- Display account email.
- Wishlist statistics.
- Booking statistics.
- Quick navigation to account-related pages.

### 12. My Bookings

Users can review their previously completed demonstration bookings.

- Display booking history.
- Show event and booking information.
- Display ticket quantities.
- Calculate booking totals.
- Show booking-related statistics.

### 13. Dark and Light Theme

The website supports a theme-switching feature to improve the browsing experience.

- Dark theme as the primary interface.
- Alternative light theme.
- Theme preference stored in LocalStorage.
- Consistent styling across supported elements.

### 14. Responsive Design

The website is designed to adapt to different screen sizes.

- Desktop-friendly layouts.
- Tablet-compatible components.
- Mobile navigation.
- Responsive event cards and content sections.
- Flexible forms and booking interfaces.

---

## 📄 Website Pages

| Page | Description |
|---|---|
| `index.html` | Main landing page and event highlights |
| `events.html` | Event listing, search, filtering, and sorting |
| `event-details.html` | Detailed information about a selected event |
| `login.html` | User registration and login |
| `wishlist.html` | Saved and favourite events |
| `profile.html` | User profile and account information |
| `bookings.html` | Booking history and statistics |
| `seat-selection.html` | Interactive event seat selection |
| `booking.html` | Attendee information form |
| `checkout.html` | Coupon application and simulated payment |
| `confirmation.html` | Booking confirmation and digital ticket |
| `dashboard.html` | Dashboard interface |

---

## 🛠️ Technologies Used

### Front-End Technologies

- **HTML5:** Used to structure the website, create page layouts, forms, navigation elements, and content sections.
- **CSS3:** Used for visual styling, responsive layouts, animations, transitions, interactive states, and theme customization.
- **JavaScript (Vanilla JavaScript):** Used to implement dynamic functionality, event rendering, search and filtering, form validation, booking calculations, wishlist management, and DOM manipulation.

### Browser Storage

- **LocalStorage:** Used to store demonstration user accounts, current login information, wishlist data, booking details, profile information, and theme preferences in the browser.

### Development and Deployment Tools

- **Visual Studio Code:** Development environment used to write and manage project files.
- **Five Server:** Used to run and preview the website locally during development.
- **Git:** Used for version control and tracking project changes.
- **GitHub:** Used for source code hosting and repository management.
- **GitHub Pages:** Used to deploy and host the static website publicly.

---

## 📁 Project Structure

```text
VYBEE/
│
├── assets/
│   └── images/
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   └── wishlist-counter.js
│
├── index.html
├── events.html
├── event-details.html
├── login.html
├── wishlist.html
├── profile.html
├── bookings.html
├── seat-selection.html
├── booking.html
├── checkout.html
├── confirmation.html
└── dashboard.html
```

### File Organization

- **assets/images/** — Stores image assets used throughout the website.
- **css/style.css** — Contains the website's visual design, layouts, responsive styling, animations, and theme styles.
- **js/main.js** — Contains the primary JavaScript functionality, including event data, event rendering, user interactions, authentication demonstrations, wishlist operations, seat selection, booking management, checkout, and ticket generation.
- **js/wishlist-counter.js** — Handles the wishlist counter displayed in the website navigation.
- **HTML files** — Each HTML file represents a separate page or section of the VYBEE platform.

---

## ⚙️ How the Application Works

VYBEE follows a structured front-end event booking workflow.

1. **Discover:** Users visit the homepage and explore available events.
2. **Search:** Users find relevant events using search, categories, and sorting options.
3. **Explore:** Users open an event's details page to view its information and ticket pricing.
4. **Save:** Users can add interesting events to their wishlist.
5. **Select:** Users choose their preferred seats and ticket quantity.
6. **Enter Details:** Users provide attendee information.
7. **Apply Discounts:** Users can enter an eligible promotional coupon.
8. **Checkout:** Users select a payment method and complete the simulated payment process.
9. **Confirm:** The application generates a booking confirmation and digital ticket.
10. **Manage:** Users can access their profile, wishlist, and booking history.

---

## 💾 Data Storage and Functionality

The application uses the browser's LocalStorage API to demonstrate data persistence without requiring a backend server.

Some of the LocalStorage keys used by the application include:

| Storage Key | Purpose |
|---|---|
| `vybeeUsers` | Stores demonstration user accounts |
| `vybeeCurrentUser` | Stores the currently logged-in user |
| `vybeeWishlist` | Stores saved event IDs |
| `vybeeBooking` | Stores the current booking details |
| `vybeeBookingHistory` | Stores completed demonstration bookings |
| `vybeeCustomer` | Stores attendee information |
| `vybeeCompletedBooking` | Stores the completed booking |
| `vybeeTheme` | Stores the selected theme preference |

This approach allows the application to demonstrate interactive functionality and preserve data across page refreshes within the same browser.

---

## 🚀 Installation and Setup

Follow these steps to run VYBEE locally.

### Prerequisites

- Visual Studio Code.
- A modern web browser.
- Git installed on your system.
- Five Server or another local static web server extension.

### Step 1: Clone the Repository

Open your terminal and execute:

```bash
git clone https://github.com/Raktima-1102/VYBEE.git
```

### Step 2: Navigate to the Project Folder

```bash
cd VYBEE
```

### Step 3: Open the Project

```bash
code .
```

Alternatively, open the cloned folder directly in Visual Studio Code.

### Step 4: Run the Website

Open `index.html` and launch it using Five Server or another local development server.

The VYBEE homepage will open in your default browser.

---

## 🌐 Deployment

VYBEE is deployed using **GitHub Pages**, which provides free hosting for static websites.

The project source code is maintained in the GitHub repository, and the `main` branch is configured as the publishing source.

**Live Website:**

https://raktima-1102.github.io/VYBEE/

**Source Code:**

https://github.com/Raktima-1102/VYBEE

---

## 🔮 Future Enhancements

Although the current version demonstrates the primary event booking workflow, several improvements can be introduced in future versions:

- Backend integration for secure user authentication.
- Database integration for persistent user and booking records.
- Real payment gateway integration.
- Email-based booking confirmations and notifications.
- Real-time seat availability and reservation management.
- Admin dashboard for event creation and management.
- Event organizer accounts.
- Advanced event recommendations based on user interests.
- Improved booking cancellation and refund management.
- Real QR code generation and ticket verification.
- Improved accessibility and multilingual support.

---

## ⚠️ Limitations

VYBEE is currently a front-end demonstration project and has the following limitations:

- User accounts and application data are stored in browser LocalStorage.
- Authentication is simulated and does not use a secure backend.
- Payment methods are demonstration options; no actual transactions are processed.
- Booking information is not synchronized across different devices or browsers.
- Seat availability is simulated rather than managed through a real-time database.
- The QR-style ticket pattern is decorative and is not a scannable ticket verification system.

These limitations can be addressed through future backend and third-party service integrations.

---

## 👩‍💻 Developer

**Raktima Paul**

BCA — Data Science

GitHub: [@Raktima-1102](https://github.com/Raktima-1102)

### Project Information

- **Project Name:** VYBEE
- **Project Type:** Front-End Web Development
- **Category:** Event Discovery and Booking Platform
- **Development Approach:** Responsive, client-side web application
- **Hosting Platform:** GitHub Pages

---

⭐ **If you find this project interesting, consider giving the repository a star!**

*VYBEE — Discover Experiences. Explore Events. Make Memories.*

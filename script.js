document.addEventListener('DOMContentLoaded', () => {
    // Event Data with Unique IDs
    const events = [
        {
            id: 1,
            title: "Tech Conference 2024",
            date: "2024-05-15",
            description: "A gathering of tech enthusiasts to explore the latest trends in AI, blockchain, and cloud computing. Join us for a day of insightful talks and networking.",
            category: "upcoming",
            image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 2,
            title: "Art Workshop",
            date: "2024-05-20",
            description: "Learn painting from experts. This workshop covers watercolor, acrylics, and oil painting techniques suitable for beginners and intermediate artists.",
            category: "upcoming",
            image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 3,
            title: "Music Fest",
            date: "2024-06-01",
            description: "Live music all night long featuring top local bands and a surprise international guest performance. Food and drinks will be available.",
            category: "upcoming",
            image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 4,
            title: "Tech Innovation Summit",
            date: "2024-02-10",
            description: "Showcasing the latest in tech innovations from startups and established tech giants. Don't miss the keynote speech on the future of technology.",
            category: "ongoing",
            image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 5,
            title: "Campus Art Fair",
            date: "2024-02-12",
            description: "Student art exhibition displaying the finest works from the arts department. Paintings, sculptures, and digital art will be on display.",
            category: "ongoing",
            image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 6,
            title: "Alumni Meet 2023",
            date: "2023-11-15",
            description: "Reconnecting with old friends and professors. A nostalgic evening filled with memories, laughter, and networking opportunities.",
            category: "completed",
            image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 7,
            title: "Science Expo 2023",
            date: "2023-10-20",
            description: "Exploring scientific wonders through interactive exhibits and live demonstrations. Perfect for science enthusiasts of all ages.",
            category: "completed",
            image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 8,
            title: "AI Workshop",
            date: "2024-07-10",
            description: "Deep dive into machine learning and neural networks. Hands-on coding sessions included. Bring your laptops!",
            category: "upcoming",
            image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 9,
            title: "Hackathon 2024",
            date: "2024-08-05",
            description: "Build efficient solutions to real-world problems in this 24-hour hackathon. Prizes worth $5000 up for grabs.",
            category: "upcoming",
            image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 10,
            title: "Summer Music Bash",
            date: "2024-06-25",
            description: "Beat the heat with cool tunes and refreshing drinks. An outdoor music event to kick off the summer vacation.",
            category: "upcoming",
            image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        }
    ];

    // Check which page we are on
    const eventsGrid = document.querySelector('.events-grid');
    const eventDetailsContainer = document.getElementById('event-details-content');

    if (eventsGrid) {
        // We are on the main listing page
        initializeListingPage();
    } else if (eventDetailsContainer) {
        // We are on the details page
        initializeDetailsPage();
    }

    function initializeListingPage() {
        const filterButtons = document.querySelectorAll('.filter-btn');

        // Function to render events
        function renderEvents(filter = 'all') {
            eventsGrid.innerHTML = ''; // Clear current events

            // Filter events
            let filteredEvents = events;
            if (filter !== 'all') {
                filteredEvents = events.filter(event => event.category === filter);
            }

            // Sort events by date
            filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

            // Create HTML for each event
            filteredEvents.forEach(event => {
                const dateObj = new Date(event.date);
                const dateString = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

                const eventCard = document.createElement('article');
                eventCard.className = 'event-card';
                // Make the card clickable and link to details page
                eventCard.onclick = () => window.location.href = `event-details.html?id=${event.id}`;
                eventCard.style.cursor = 'pointer';

                eventCard.innerHTML = `
                    <div class="card-image-wrapper">
                        <span class="card-category-tag">${event.category}</span>
                        <div class="card-image" style="background-image: url('${event.image}');"></div>
                    </div>
                    <div class="card-content">
                        <h3>${event.title}</h3>
                        <span class="card-date">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                            ${dateString}
                        </span>
                        <p>${event.description.substring(0, 110)}...</p>
                        <div class="card-footer">
                            <span>View Details</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </div>
                    </div>
                `;
                eventsGrid.appendChild(eventCard);
            });
        }

        // Initial render
        renderEvents('all');

        // Filter Button Event Listeners
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');

                const filterValue = button.getAttribute('data-filter');
                renderEvents(filterValue);
            });
        });

        // Search functionality
        const searchButton = document.querySelector('.search-bar button');
        const searchInput = document.querySelector('.search-bar input');

        if (searchButton && searchInput) {
            searchButton.addEventListener('click', () => {
                const query = searchInput.value.toLowerCase();
                if (query !== "") {
                    const searchResults = events.filter(event =>
                        event.title.toLowerCase().includes(query) ||
                        event.description.toLowerCase().includes(query)
                    );

                    eventsGrid.innerHTML = '';
                    searchResults.forEach(event => {
                        const dateObj = new Date(event.date);
                        const dateString = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                        const eventCard = document.createElement('article');
                        eventCard.className = 'event-card';
                        eventCard.onclick = () => window.location.href = `event-details.html?id=${event.id}`;
                        eventCard.style.cursor = 'pointer';
                        eventCard.innerHTML = `
                            <div class="card-image-wrapper">
                                <span class="card-category-tag">${event.category}</span>
                                <div class="card-image" style="background-image: url('${event.image}');"></div>
                            </div>
                            <div class="card-content">
                                <h3>${event.title}</h3>
                                <span class="card-date">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    ${dateString}
                                </span>
                                <p>${event.description}</p>
                                <div class="card-footer">
                                    <span>View Details</span>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                                </div>
                            </div>
                        `;
                        eventsGrid.appendChild(eventCard);
                    });
                } else {
                    renderEvents(document.querySelector('.filter-btn.active').getAttribute('data-filter'));
                }
            });
        }
    }

    function initializeDetailsPage() {
        const urlParams = new URLSearchParams(window.location.search);
        const eventId = parseInt(urlParams.get('id'));

        const event = events.find(e => e.id === eventId);

        if (event) {
            const dateObj = new Date(event.date);
            const dateString = dateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', weekday: 'long' });

            // Apply the details hero background directly to the body or a special hero div if it exists
            const existingMain = document.querySelector('.details-main');
            if (existingMain) {
                // Clear and recreate the DOM structure for details page
                existingMain.innerHTML = `
                    <div class="details-hero" style="background-image: url('${event.image}');">
                        <div class="details-hero-content">
                            <h1>${event.title}</h1>
                            <div class="details-meta-info">
                                <span class="badge-primary">${dateString}</span>
                                <span class="badge-secondary">${event.category} Event</span>
                            </div>
                        </div>
                    </div>
                    <div class="details-container">
                        <div class="event-card-deep">
                            <a href="index.html#events" class="back-link">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 8px;"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                                Back to All Events
                            </a>
                            <div class="description-block">
                                <h3>About this Event</h3>
                                <p>${event.description}</p>
                            </div>
                        </div>
                    </div>
                `;
            }

            // Fallback just in case DOM structure is slightly different
            if (eventDetailsContainer && !existingMain) {
                eventDetailsContainer.innerHTML = `<p>Error loading layout.</p>`;
            }

        } else {
            const existingMain = document.querySelector('.details-main');
            if (existingMain) {
                existingMain.innerHTML = '<div class="details-container" style="padding-top: 5rem; text-align: center;"><h2>Event not found.</h2><a href="index.html" class="btn btn-primary">Go Home</a></div>';
            }
        }
    }

    // Get Notified Modal Logic
    const modal = document.getElementById("notify-modal");
    const btn = document.getElementById("get-notified-btn");
    // Also bind any buttons that might exist in future
    const closeBtns = document.querySelectorAll(".close-btn");
    const form = document.getElementById("notify-form");

    if (btn) {
        btn.onclick = function () {
            modal.style.display = "flex"; // Use flex to center
        }
    }

    if (closeBtns) {
        closeBtns.forEach(btn => {
            btn.onclick = function () {
                modal.style.display = "none";
            }
        });
    }

    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    if (form) {
        form.onsubmit = function (e) {
            e.preventDefault();
            const nameField = form.querySelector('input[type="text"]');
            if (nameField) {
                alert(`Thanks ${nameField.value}! You have successfully subscribed to event notifications.`);
            } else {
                alert('Success!');
            }
            modal.style.display = "none";
            form.reset();
        }
    }
});

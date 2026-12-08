
const destinations = {
    ooty: {
        name: "Ooty",
        image: "img/ooty.png",
        history: "Ooty, also known as Udhagamandalam, is a famous hill station in the Nilgiri Hills. It developed as a popular summer retreat during British rule.",
        days: 3,
        nights: 2,
        itinerary: [
            {
                title: "Day 1 - Ooty Arrival",
                places: ["Ooty Lake", "Government Botanical Garden"],
                activities: ["Enjoy a lake visit", "Explore the gardens", "Check in to your hotel"]
            },
            {
                title: "Day 2 - Hills and Tea",
                places: ["Doddabetta Peak", "Tea Factory and Museum", "Rose Garden"],
                activities: ["Enjoy hilltop views", "Learn about tea processing", "Take photos in the gardens"]
            },
            {
                title: "Day 3 - Local Sightseeing",
                places: ["Pykara viewpoint", "Local shopping area"],
                activities: ["Enjoy the scenic surroundings", "Shop for local products", "Departure"]
            }
        ]
    },

    kodaikanal: {
        name: "Kodaikanal",
        image: "img/kodaikanal.png",
        history: "Kodaikanal is a hill station in Tamil Nadu known for its cool climate and forested hills. It grew as a hill retreat during the nineteenth century.",
        days: 3,
        nights: 2,
        itinerary: [
            {
                title: "Day 1 - Arrival and Lake",
                places: ["Kodaikanal Lake", "Coaker's Walk"],
                activities: ["Walk beside the lake", "Enjoy the valley views", "Hotel check-in"]
            },
            {
                title: "Day 2 - Nature and Viewpoints",
                places: ["Pillar Rocks", "Guna Caves viewpoint", "Pine Forest"],
                activities: ["Visit scenic viewpoints", "Explore the pine forest area", "Photography"]
            },
            {
                title: "Day 3 - Gardens and Departure",
                places: ["Bryant Park", "Local market"],
                activities: ["Visit the garden", "Shop for local chocolates", "Departure"]
            }
        ]
    },

    goa: {
        name: "Goa",
        image: "img/goa.png",
        history: "Goa has a long maritime and cultural history and was under Portuguese rule for several centuries. Its beaches, architecture and cuisine make it a popular holiday destination.",
        days: 3,
        nights: 2,
        itinerary: [
            {
                title: "Day 1 - Beach Day",
                places: ["Calangute Beach", "Baga Beach"],
                activities: ["Relax by the beach", "Enjoy the sunset", "Explore nearby markets"]
            },
            {
                title: "Day 2 - Heritage and Sightseeing",
                places: ["Fort Aguada", "Old Goa churches"],
                activities: ["Explore historic sites", "See Portuguese-era architecture", "Try local food"]
            },
            {
                title: "Day 3 - Shopping and Departure",
                places: ["Panaji market", "Miramar Beach"],
                activities: ["Local shopping", "Enjoy a final beach visit", "Departure"]
            }
        ]
    },

    kerala: {
        name: "Kerala",
        image: "img/kerala.png",
        history: "Kerala has a rich history shaped by spice trading and maritime connections. Its backwaters, hill stations and cultural traditions attract visitors from around the world.",
        days: 3,
        nights: 2,
        itinerary: [
            {
                title: "Day 1 - Munnar",
                places: ["Munnar town", "Tea gardens"],
                activities: ["Enjoy the hill scenery", "Visit tea-growing areas", "Hotel check-in"]
            },
            {
                title: "Day 2 - Nature and Views",
                places: ["Mattupetty Dam", "Echo Point"],
                activities: ["Enjoy the lake views", "Visit scenic viewpoints", "Explore local shops"]
            },
            {
                title: "Day 3 - Backwaters and Departure",
                places: ["Alleppey backwaters"],
                activities: ["Enjoy a backwater boat experience if booked", "Take in the scenery", "Departure"]
            }
        ]
    },

    italy: {
        name: "Italy",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1200",
        history: "Italy was the centre of the ancient Roman Empire and later the Renaissance. Its historic cities, art, architecture and cuisine are famous worldwide.",
        days: 5,
        nights: 4,
        itinerary: [
            {
                title: "Day 1 - Arrival in Rome",
                places: ["Colosseum exterior", "Trevi Fountain"],
                activities: ["City sightseeing", "Explore historic streets", "Hotel check-in"]
            },
            {
                title: "Day 2 - Rome Heritage",
                places: ["Roman Forum area", "Vatican area"],
                activities: ["Explore historic landmarks", "Visit museums if booked", "Taste Italian cuisine"]
            },
            {
                title: "Day 3 - Florence",
                places: ["Florence Cathedral area", "Ponte Vecchio"],
                activities: ["Explore Renaissance architecture", "Walk along the river", "Local shopping"]
            },
            {
                title: "Day 4 - Venice",
                places: ["St Mark's Square", "Grand Canal"],
                activities: ["Explore canals", "Optional gondola ride", "Enjoy local cafés"]
            },
            {
                title: "Day 5 - Departure",
                places: ["Local market or nearby attraction"],
                activities: ["Free time", "Check-out", "Departure"]
            }
        ]
    },

    uk: {
        name: "United Kingdom",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
        history: "The United Kingdom has a long history of kingdoms, parliament and industrial development. London is known for its royal landmarks, museums and historic architecture.",
        days: 5,
        nights: 4,
        itinerary: [
            {
                title: "Day 1 - London Arrival",
                places: ["Big Ben area", "Westminster"],
                activities: ["City walk", "See famous landmarks", "Hotel check-in"]
            },
            {
                title: "Day 2 - Royal London",
                places: ["Buckingham Palace exterior", "St James's Park"],
                activities: ["Explore royal landmarks", "Walk through the park", "Photography"]
            },
            {
                title: "Day 3 - Museums and City",
                places: ["British Museum", "Covent Garden"],
                activities: ["Explore museum collections", "Browse local shops", "Try local food"]
            },
            {
                title: "Day 4 - Historic Sights",
                places: ["Tower of London area", "Tower Bridge"],
                activities: ["Explore historic surroundings", "Enjoy riverside views", "Free time"]
            },
            {
                title: "Day 5 - Departure",
                places: ["Local shopping area"],
                activities: ["Free time", "Check-out", "Departure"]
            }
        ]
    },

    usa: {
        name: "USA",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
        history: "The United States declared independence in 1776 and developed into a country with diverse regions and cultures. Its cities, national parks and landmarks offer many different travel experiences.",
        days: 5,
        nights: 4,
        itinerary: [
            {
                title: "Day 1 - New York Arrival",
                places: ["Times Square", "Bryant Park"],
                activities: ["City sightseeing", "Explore the neighbourhood", "Hotel check-in"]
            },
            {
                title: "Day 2 - New York Landmarks",
                places: ["Central Park", "Rockefeller Center area"],
                activities: ["Walk through the park", "Enjoy city views", "Local shopping"]
            },
            {
                title: "Day 3 - Museums and Culture",
                places: ["American Museum of Natural History area", "Fifth Avenue"],
                activities: ["Museum visit if booked", "Explore shops", "Try local cuisine"]
            },
            {
                title: "Day 4 - Harbour Views",
                places: ["Battery Park", "Statue of Liberty area"],
                activities: ["Harbour sightseeing", "Optional ferry tour", "Photography"]
            },
            {
                title: "Day 5 - Departure",
                places: ["Nearby café or shopping area"],
                activities: ["Free time", "Check-out", "Departure"]
            }
        ]
    },

    maldives: {
        name: "Maldives",
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1200",
        history: "The Maldives is an Indian Ocean island nation with a history shaped by seafaring and Indian Ocean trade. It is known for coral islands, clear waters and marine life.",
        days: 4,
        nights: 3,
        itinerary: [
            {
                title: "Day 1 - Island Arrival",
                places: ["Resort island", "Beach"],
                activities: ["Transfer to accommodation", "Check-in", "Relax by the beach"]
            },
            {
                title: "Day 2 - Ocean Activities",
                places: ["Lagoon", "House reef area"],
                activities: ["Optional snorkelling with a qualified operator", "Swimming where permitted", "Relaxation"]
            },
            {
                title: "Day 3 - Island Experience",
                places: ["Local island or resort facilities"],
                activities: ["Optional guided boat excursion", "Explore local culture if available", "Sunset viewing"]
            },
            {
                title: "Day 4 - Departure",
                places: ["Resort and transfer point"],
                activities: ["Breakfast", "Check-out", "Transfer and departure"]
            }
        ]
    }
};

const destinationKey = document.body.dataset.destination;
const destination = destinations[destinationKey];
const app = document.getElementById("destinationApp");

if (destination && app) {
    const nights = destination.nights;

    app.innerHTML = `
        <section class="destination-hero"
            style="background-image:url('${destination.image}')">
            <h2>${destination.name}</h2>
            <p>${destination.history}</p>
        </section>

        <div class="destination-container">
            <section class="destination-info">
                <h2>${destination.name} Tour Plan</h2>
                <p class="trip-length">
                    ${destination.days} Days / ${nights} Nights
                </p>
                <p>Click each day below to view the sightseeing plan and activities.</p>
            </section>

            <section class="day-plan">
                <h2>Day-by-Day Itinerary</h2>
                ${destination.itinerary.map((day, index) => `
                    <details>
                        <summary>${day.title}</summary>
                        <div class="day-content">
                            <strong>Places to visit</strong>
                            <ul>
                                ${day.places.map(place => `<li>${place}</li>`).join("")}
                            </ul>
                            <strong>Activities</strong>
                            <ul>
                                ${day.activities.map(activity => `<li>${activity}</li>`).join("")}
                            </ul>
                        </div>
                    </details>
                `).join("")}
            </section>

            <section class="booking-box">
                <h2>Plan Your Trip</h2>
                <form id="bookingForm">
                    <label for="food">Food Preference</label>
                    <select id="food" required>
                        <option value="">Select food type</option>
                        <option value="Vegetarian">Veg</option>
                        <option value="Non-Vegetarian">Non-Veg</option>
                    </select>

                    <label for="transport">Transport Preference</label>
                    <select id="transport" required>
                        <option value="">Select transport option</option>
                        <option value="Company cab required">
                            I need a cab arranged by the travel company
                        </option>
                        <option value="Own transport">
                            I'll arrange my own transport
                        </option>
                    </select>

                    <button type="submit" class="btn">Book Now</button>
                </form>

                <div id="bookingSummary" class="booking-summary"
                    aria-live="polite"></div>
            </section>
        </div>
    `;

   
document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const food = document.getElementById("food").value;
    const transport = document.getElementById("transport").value;

    const category = [
        "ooty",
        "kodaikanal",
        "goa",
        "kerala"
    ].includes(destinationKey)
        ? "India"
        : "International";

    const params = new URLSearchParams({
        destination: destination.name,
        category: category,
        food: food,
        transport: transport,
        days: destination.days,
        nights: destination.nights
    });

    window.location.href = "booking.html?" + params.toString();
});

} else if (app) {
    app.innerHTML = "<p>Destination not found. Please return to the Packages page.</p>";
}

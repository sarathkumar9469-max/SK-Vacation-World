
document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // BOOKING FORM ELEMENTS
    // ==============================

    const form = document.getElementById("bookingForm");
    const category = document.getElementById("category");
    const destination = document.getElementById("destination");
    const date = document.getElementById("date");
    const confirmation = document.getElementById("confirmation");

    const foodField = document.getElementById("food");
    const transportField = document.getElementById("transport");

    // ==============================
    // PRICE CALCULATOR ELEMENTS
    // ==============================

    const calculateButton = document.getElementById("calculatePrice");
    const priceResult = document.getElementById("priceResult");

    if (calculateButton && priceResult) {

        calculateButton.addEventListener("click", function () {

            const selectedDestination =
                document.getElementById("calcDestination").value;

            const packagePrice =
                Number(document.getElementById("calcPackage").value);

            const hotelPrice =
                Number(document.getElementById("calcHotel").value);

            const travelers =
                Number(document.getElementById("calcTravelers").value);

            const rooms =
                Number(document.getElementById("calcRooms").value);

            const nights =
                Number(document.getElementById("calcNights").value);

            if (
                !Number.isInteger(travelers) ||
                travelers < 1 || travelers > 50 ||
                !Number.isInteger(rooms) ||
                rooms < 1 || rooms > 25 ||
                !Number.isInteger(nights) ||
                nights < 1 || nights > 30
            ) {
                alert(
                    "Please enter valid travelers, rooms and hotel nights."
                );
                return;
            }

            // Package price is per traveler
            const totalPackageCost = packagePrice * travelers;

            // Hotel price is per room per night
            const totalHotelCost = hotelPrice * rooms * nights;

            const grandTotal = totalPackageCost + totalHotelCost;

            function money(amount) {
                return "₹" + amount.toLocaleString("en-IN");
            }

            priceResult.replaceChildren();

            const heading = document.createElement("h3");
            heading.textContent = "Your Estimated Trip Cost";
            priceResult.appendChild(heading);

            const details = [
                ["Destination", selectedDestination],
                ["Travelers", String(travelers)],
                ["Package Cost", money(totalPackageCost)],
                ["Hotel Cost", money(totalHotelCost)],
                ["Hotel Rooms", String(rooms)],
                ["Hotel Nights", String(nights)]
            ];

            details.forEach(function (item) {

                const paragraph = document.createElement("p");
                const label = document.createElement("strong");

                label.textContent = item[0] + ": ";

                paragraph.appendChild(label);
                paragraph.appendChild(
                    document.createTextNode(item[1])
                );

                priceResult.appendChild(paragraph);
            });

            const total = document.createElement("span");
            total.className = "total-price";
            total.textContent = "Total: " + money(grandTotal);

            priceResult.appendChild(total);

            const note = document.createElement("p");
            note.textContent =
                "Sample estimate only. Actual package and hotel prices may vary.";

            priceResult.appendChild(note);

            priceResult.hidden = false;

            priceResult.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });

        });
    }

    // ==============================
    // CHECK BOOKING FORM
    // ==============================

    if (!form || !category || !destination || !date || !confirmation) {
        console.error("Booking form elements not found.");
        return;
    }

    // Set minimum travel date to today
    const today = new Date();

    date.min =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    // ==============================
    // DESTINATION LISTS
    // ==============================

    const destinations = {
        India: [
            "Ooty",
            "Kodaikanal",
            "Goa",
            "Kerala",
            "Karnataka",
            "Rajasthan",
            "Himachal Pradesh",
            "Uttarakhand",
            "Andhra Pradesh"
        ],

        International: [
            "Italy",
            "United Kingdom",
            "USA",
            "Maldives",
            "Dubai",
            "Singapore",
            "Malaysia",
            "Thailand",
            "France",
            "Switzerland"
        ]
    };

    // Populate destination dropdown
    function loadDestinations(selectedPlace) {

        destination.innerHTML =
            '<option value="">Choose Destination</option>';

        const places = destinations[category.value] || [];

        places.forEach(function (place) {

            const option = document.createElement("option");
            option.value = place;
            option.textContent = place;

            destination.appendChild(option);

        });

        if (selectedPlace) {

            const aliases = {
                "uk": "united kingdom",
                "united states": "usa",
                "united states of america": "usa"
            };

            function normalize(value) {
                const lower = value.trim().toLowerCase();
                return aliases[lower] || lower;
            }

            const matchedOption = Array.from(destination.options).find(
                function (option) {
                    return normalize(option.value) === normalize(selectedPlace);
                }
            );

            if (matchedOption) {
                destination.value = matchedOption.value;
            }
        }
    }

    category.addEventListener("change", function () {
        loadDestinations("");
    });

    // ==============================
    // READ DESTINATION PAGE DETAILS
    // ==============================

    const params = new URLSearchParams(window.location.search);

    const selectedCategory = params.get("category");
    const selectedDestination = params.get("destination");
    const selectedFood = params.get("food");
    const selectedTransport = params.get("transport");

    if (selectedCategory && destinations[selectedCategory]) {
        category.value = selectedCategory;
        loadDestinations(selectedDestination || "");
    }

    if (foodField && selectedFood) {
        foodField.value = selectedFood;
    }

    if (transportField && selectedTransport) {
        transportField.value = selectedTransport;
    }

    // ==============================
    // BOOKING FORM SUBMISSION
    // ==============================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();

        const travelers = Number(
            document.getElementById("travelers").value
        );

        const packageType = document.getElementById("package").value;
        const requests = document.getElementById("requests").value.trim();

        const selectedFood = foodField
            ? foodField.value
            : "Not selected";

        const selectedTransport = transportField
            ? transportField.value
            : "Not selected";

        const selectedCategoryValue = category.value;
        const selectedDestinationValue = destination.value;
        const selectedDate = date.value;

        // Validate email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email address!");
            return;
        }

        // Validate phone number
        if (!/^[6-9][0-9]{9}$/.test(phone)) {
            alert("Please enter a valid 10-digit mobile number!");
            return;
        }

        // Validate travelers
        if (
            !Number.isInteger(travelers) ||
            travelers < 1 || travelers > 50
        ) {
            alert("Travelers must be between 1 and 50.");
            return;
        }

        // Validate travel date
        const chosenDate = new Date(selectedDate + "T00:00:00");
        const currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);

        if (
            Number.isNaN(chosenDate.getTime()) ||
            chosenDate < currentDate
        ) {
            alert("Please select today or a future travel date!");
            return;
        }

        // Generate Booking ID
        const bookingId =
            "SKVW-" +
            Date.now().toString(36).toUpperCase() +
            "-" +
            Math.random().toString(36).slice(2, 6).toUpperCase();

        // Create booking record
        const booking = {
            bookingId: bookingId,
            name: name,
            email: email,
            phone: phone,
            category: selectedCategoryValue,
            destination: selectedDestinationValue,
            travelDate: selectedDate,
            travelers: travelers,
            packageType: packageType,
            food: selectedFood,
            transport: selectedTransport,
            requests: requests || "None",
            status: "Pending",
            createdAt: new Date().toISOString()
        };

        // Save booking in browser localStorage
        try {

            const savedBookings = JSON.parse(
                localStorage.getItem("skVacationBookings") || "[]"
            );

            savedBookings.push(booking);

            localStorage.setItem(
                "skVacationBookings",
                JSON.stringify(savedBookings)
            );

        } catch (error) {

            console.error("Could not save booking:", error);

            alert(
                "Booking could not be saved in this browser. " +
                "Please check browser storage settings."
            );

            return;
        }

        // ==============================
        // DISPLAY BOOKING CONFIRMATION
        // ==============================

        confirmation.replaceChildren();

        const heading = document.createElement("h3");
        heading.innerHTML =
            '<i class="fa-solid fa-circle-check"></i> Booking Confirmation';

        confirmation.appendChild(heading);

        const idParagraph = document.createElement("p");
        const idLabel = document.createElement("strong");

        idLabel.textContent = "Booking ID: ";

        idParagraph.appendChild(idLabel);
        idParagraph.appendChild(document.createTextNode(bookingId));

        confirmation.appendChild(idParagraph);

        const details = [
            ["Full Name", name],
            ["Email Address", email],
            ["Phone Number", phone],
            ["Category", selectedCategoryValue],
            ["Destination", selectedDestinationValue],
            ["Travel Date", selectedDate],
            ["Travelers", String(travelers)],
            ["Package Type", packageType],
            ["Food Preference", selectedFood],
            ["Transport Preference", selectedTransport],
            ["Special Requests", requests || "None"],
            ["Booking Status", "Pending"]
        ];

        details.forEach(function (item) {

            const paragraph = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = item[0] + ": ";

            paragraph.appendChild(strong);
            paragraph.appendChild(document.createTextNode(item[1]));

            confirmation.appendChild(paragraph);

        });

        const note = document.createElement("p");

        note.textContent =
            "Your booking details have been saved in this browser. " +
            "This is a demo confirmation, not a real reservation.";

        confirmation.appendChild(note);

        // Print / Save as PDF
        const printButton = document.createElement("button");

        printButton.type = "button";
        printButton.className = "book-btn";
        printButton.textContent = "Print / Save as PDF";

        confirmation.appendChild(printButton);

        confirmation.hidden = false;

        confirmation.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        printButton.addEventListener("click", function () {
            document.body.classList.add("printing-confirmation");
            window.print();
        });

    });

    // ==============================
    // PRINT ONLY BOOKING CONFIRMATION
    // ==============================

    const printStyle = document.createElement("style");

    printStyle.textContent = `
        @media print {

            body.printing-confirmation * {
                visibility: hidden !important;
            }

            body.printing-confirmation #confirmation,
            body.printing-confirmation #confirmation * {
                visibility: visible !important;
            }

            body.printing-confirmation #confirmation {
                display: block !important;
                position: absolute !important;
                top: 0 !important;
                left: 0 !important;
                width: 100% !important;
                padding: 25px !important;
                background: white !important;
                color: black !important;
            }

            body.printing-confirmation #confirmation button {
                display: none !important;
            }
        }
    `;

    document.head.appendChild(printStyle);

    window.addEventListener("afterprint", function () {
        document.body.classList.remove("printing-confirmation");
    });

    console.log("S.K Vacation World JavaScript connected!");

});

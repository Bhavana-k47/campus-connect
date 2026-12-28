// ==================================
// MODULE 1: CAMPUS NAVIGATOR
// ==================================

const campusLocations = [

    {
        name: "Central Library",
        category: "Library",
        block: "Main Academic Block",
        description: "Books, reference materials and study spaces."
    },

    {
        name: "Computer Laboratory",
        category: "Laboratory",
        block: "Engineering Block",
        description: "Computers and programming laboratory."
    },

    {
        name: "Physics Laboratory",
        category: "Laboratory",
        block: "Science Block",
        description: "Physics practical sessions and experiments."
    },

    {
        name: "Administrative Office",
        category: "Office",
        block: "Main Building",
        description: "Student administration and enquiries."
    },

    {
        name: "Auditorium",
        category: "Facility",
        block: "Central Campus",
        description: "College events, seminars and functions."
    }

];


function displayCampusLocations(locations) {

    const campusList = document.getElementById("campusList");

    campusList.innerHTML = "";

    if (locations.length === 0) {
        campusList.textContent = "No locations found.";
        return;
    }

    locations.forEach(location => {

        campusList.innerHTML += `
            <div class="card">
                <h3>${location.name}</h3>
                <p>${location.description}</p>
                <small>Category: ${location.category}</small>
                <p><strong>Location:</strong> ${location.block}</p>
            </div>
        `;

    });

}


// Campus search

document.getElementById("campusSearch")
.addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const filteredLocations = campusLocations.filter(location =>
        location.name.toLowerCase().includes(searchValue) ||
        location.category.toLowerCase().includes(searchValue) ||
        location.block.toLowerCase().includes(searchValue)
    );

    displayCampusLocations(filteredLocations);

});


// ==================================
// MODULE 2: ACADEMIC RESOURCES
// ==================================

const resources = [

    {
        title: "Engineering Mathematics Notes",
        subject: "Mathematics",
        description: "First semester mathematics study materials.",
        file: ""
    },

    {
        title: "Engineering Physics Notes",
        subject: "Physics",
        description: "Physics concepts and study materials.",
        modules: [
            { number: 1, notes: [] },
            { number: 2, notes: [] },
            {
                number: 3,
                notes: [{
                    title: "Quantum Gates",
                    file: "assets/engineering-physics/module-3-quantum-gates.ppsm"
                }]
            },
            {
                number: 4,
                notes: [{
                    title: "Superconductivity",
                    file: "assets/engineering-physics/module-4-superconductivity.pptx"
                }]
            }
        ]
    },

    {
        title: "Introduction to C Programming",
        subject: "Programming",
        description: "Basic programming concepts and examples.",
        file: ""
    },

    {
        title: "Basic Electronics Notes",
        subject: "Electronics",
        description: "Fundamentals of electronic circuits.",
        file: ""
    }

];

function displayPhysicsNotes(physicsNotes, modules, selectedModule) {
    const buttons = physicsNotes.querySelectorAll("[data-physics-module]");

    buttons.forEach(button => {
        const isSelected = button.dataset.physicsModule === selectedModule;
        button.setAttribute("aria-pressed", String(isSelected));
    });

    const notes = modules
        .filter(module => selectedModule === "all" || String(module.number) === selectedModule)
        .flatMap(module => module.notes.map(note => ({ ...note, module: module.number })));
    const notesList = physicsNotes.querySelector("[data-physics-note-list]");

    notesList.innerHTML = notes.length
        ? notes.map(note => `
            <div class="physics-note">
                <div>
                    <strong>Module ${note.module}: ${note.title}</strong>
                    <small>Presentation file</small>
                </div>
                <a href="${note.file}" download>Download presentation</a>
            </div>
        `).join("")
        : `<p class="physics-notes-empty">No notes uploaded for this module yet.</p>`;
}


function displayResources(resourceItems) {

    const resourceList = document.getElementById("resourceList");

    resourceList.innerHTML = "";

    if (resourceItems.length === 0) {
        resourceList.textContent = "No resources found.";
        return;
    }

    resourceItems.forEach(resource => {

        const resourceContent = resource.modules
            ? `
                <div class="physics-notes">
                    <div class="physics-module-tabs" role="group" aria-label="Filter physics notes by module">
                        <button type="button" data-physics-module="all" aria-pressed="true">All</button>
                        ${resource.modules.map(module => `
                            <button type="button" data-physics-module="${module.number}" aria-pressed="false">
                                Module ${module.number}
                            </button>
                        `).join("")}
                    </div>
                    <div class="physics-note-list" data-physics-note-list aria-live="polite"></div>
                </div>
            `
            : resource.file
                ? `<a href="${resource.file}" download>Download PDF</a>`
                : `<small>PDF upload pending</small>`;

        resourceList.innerHTML += `
            <div class="card">
                <h3>${resource.title}</h3>
                <p>${resource.description}</p>
                <small>Subject: ${resource.subject}</small>
                <br>
                ${resourceContent}
            </div>
        `;

        if (resource.modules) {
            displayPhysicsNotes(
                resourceList.lastElementChild.querySelector(".physics-notes"),
                resource.modules,
                "all"
            );
        }

    });

}

document.getElementById("resourceList").addEventListener("click", event => {
    const button = event.target instanceof Element
        ? event.target.closest("[data-physics-module]")
        : null;

    if (!button) return;

    const physicsNotes = button.closest(".physics-notes");
    const physicsResource = resources.find(resource => resource.modules && physicsNotes.contains(button));

    if (physicsResource) {
        displayPhysicsNotes(physicsNotes, physicsResource.modules, button.dataset.physicsModule);
    }
});


// Subject filter

document.getElementById("subjectFilter")
.addEventListener("change", function() {

    const selectedSubject = this.value;

    if (selectedSubject === "all") {
        displayResources(resources);
    }
    else {

        const filteredResources = resources.filter(resource =>
            resource.subject === selectedSubject
        );

        displayResources(filteredResources);

    }

});


// ==================================
// MODULE 3: EVENTS AND OPPORTUNITIES
// ==================================

const events = [

    {
        title: "National Level Hackathon",
        type: "Hackathon",
        description: "A platform to develop innovative technology solutions.",
        link: ""
    },

    {
        title: "Coding Competition",
        type: "Competition",
        description: "Test your programming and problem-solving skills.",
        link: ""
    },

    {
        title: "Technical Workshop",
        type: "Workshop",
        description: "Learn new technologies from industry professionals.",
        link: ""
    },

    {
        title: "Student Internship Opportunities",
        type: "Internship",
        description: "Explore practical learning and industry exposure.",
        link: ""
    }

];


function displayEvents() {

    const eventList = document.getElementById("eventList");

    eventList.innerHTML = "";

    events.forEach(event => {

        const registration = event.link
            ? `<a href="${event.link}" target="_blank" rel="noopener noreferrer">Register / Learn More</a>`
            : `<small>Registration link to be added</small>`;

        eventList.innerHTML += `
            <div class="card">
                <h3>${event.title}</h3>
                <p>${event.description}</p>
                <small>Category: ${event.type}</small>
                <br>
                ${registration}
            </div>
        `;

    });

}


// ==================================
// MODULE 4: ACADEMIC UPDATES
// ==================================

const notices = [

    {
        title: "Exam & Assessment Reminders",
        message: "Check with your department for exam schedules, assessment dates, and preparation guidance.",
        category: "Exams"
    },

    {
        title: "Assignments & Coursework",
        message: "Keep track of assignment instructions and submission deadlines shared by your instructors.",
        category: "Coursework"
    },

    {
        title: "Classes & Study Resources",
        message: "Look out for timetable updates, lecture materials, and subject-specific study resources.",
        category: "Classes & Resources"
    }

];


function displayNotices() {

    const noticeList = document.getElementById("noticeList");

    noticeList.innerHTML = "";

    notices.forEach(notice => {

        noticeList.innerHTML += `
            <div class="notice">
                <h3>${notice.title}</h3>
                <p>${notice.message}</p>
                <small>Category: ${notice.category}</small>
            </div>
        `;

    });

}


// ==================================
// GLOBAL WEBSITE SEARCH
// ==================================

function searchWebsite() {
    const searchValue = document
        .getElementById("searchBox")
        .value
        .toLowerCase()
        .trim();

    if (!searchValue) {
        alert("Please enter something to search!");
        return;
    }

    const sections = [
        { id: "campus", data: campusLocations },
        { id: "resources", data: resources },
        { id: "opportunities", data: events },
        { id: "notices", data: notices }
    ];

    for (const section of sections) {
        const found = section.data.some(item =>
            Object.values(item).some(value =>
                String(value).toLowerCase().includes(searchValue)
            )
        );

        if (found) {
            document.getElementById(section.id)
                .scrollIntoView({ behavior: "smooth" });
            return;
        }
    }

    alert("No matching information found.");
}

// =====================================
// CAMPUS CONNECT - CAMPUS NAVIGATOR
// =====================================


// 1. CAMPUS MAP CONFIGURATION

// Put your campus map image inside the assets folder.
// Rename it campus-map.png.

const campusImage = "assets/campus-map.png";

// These are example positions.
// Change them to match your actual campus map.
// x and y are percentages of the image dimensions.

const indoorLocations = {
    entrance: { x: 50, y: 88 },
    library: { x: 25, y: 30 },
    canteen: { x: 75, y: 55 },
    lab: { x: 65, y: 25 },
    auditorium: { x: 30, y: 65 },
    floor1: { x: 50, y: 55 },
    floor2: { x: 50, y: 35 }
};


// 2. MAP VARIABLES

let indoorMap;
let outdoorMap;
let campusWidth = 1000;
let campusHeight = 1000;

let characterMarker;
let routeLine;
let animationTimer;
let gpsWatcher;
let cameraStream;
let arGpsWatcher;
let arOrientationHandler;
let arPosition = null;
let arHeading = null;
let arMovementHeading = null;
let arAccuracy = null;
let arTarget = null;

let activeMode = "indoor";
let currentPosition = null;
let currentDestination = null;
let currentRoute = [];


// 3. INITIALISE INDOOR MAP

const campusImageObject = new Image();

campusImageObject.onload = function () {

    campusWidth = campusImageObject.naturalWidth;
    campusHeight = campusImageObject.naturalHeight;

    indoorMap = L.map("campusMap", {
        crs: L.CRS.Simple,
        minZoom: -2,
        maxZoom: 2
    });

    const bounds = [
        [0, 0],
        [campusHeight, campusWidth]
    ];

    L.imageOverlay(campusImage, bounds).addTo(indoorMap);

    indoorMap.fitBounds(bounds);

    // Starting point
    const start = getIndoorPoint("entrance");

    L.marker(start)
        .addTo(indoorMap)
        .bindPopup("Campus Entrance");

    // Add building markers
    Object.keys(indoorLocations).forEach(function (place) {

        const point = getIndoorPoint(place);

        L.marker(point)
            .addTo(indoorMap)
            .bindPopup(place.toUpperCase());

    });

    // Animated student character
    const buddyIcon = L.divIcon({
        html: '<div class="buddy">🎒</div>',
        className: "buddy-marker",
        iconSize: [45, 45],
        iconAnchor: [22, 22]
    });

    characterMarker = L.marker(start, {
        icon: buddyIcon
    }).addTo(indoorMap);

};

campusImageObject.onerror = function () {
    document.getElementById("buddyMessage").innerText =
        "Please add your campus map image to the assets folder.";
};

campusImageObject.src = campusImage;


// Convert image percentages into Leaflet coordinates

function getIndoorPoint(place) {

    const location = indoorLocations[place];

    return [
        campusHeight * (1 - location.y / 100),
        campusWidth * location.x / 100
    ];

}


// 4. INITIALISE OUTDOOR MAP

// Replace these example coordinates with your college
// campus latitude and longitude.

const collegeCenter = [13.133, 77.568];

const outdoorDestinations = {

    library: [13.1332, 77.5682],

    canteen: [13.13378, 77.56820],

    lab: [13.1335, 77.5688],

    auditorium: [13.1325, 77.5678]

};

outdoorMap = L.map("outdoorMap").setView(
    collegeCenter, 18
);

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap contributors"
    }
).addTo(outdoorMap);


// 5. DESTINATION SELECTION

function startNavigation() {

    const destination =
        document.getElementById("destination").value;

    if (!destination) {
        alert("Please select a destination!");
        return;
    }

    currentDestination = destination;

    if (activeMode === "indoor") {

        const start = getIndoorPoint("entrance");
        const end = getIndoorPoint(destination);

        currentRoute = [
            start,
            [
                (start[0] + end[0]) / 2,
                start[1]
            ],
            end
        ];

        drawIndoorRoute();

        animateBuddy();

    } else {

        const end = outdoorDestinations[destination];

        if (!currentPosition) {
            alert("Please enable GPS and get your location first.");
            return;
        }

        drawOutdoorRoute(currentPosition, end);

    }

}


// 6. DRAW INDOOR ROUTE

function drawIndoorRoute() {

    if (routeLine) {
        indoorMap.removeLayer(routeLine);
    }

    routeLine = L.polyline(currentRoute, {
        color: "#2563eb",
        weight: 6,
        dashArray: "10, 10"
    }).addTo(indoorMap);

    indoorMap.fitBounds(routeLine.getBounds(), {
        padding: [40, 40]
    });

    document.getElementById("buddyMessage").innerText =
        "Follow me! Let's find your destination.";

    document.getElementById("directionText").innerText =
        "Follow the blue path.";

    document.getElementById("distanceText").innerText =
        "Indoor route displayed.";
}


// 7. ANIMATE CAMPUS BUDDY

function animateBuddy() {

    if (!characterMarker || !currentRoute.length) {
        return;
    }

    clearInterval(animationTimer);

    let segment = 0;
    let progress = 0;

    animationTimer = setInterval(function () {

        if (segment >= currentRoute.length - 1) {

            clearInterval(animationTimer);

            document.getElementById("buddyMessage").innerText =
                "We have reached our destination! 🎉";

            document.getElementById("directionText").innerText =
                "Destination reached!";

            return;
        }

        const start = currentRoute[segment];
        const end = currentRoute[segment + 1];

        progress += 0.025;

        if (progress >= 1) {
            segment++;
            progress = 0;
        }

        const lat = start[0] +
            (end[0] - start[0]) * progress;

        const lng = start[1] +
            (end[1] - start[1]) * progress;

        characterMarker.setLatLng([lat, lng]);

    }, 100);

}


// 8. SHOW MAP MODE

function showMapMode() {

    stopAR();

    activeMode = "indoor";

    document.getElementById("map-container").style.display =
        "block";

    document.getElementById("campusMap").style.display =
        "block";

    document.getElementById("outdoorMap").style.display =
        "none";

    document.getElementById("ar-container").style.display =
        "none";

    if (indoorMap) {
        setTimeout(function () {
            indoorMap.invalidateSize();
        }, 100);
    }

}


// 9. GPS TRACKING

function startGPS() {
    stopAR();

    if (!navigator.geolocation) {
        alert("GPS is not supported by this browser.");
        return;
    }

    if (!navigator.geolocation.watchPosition) {
        alert("Location tracking is unavailable.");
        return;
    }

    activeMode = "outdoor";

    document.getElementById("campusMap").style.display =
        "none";

    document.getElementById("outdoorMap").style.display =
        "block";

    document.getElementById("map-container").style.display =
        "block";

    setTimeout(function () {
        outdoorMap.invalidateSize();
    }, 100);

    if (gpsWatcher !== undefined) {
        navigator.geolocation.clearWatch(gpsWatcher);
    }

    gpsWatcher = navigator.geolocation.watchPosition(

        function (position) {

            currentPosition = [
                position.coords.latitude,
                position.coords.longitude
            ];

            outdoorMap.setView(currentPosition, 19);

            if (!window.gpsMarker) {

                window.gpsMarker = L.marker(currentPosition)
                    .addTo(outdoorMap)
                    .bindPopup("Your current location");

            } else {

                window.gpsMarker.setLatLng(currentPosition);

            }

            if (currentDestination) {

                drawOutdoorRoute(
                    currentPosition,
                    outdoorDestinations[currentDestination]
                );

            }

        },

        function (error) {

            alert(
                "Unable to get your location. Please allow location access."
            );

        },

        {
            enableHighAccuracy: true,
            maximumAge: 2000,
            timeout: 15000
        }

    );

}


// 10. OUTDOOR ROUTE

function drawOutdoorRoute(start, end) {

    if (routeLine) {
        outdoorMap.removeLayer(routeLine);
    }

    routeLine = L.polyline([start, end], {
        color: "#2563eb",
        weight: 6,
        dashArray: "10, 10"
    }).addTo(outdoorMap);

    L.marker(end)
        .addTo(outdoorMap)
        .bindPopup("Your destination");

    const distance = outdoorMap.distance(start, end);

    document.getElementById("distanceText").innerText =
        "Straight-line distance: " + Math.round(distance) + " metres";

    document.getElementById("directionText").innerText =
        "Follow the route towards your destination.";

    document.getElementById("buddyMessage").innerText =
        "Keep moving! I'm following your location.";

}


// 11. AR CAMERA MODE

async function showARMode(place = null) {
    const mapContainer = document.getElementById("map-container");
    const arContainer = document.getElementById("ar-container");
    const instruction = document.getElementById("arInstruction");
    const selectedDestination = document.getElementById("destination").value;

    stopARResources();
    mapContainer.style.display = "none";
    arContainer.style.display = "block";

    if (place) {
        if (!place.name || !Number.isFinite(place.lat) || !Number.isFinite(place.lng)) {
            instruction.textContent = "This place doesn't have a valid location for AR directions.";
            return;
        }

        arTarget = {
            name: place.name,
            coordinates: [place.lat, place.lng]
        };
    } else {
        if (!selectedDestination || !outdoorDestinations[selectedDestination]) {
            instruction.textContent = "Choose a destination before starting AR navigation.";
            return;
        }

        currentDestination = selectedDestination;
        arTarget = {
            name: document.getElementById("destination").selectedOptions[0].textContent,
            coordinates: outdoorDestinations[selectedDestination]
        };
    }

    activeMode = "outdoor";

    if (!window.isSecureContext) {
        instruction.textContent = "AR needs a secure HTTPS connection (or localhost) to use the camera and GPS.";
        return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        instruction.textContent = "This browser does not support camera access for AR.";
        return;
    }
    if (!navigator.geolocation) {
        instruction.textContent = "This browser does not support GPS location for AR.";
        return;
    }

    let compassPermission = null;
    if (typeof DeviceOrientationEvent !== "undefined" &&
        typeof DeviceOrientationEvent.requestPermission === "function") {
        try {
            compassPermission = DeviceOrientationEvent.requestPermission()
                .catch(() => "denied");
        } catch (error) {
            compassPermission = Promise.resolve("denied");
        }
    }

    try {
        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { exact: "environment" } },
            audio: false
        });

        const camera = document.getElementById("camera");
        camera.srcObject = cameraStream;
        await camera.play();

        if (compassPermission) {
            try {
                if (await compassPermission === "granted") {
                    addAROrientationListener();
                }
            } catch (error) {
                arHeading = null;
            }
        } else if (typeof DeviceOrientationEvent !== "undefined") {
            addAROrientationListener();
        }

        instruction.textContent = "Allow location access. Your guide will move as your position changes.";
        startARGPS();
    } catch (error) {
        stopARResources();
        instruction.textContent = error && (
            error.name === "OverconstrainedError" ||
            error.name === "NotFoundError"
        )
            ? "A rear camera isn't available on this device. Use a phone with a back camera."
            : error && error.message
            ? "AR could not start: " + error.message
            : "AR could not start. Check camera and location permissions.";
    }
}


// 12. STOP CAMERA

function stopARResources() {
    if (arGpsWatcher !== undefined) {
        navigator.geolocation.clearWatch(arGpsWatcher);
        arGpsWatcher = undefined;
    }

    if (arOrientationHandler) {
        window.removeEventListener("deviceorientation", arOrientationHandler, true);
        arOrientationHandler = null;
    }

    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }

    document.getElementById("camera").srcObject = null;
    arPosition = null;
    arHeading = null;
    arMovementHeading = null;
    arAccuracy = null;
    arTarget = null;
    document.getElementById("arBuddy").style.left = "50%";
    document.getElementById("arBuddy").style.top = "66%";
    document.getElementById("arBuddy").style.setProperty("--ar-scale", "1");
    document.getElementById("arArrow").style.setProperty("--ar-rotation", "0deg");
}

function addAROrientationListener() {
    arOrientationHandler = event => {
        const compass = event["webkitCompassHeading"];
        if (Number.isFinite(compass)) {
            arHeading = compass;
        } else if (Number.isFinite(event.alpha)) {
            arHeading = (360 - event.alpha + 360) % 360;
        }
        updateARGuidance();
    };

    window.addEventListener("deviceorientation", arOrientationHandler, true);
}

function startARGPS() {
    arGpsWatcher = navigator.geolocation.watchPosition(
        position => {
            const nextPosition = [position.coords.latitude, position.coords.longitude];
            arAccuracy = position.coords.accuracy;

            if (arPosition && getARDistance(arPosition, nextPosition) > 3) {
                arMovementHeading = getARBearing(arPosition, nextPosition);
            }

            arPosition = nextPosition;
            currentPosition = nextPosition;
            updateARGuidance();
        },
        error => {
            const messages = {
                1: "Location permission was denied. Allow GPS access to move the AR guide.",
                2: "Your location is unavailable. Try again where GPS reception is stronger.",
                3: "GPS timed out. Keep the page open and try again."
            };
            document.getElementById("arInstruction").textContent =
                messages[error.code] || "Unable to read your GPS location.";
        },
        { enableHighAccuracy: true, maximumAge: 1000, timeout: 20000 }
    );
}

function updateARGuidance() {
    if (!arPosition || !arTarget) return;

    const target = arTarget.coordinates;
    const distance = getARDistance(arPosition, target);
    const bearing = getARBearing(arPosition, target);
    const heading = arHeading !== null ? arHeading : arMovementHeading;
    const relativeBearing = heading === null
        ? bearing
        : ((bearing - heading + 540) % 360) - 180;
    const horizontalOffset = Math.max(-1, Math.min(1, relativeBearing / 75));
    const proximity = 1 - Math.min(distance, 500) / 500;
    const guide = document.getElementById("arBuddy");
    const arrow = document.getElementById("arArrow");
    const destinationName = arTarget.name;

    guide.style.left = (50 + horizontalOffset * 32) + "%";
    guide.style.top = (60 + proximity * 17) + "%";
    guide.style.setProperty("--ar-scale", (0.8 + proximity * 0.45).toFixed(2));
    arrow.style.setProperty("--ar-rotation", relativeBearing + "deg");
    document.getElementById("arDistance").textContent =
        destinationName + " · " + (distance < 1000
            ? Math.round(distance) + " m away"
            : (distance / 1000).toFixed(2) + " km away");
    document.getElementById("arAccuracy").textContent =
        Number.isFinite(arAccuracy) ? "GPS accuracy ±" + Math.round(arAccuracy) + " m" : "Waiting for GPS…";

    if (distance < 15) {
        document.getElementById("arInstruction").textContent = "You have arrived at " + destinationName + ".";
    } else if (heading === null) {
        document.getElementById("arInstruction").textContent =
            "Move a few metres to give the guide your walking direction. GPS locations are approximate.";
    } else {
        document.getElementById("arInstruction").textContent =
            "Follow the arrow. Your guide moves with your position and direction.";
    }
}

function getARDistance(start, end) {
    const radians = degrees => degrees * Math.PI / 180;
    const latitudeDelta = radians(end[0] - start[0]);
    const longitudeDelta = radians(end[1] - start[1]);
    const value = Math.sin(latitudeDelta / 2) ** 2 +
        Math.cos(radians(start[0])) * Math.cos(radians(end[0])) *
        Math.sin(longitudeDelta / 2) ** 2;
    return 6371000 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function getARBearing(start, end) {
    const radians = degrees => degrees * Math.PI / 180;
    const latitude1 = radians(start[0]);
    const latitude2 = radians(end[0]);
    const longitudeDelta = radians(end[1] - start[1]);
    const y = Math.sin(longitudeDelta) * Math.cos(latitude2);
    const x = Math.cos(latitude1) * Math.sin(latitude2) -
        Math.sin(latitude1) * Math.cos(latitude2) * Math.cos(longitudeDelta);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

function stopAR() {
    stopARResources();

    document.getElementById("ar-container").style.display =
        "none";

    document.getElementById("map-container").style.display =
        "block";

}


// 13. INDOOR CHECKPOINT DEMO

function scanCheckpoint(checkpoint) {

    if (!indoorLocations[checkpoint]) {
        return;
    }

    clearInterval(animationTimer);

    const position = getIndoorPoint(checkpoint);

    characterMarker.setLatLng(position);

    indoorMap.setView(position, 1);

    document.getElementById("checkpointStatus").innerText =
        "Current checkpoint: " + checkpoint;

    document.getElementById("buddyMessage").innerText =
        "I found your location! Let's continue.";

}

// ==================================
// INITIALISE ALL MODULES
// ==================================

displayCampusLocations(campusLocations);

displayResources(resources);

displayEvents();

displayNotices();

// BMSIT campus map
const bmsitCenter = [13.1339, 77.56802];

const campusMap = L.map("campusMap").setView(bmsitCenter, 18);


// Satellite map using Esri World Imagery
L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
        attribution: 'Tiles &copy; Esri'
    }
).addTo(campusMap);


// CAMPUS CONNECT - BMSIT PHOTO DEMO

const campusPlaces = [
    {
        name: "Main Entrance",
        type: "Campus Entrance",
        lat: 13.1339,
        lng: 77.56802,
        image: "https://image-static.collegedunia.com/public/dashboard_upload/1770041481_WhatsAppImage2025-12-24at12.52.57.jpeg"
    },
    {
        name: "Library",
        type: "Study & Resources",
        lat: 13.13405,
        lng: 77.56812,
        image: "https://image-static.collegedunia.com/public/dashboard_upload/1770041481_WhatsAppImage2025-12-24at10.56.02.jpeg"
    },
    {
        name: "Nandini Cafe",
        type: "Cafe & Refreshments",
        lat: 13.13378,
        lng: 77.56820,
        image: "WhatsApp Image 2026-12-14 at 12.15.30 PM.jpeg"
    },
    {
        name: "Computer Lab",
        type: "Academic Facility",
        lat: 13.13412,
        lng: 77.56792,
        image: "https://image-static.collegedunia.com/public/dashboard_upload/1770041478_WhatsAppImage2025-12-19at16.44.04%281%29.jpeg"
    },
    {
        name: "Academic Block",
        type: "Academic Building",
        lat: 13.13368,
        lng: 77.56808,
        image: "https://image-static.collegedunia.com/public/dashboard_upload/1770041477_WhatsAppImage2025-12-24at09.54.23.jpeg"
    }
];

// Add clickable photo markers
campusPlaces.forEach(place => {

    const marker = L.marker([place.lat, place.lng])
        .addTo(campusMap);

    const directionsAction = `<a href="#ar-container" onclick="showARMode({ name: '${place.name}', lat: ${place.lat}, lng: ${place.lng} }); return false;">Get Directions in AR →</a>`;

    marker.bindPopup(`
        <div style="width:220px">
            <img
                src="${place.image}"
                alt="${place.name}"
                style="width:100%;height:auto;max-height:220px;object-fit:contain;background:#f4f4f4;border-radius:10px;"
            >

            <h3>${place.name}</h3>

            <p>${place.type}</p>

            <small>Demo location - approximate pin</small>

            <br><br>

            ${directionsAction}
        </div>
    `);
});

// Animated student icon
const studentIcon = L.divIcon({
    className: "",
    html: '<div class="student-marker">🧑‍🎓</div>',
    iconSize: [42, 48],
    iconAnchor: [21, 42]
});

let studentMarker = null;
let locationCircle = null;
let watchId = null;

// Start tracking the phone's location
function startTracking() {
    const status = document.getElementById("locationStatus");

    if (!navigator.geolocation) {
        status.textContent = "Your browser does not support GPS location.";
        return;
    }

    if (watchId !== null) {
        return;
    }

    status.textContent = "Finding your location...";

    watchId = navigator.geolocation.watchPosition(
        function(position) {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            const accuracy = position.coords.accuracy;

            const currentPosition = [latitude, longitude];

            if (!studentMarker) {
                studentMarker = L.marker(currentPosition, {
                    icon: studentIcon
                }).addTo(campusMap);

                studentMarker.bindPopup("You are here! 🎓");
            } else {
                studentMarker.setLatLng(currentPosition);
            }

            if (!locationCircle) {
                locationCircle = L.circle(currentPosition, {
                    radius: accuracy,
                    color: "#2563eb",
                    fillOpacity: 0.12
                }).addTo(campusMap);
            } else {
                locationCircle.setLatLng(currentPosition);
                locationCircle.setRadius(accuracy);
            }

            campusMap.panTo(currentPosition);

            status.textContent =
                "Live location active. GPS accuracy: approximately " +
                Math.round(accuracy) + " metres.";
        },

        function(error) {
            status.textContent =
                "Could not access location. Please allow location permission and try again.";

            stopTracking();
        },

        {
            enableHighAccuracy: true,
            maximumAge: 2000,
            timeout: 15000
        }
    );
}

// Stop tracking
function stopTracking() {
    if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId);
        watchId = null;
    }

    document.getElementById("locationStatus").textContent =
        "Live location stopped.";
}

// Small pointer spark effect for the extra-funky page mood.
if (window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    const sparkColors = ["#c9ff57", "#64dcff", "#ff64c8", "#ff7a59"];
    let lastSparkAt = 0;

    document.addEventListener("pointermove", event => {
        const now = performance.now();
        if (now - lastSparkAt < 55) return;
        lastSparkAt = now;

        const spark = document.createElement("span");
        spark.className = "funky-spark";
        spark.style.left = event.clientX + "px";
        spark.style.top = event.clientY + "px";
        spark.style.background =
            sparkColors[Math.floor(Math.random() * sparkColors.length)];
        spark.style.setProperty("--spark-x", (Math.random() * 26 - 13).toFixed(0) + "px");
        spark.style.setProperty("--spark-y", (Math.random() * 26 - 13).toFixed(0) + "px");
        document.body.appendChild(spark);

        window.setTimeout(() => spark.remove(), 650);
    });
}

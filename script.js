/* =========================
   SKILLBRIDGE DATA
========================= */

const opportunities = [
    {
        id: 1,
        title: "Frontend Developer Intern",
        company: "TechNova Solutions",
        category: "internship",
        mode: "Remote",
        location: "Remote",
        duration: "3 Months",
        description: "Build modern responsive web interfaces and work with frontend technologies.",
        skills: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
        id: 2,
        title: "Full Stack Web Developer Intern",
        company: "WebSphere Labs",
        category: "internship",
        mode: "Remote",
        location: "Remote",
        duration: "6 Months",
        description: "Work on complete web applications using frontend and backend technologies.",
        skills: ["HTML", "CSS", "JavaScript", "React", "SQL"]
    },
    {
        id: 3,
        title: "Java Software Developer",
        company: "CodeCraft Pvt. Ltd.",
        category: "job",
        mode: "On-site",
        location: "Bangalore",
        duration: "Full Time",
        description: "Develop scalable Java applications and backend services.",
        skills: ["Java", "SQL", "Git", "DSA"]
    },
    {
        id: 4,
        title: "Python Developer Intern",
        company: "DataSphere Technologies",
        category: "internship",
        mode: "Hybrid",
        location: "Hybrid",
        duration: "4 Months",
        description: "Develop Python applications and work with databases.",
        skills: ["Python", "SQL", "Git"]
    },
    {
        id: 5,
        title: "AI Innovation Hackathon",
        company: "Innovation Hub",
        category: "hackathon",
        mode: "Online",
        location: "Online",
        duration: "48 Hours",
        description: "Build innovative AI-powered solutions and compete with developers.",
        skills: ["Python", "AI", "Cloud", "Machine Learning"]
    },
    {
        id: 6,
        title: "Cloud Computing Fundamentals",
        company: "Skill Academy",
        category: "course",
        mode: "Online",
        location: "Online",
        duration: "8 Weeks",
        description: "Learn cloud computing concepts and modern cloud infrastructure.",
        skills: ["Cloud", "Linux"]
    },
    {
        id: 7,
        title: "React Developer Internship",
        company: "PixelWorks",
        category: "internship",
        mode: "On-site",
        location: "Delhi",
        duration: "6 Months",
        description: "Create modern React applications and responsive interfaces.",
        skills: ["JavaScript", "React", "HTML", "CSS"]
    },
    {
        id: 8,
        title: "Data Analyst Internship",
        company: "Insight Analytics",
        category: "internship",
        mode: "On-site",
        location: "Pune",
        duration: "3 Months",
        description: "Analyze business data and create useful insights.",
        skills: ["Python", "SQL"]
    },
    {
        id: 9,
        title: "C++ Software Developer",
        company: "NextGen Systems",
        category: "job",
        mode: "On-site",
        location: "Pune",
        duration: "Full Time",
        description: "Develop high-performance software using C++.",
        skills: ["C++", "Git", "DSA"]
    },
    {
        id: 10,
        title: "UI/UX Design Internship",
        company: "Creative Minds",
        category: "internship",
        mode: "Remote",
        location: "Remote",
        duration: "3 Months",
        description: "Design user-friendly digital experiences and interfaces.",
        skills: ["UI/UX", "Communication"]
    },
    {
        id: 11,
        title: "Google Cloud Study Program",
        company: "Cloud Community",
        category: "course",
        mode: "Online",
        location: "Online",
        duration: "6 Weeks",
        description: "Learn cloud technologies through practical learning activities.",
        skills: ["Cloud", "Linux"]
    },
    {
        id: 12,
        title: "Cyber Security Beginner Program",
        company: "SecureTech",
        category: "course",
        mode: "Online",
        location: "Online",
        duration: "10 Weeks",
        description: "Learn cybersecurity fundamentals, Linux and Python.",
        skills: ["Linux", "Python"]
    },
    {
        id: 13,
        title: "Java Full Stack Bootcamp",
        company: "Code Academy",
        category: "course",
        mode: "Online",
        location: "Online",
        duration: "12 Weeks",
        description: "Learn Java full-stack development from frontend to backend.",
        skills: ["Java", "SQL", "HTML", "CSS", "JavaScript"]
    },
    {
        id: 14,
        title: "Campus AI Hackathon",
        company: "Student Innovation Network",
        category: "hackathon",
        mode: "Online",
        location: "Online",
        duration: "36 Hours",
        description: "Build AI solutions for real-world student problems.",
        skills: ["Python", "AI", "Machine Learning", "Communication"]
    },
    {
        id: 15,
        title: "Junior Frontend Developer",
        company: "DigitalWave",
        category: "job",
        mode: "On-site",
        location: "Mumbai",
        duration: "Full Time",
        description: "Join a frontend team and build high-quality user interfaces.",
        skills: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
        id: 16,
        title: "Backend Developer Intern",
        company: "ServerStack",
        category: "internship",
        mode: "On-site",
        location: "Bangalore",
        duration: "5 Months",
        description: "Build backend services, APIs and database systems.",
        skills: ["JavaScript", "SQL", "Git"]
    },
    {
        id: 17,
        title: "Machine Learning Internship",
        company: "AI Labs India",
        category: "internship",
        mode: "Remote",
        location: "Remote",
        duration: "6 Months",
        description: "Work on machine learning models and data-driven solutions.",
        skills: ["Python", "Machine Learning", "AI", "SQL"]
    },
    {
        id: 18,
        title: "Open Source Contribution Program",
        company: "OpenCode Community",
        category: "hackathon",
        mode: "Online",
        location: "Online",
        duration: "4 Weeks",
        description: "Contribute to real open-source projects and improve your Git skills.",
        skills: ["Git", "JavaScript", "Python"]
    },
    {
        id: 19,
        title: "Communication & Career Skills",
        company: "CareerBoost",
        category: "course",
        mode: "Online",
        location: "Online",
        duration: "4 Weeks",
        description: "Improve communication and professional career skills.",
        skills: ["Communication"]
    },
    {
        id: 20,
        title: "Software Engineering Graduate Role",
        company: "FutureTech",
        category: "job",
        mode: "On-site",
        location: "Hyderabad",
        duration: "Full Time",
        description: "Work with engineering teams to build production software.",
        skills: ["Java", "Python", "SQL", "Git", "DSA"]
    }
];

/* =========================
   PROFILE
========================= */

let profile = {
    name: "",
    email: "",
    college: "",
    course: "",
    year: "",
    location: "",
    career: "",
    bio: "",
    github: "",
    linkedin: "",
    photo: ""
};

let savedOpportunities =
    JSON.parse(localStorage.getItem("skillbridgeSaved")) || [];

let currentResults = [];

/* =========================
   PROFILE FUNCTIONS
========================= */

function loadProfile() {
    const saved = JSON.parse(localStorage.getItem("skillbridgeProfile"));

    if (saved) {
        profile = {...profile, ...saved};
    }

    document.getElementById("fullName").value = profile.name;
    document.getElementById("email").value = profile.email;
    document.getElementById("college").value = profile.college;
    document.getElementById("course").value = profile.course;
    document.getElementById("year").value = profile.year;
    document.getElementById("location").value = profile.location;
    document.getElementById("careerInterest").value = profile.career;
    document.getElementById("bio").value = profile.bio;
    document.getElementById("github").value = profile.github;
    document.getElementById("linkedin").value = profile.linkedin;

    updatePhotoPreview();
    updateProfileDashboard();
}

function openProfile() {
    document.getElementById("profileModal").classList.add("show");
}

function closeProfile() {
    document.getElementById("profileModal").classList.remove("show");
}

function saveProfile() {

    profile.name = document.getElementById("fullName").value.trim();
    profile.email = document.getElementById("email").value.trim();
    profile.college = document.getElementById("college").value.trim();
    profile.course = document.getElementById("course").value.trim();
    profile.year = document.getElementById("year").value;
    profile.location = document.getElementById("location").value.trim();
    profile.career = document.getElementById("careerInterest").value;
    profile.bio = document.getElementById("bio").value.trim();
    profile.github = document.getElementById("github").value.trim();
    profile.linkedin = document.getElementById("linkedin").value.trim();

    localStorage.setItem("skillbridgeProfile", JSON.stringify(profile));

    updateProfileDashboard();
    closeProfile();

    alert("✅ Profile saved successfully!");
}

document.getElementById("profilePhoto").addEventListener("change", function(e) {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(event) {
        profile.photo = event.target.result;

        document.getElementById("profilePhotoPreview").innerHTML =
            `<img src="${profile.photo}" alt="Profile">`;

        localStorage.setItem("skillbridgeProfile", JSON.stringify(profile));

        updateProfileDashboard();
    };

    reader.readAsDataURL(file);
});

function updatePhotoPreview() {

    const preview = document.getElementById("profilePhotoPreview");
    const avatar = document.getElementById("profileAvatar");

    if (profile.photo) {
        preview.innerHTML = `<img src="${profile.photo}" alt="Profile">`;
        avatar.innerHTML = `<img src="${profile.photo}" alt="Profile">`;
    } else {
        preview.innerHTML = "👤";
        avatar.innerHTML = "👤";
    }
}

function updateProfileDashboard() {

    const name =
        profile.name || "Your Name";

    document.getElementById("profileName").textContent = name;

    document.getElementById("profileEducation").textContent =
        profile.course && profile.college
            ? `${profile.course} • ${profile.college}`
            : "Complete your profile";

    document.getElementById("profileLocation").textContent =
        profile.location
            ? `📍 ${profile.location}`
            : "📍 Add your location";

    const fields = [
        profile.name,
        profile.email,
        profile.college,
        profile.course,
        profile.year,
        profile.location,
        profile.career,
        profile.bio,
        profile.github,
        profile.linkedin
    ];

    const completed = fields.filter(Boolean).length;
    const percent = Math.round((completed / fields.length) * 100);

    document.getElementById("profilePercent").textContent = percent + "%";
    document.getElementById("profileProgressBar").style.width = percent + "%";

    document.getElementById("profileSkillCount").textContent =
        getSelectedSkills().length;

    updatePhotoPreview();
    updateDashboardStats();
}

/* =========================
   SKILLS
========================= */

function normalizeSkill(skill) {
    return skill.trim().toLowerCase();
}

function getSelectedSkills() {

    return [...document.querySelectorAll(".skill.selected")]
        .map(btn => btn.dataset.skill);
}

function updateSkillCount() {

    const count = getSelectedSkills().length;

    document.getElementById("selectedSkillCount").textContent = count;
    document.getElementById("profileSkillCount").textContent = count;
}

function toggleSkill(button) {

    button.classList.toggle("selected");

    updateSkillCount();
    updateProfileDashboard();
}

function getMatchedSkills(userSkills, requiredSkills) {

    const user = userSkills.map(normalizeSkill);

    return requiredSkills.filter(skill =>
        user.includes(normalizeSkill(skill))
    );
}

function getMissingSkills(userSkills, requiredSkills) {

    const user = userSkills.map(normalizeSkill);

    return requiredSkills.filter(skill =>
        !user.includes(normalizeSkill(skill))
    );
}

/* =========================
   SMART MATCHING
========================= */

function calculateMatch(userSkills, opportunity) {

    if (!userSkills.length) return 0;

    const required = opportunity.skills;

    const matched = getMatchedSkills(userSkills, required);

    let score = (matched.length / required.length) * 100;

    /* Career interest bonus */
    if (profile.career) {

        const career = profile.career.toLowerCase();
        const title = opportunity.title.toLowerCase();

        if (
            title.includes(career.split(" ")[0]) ||
            career.includes("developer") && title.includes("developer") ||
            career.includes("data") && title.includes("data") ||
            career.includes("ai") && (
                title.includes("ai") ||
                title.includes("machine")
            )
        ) {
            score += 12;
        }
    }

    /* Education/profile bonus */
    if (profile.college) {
        score += 2;
    }

    return Math.min(99, Math.round(score));
}

function getResults() {

    const skills = getSelectedSkills();

    return opportunities
        .map(opportunity => ({
            ...opportunity,
            match: calculateMatch(skills, opportunity),
            matched: getMatchedSkills(skills, opportunity.skills),
            missing: getMissingSkills(skills, opportunity.skills)
        }))
        .sort((a,b) => b.match - a.match);
}

/* =========================
   DISPLAY OPPORTUNITIES
========================= */

function categoryName(category) {

    const names = {
        internship: "Internship",
        job: "Job",
        course: "Course",
        hackathon: "Hackathon"
    };

    return names[category] || category;
}

function createOpportunityCard(opportunity) {

    const saved = savedOpportunities.includes(opportunity.id);

    return `
        <div class="opportunity-card">

            <div class="card-top">
                <span class="type-badge">
                    ${categoryName(opportunity.category)}
                </span>

                <button
                    class="save-btn ${saved ? "saved" : ""}"
                    onclick="toggleSave(${opportunity.id})"
                    title="Save opportunity"
                >
                    ${saved ? "⭐" : "☆"}
                </button>
            </div>

            <h3>${opportunity.title}</h3>

            <div class="company">
                🏢 ${opportunity.company}
            </div>

            <div class="card-location">
                📍 ${opportunity.location} &nbsp; • &nbsp; ⏱ ${opportunity.duration}
            </div>

            <p>${opportunity.description}</p>

            <div class="mini-skills">
                ${opportunity.skills.map(skill =>
                    `<span>${skill}</span>`
                ).join("")}
            </div>

            <div class="match-score">
                <span>Skill Match</span>
                <strong>${opportunity.match || 0}%</strong>
            </div>

            <div class="card-progress">
                <div style="width:${opportunity.match || 0}%"></div>
            </div>

            <div class="card-actions">
                <button
                    class="view-btn"
                    onclick="viewOpportunity(${opportunity.id})"
                >
                    View Details
                </button>

                <button
                    class="primary-btn"
                    onclick="applyOpportunity(${opportunity.id})"
                >
                    Apply
                </button>
            </div>

        </div>
    `;
}

function displayOpportunities(list = opportunities) {

    const grid = document.getElementById("opportunityGrid");

    if (!list.length) {

        grid.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:50px;">
                <h3>😕 No opportunities found</h3>
                <p>Try changing your search or filters.</p>
            </div>
        `;

        return;
    }

    grid.innerHTML = list
        .map(createOpportunityCard)
        .join("");
}

/* =========================
   FIND MATCHES
========================= */

function findMatches() {

    const skills = getSelectedSkills();

    if (!skills.length) {

        document.getElementById("matchMessage").textContent =
            "Please select at least one skill.";

        document.getElementById("recommendationText").textContent =
            "Select your skills to get personalized recommendations.";

        displayOpportunities(
            opportunities.map(op => ({
                ...op,
                match: 0
            }))
        );

        return;
    }

    currentResults = getResults();

    const bestMatch = currentResults[0];

    document.getElementById("matchMessage").textContent =
        `Great! We found ${currentResults.filter(x => x.match >= 40).length} relevant opportunities for you.`;

    document.getElementById("overallMatch").textContent =
        bestMatch.match + "%";

    document.getElementById("recommendationText").textContent =
        `Based on your skills, ${bestMatch.title} is your strongest current match.`;

    displayOpportunities(currentResults);

    displayTopMatches(currentResults.slice(0,3));

    updateSkillGap(currentResults);

    updateCareerRecommendation(currentResults);

    updateDashboardStats();

    document.getElementById("result").scrollIntoView({
        behavior: "smooth"
    });
}

/* =========================
   TOP MATCHES
========================= */

function displayTopMatches(results) {

    const container = document.getElementById("topMatches");

    container.innerHTML = results.map(opportunity => `
        <div class="opportunity-card">

            <div class="card-top">
                <span class="type-badge">
                    ${categoryName(opportunity.category)}
                </span>

                <strong style="color:#16a36e;">
                    ${opportunity.match}%
                </strong>
            </div>

            <h3>${opportunity.title}</h3>

            <div class="company">${opportunity.company}</div>

            <p>
                ${opportunity.matched.length}
                of
                ${opportunity.skills.length}
                required skills matched.
            </p>

            <button
                class="primary-btn"
                style="width:100%;margin-top:15px;"
                onclick="viewOpportunity(${opportunity.id})"
            >
                Why This Match? →
            </button>

        </div>
    `).join("");
}

/* =========================
   WHY THIS MATCH
========================= */

function viewOpportunity(id) {

    const opportunity = opportunities.find(x => x.id === id);

    if (!opportunity) return;

    const skills = getSelectedSkills();

    const match = calculateMatch(skills, opportunity);

    const matched = getMatchedSkills(skills, opportunity.skills);

    const missing = getMissingSkills(skills, opportunity.skills);

    const detail = document.getElementById("opportunityDetail");

    detail.innerHTML = `

        <div class="detail-head">

            <span class="type-badge">
                ${categoryName(opportunity.category)}
            </span>

            <h2>${opportunity.title}</h2>

            <div class="detail-company">
                🏢 ${opportunity.company}
            </div>

        </div>

        <div class="detail-meta">
            <span>📍 ${opportunity.location}</span>
            <span>💼 ${opportunity.mode}</span>
            <span>⏱ ${opportunity.duration}</span>
            <span>🎯 ${match}% Match</span>
        </div>

        <p>${opportunity.description}</p>

        <div class="why-match">

            <h4>💡 Why This Match?</h4>

            ${
                matched.length
                ? `<p class="match-good">
                    ✓ You already have:
                    ${matched.join(", ")}
                </p>`
                : `<p class="match-missing">
                    No required skill matched yet.
                </p>`
            }

            ${
                missing.length
                ? `<p class="match-missing">
                    📈 Improve:
                    ${missing.join(", ")}
                </p>`
                : `<p class="match-good">
                    🎉 You have all the required skills!
                </p>`
            }

        </div>

        <h3>Required Skills</h3>

        <div class="required-skills" style="margin:12px 0 25px;">
            ${opportunity.skills.map(skill =>
                `<span>${skill}</span>`
            ).join("")}
        </div>

        <button
            class="primary-btn full-btn"
            onclick="applyOpportunity(${opportunity.id})"
        >
            🚀 Apply Now
        </button>
    `;

    document.getElementById("opportunityModal").classList.add("show");
}

function closeOpportunity() {
    document.getElementById("opportunityModal").classList.remove("show");
}

function applyOpportunity(id) {

    const opportunity = opportunities.find(x => x.id === id);

    if (!opportunity) return;

    alert(
        `🚀 Application started!\n\n${opportunity.title}\n${opportunity.company}\n\nDemo mode: In a real platform, this button would redirect to the application page.`
    );
}

/* =========================
   SAVE OPPORTUNITIES
========================= */

function toggleSave(id) {

    if (savedOpportunities.includes(id)) {

        savedOpportunities =
            savedOpportunities.filter(item => item !== id);

    } else {

        savedOpportunities.push(id);
    }

    localStorage.setItem(
        "skillbridgeSaved",
        JSON.stringify(savedOpportunities)
    );

    displaySavedOpportunities();

    if (currentResults.length) {
        displayOpportunities(currentResults);
    } else {
        displayOpportunities(
            opportunities.map(op => ({
                ...op,
                match: 0
            }))
        );
    }

    updateDashboardStats();
}

function displaySavedOpportunities() {

    const container =
        document.getElementById("savedOpportunities");

    const saved = opportunities
        .filter(op => savedOpportunities.includes(op.id))
        .map(op => ({
            ...op,
            match: calculateMatch(getSelectedSkills(), op)
        }));

    if (!saved.length) {

        container.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:40px;background:white;border-radius:16px;">
                <h3>⭐ No saved opportunities yet</h3>
                <p>Click ☆ on an opportunity to save it.</p>
            </div>
        `;

        return;
    }

    container.innerHTML =
        saved.map(createOpportunityCard).join("");
}

/* =========================
   SEARCH & FILTER
========================= */

function filterOpportunities() {

    const search =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    const category =
        document.getElementById("categoryFilter").value;

    const mode =
        document.getElementById("modeFilter").value;

    const minimum =
        document.getElementById("matchFilter").value;

    const results =
        currentResults.length
            ? currentResults
            : opportunities.map(op => ({
                ...op,
                match: calculateMatch(getSelectedSkills(), op)
            }));

    const filtered = results.filter(opportunity => {

        const searchable = `
            ${opportunity.title}
            ${opportunity.company}
            ${opportunity.description}
            ${opportunity.location}
            ${opportunity.skills.join(" ")}
        `.toLowerCase();

        const matchesSearch =
            searchable.includes(search);

        const matchesCategory =
            category === "all" ||
            opportunity.category === category;

        const matchesMode =
            mode === "all" ||
            opportunity.mode === mode;

        const matchesScore =
            minimum === "all" ||
            opportunity.match >= Number(minimum);

        return (
            matchesSearch &&
            matchesCategory &&
            matchesMode &&
            matchesScore
        );
    });

    displayOpportunities(filtered);
}

/* =========================
   SKILL GAP
========================= */

function updateSkillGap(results) {

    const selected =
        getSelectedSkills().map(normalizeSkill);

    const counter = {};

    results
        .filter(op => op.match >= 40)
        .slice(0,8)
        .forEach(op => {

            op.missing.forEach(skill => {

                const key = normalizeSkill(skill);

                if (!selected.includes(key)) {
                    counter[skill] =
                        (counter[skill] || 0) + 1;
                }
            });
        });

    const sorted =
        Object.entries(counter)
        .sort((a,b) => b[1] - a[1])
        .slice(0,8);

    const container =
        document.getElementById("skillGapList");

    if (!sorted.length) {

        container.innerHTML = `
            <span class="empty-gap">
                🎉 Your selected skills cover the major requirements!
            </span>
        `;

        return;
    }

    container.innerHTML =
        sorted.map(([skill,count]) =>
            `<span class="gap-chip">
                ${skill} • appears in ${count} recommendations
            </span>`
        ).join("");
}

/* =========================
   CAREER RECOMMENDATION
========================= */

function updateCareerRecommendation(results) {

    if (!results.length) return;

    const skills = getSelectedSkills().map(normalizeSkill);

    let recommendation =
        "Software Developer";

    let reason =
        "Your selected skills indicate a strong software development foundation.";

    if (
        skills.includes("react") ||
        skills.includes("javascript") ||
        skills.includes("html")
    ) {
        recommendation = "Frontend Developer";
        reason = "Your web technologies make you a strong candidate for frontend opportunities.";
    }

    if (
        skills.includes("java") &&
        (skills.includes("sql") || skills.includes("dsa"))
    ) {
        recommendation = "Java Software Developer";
        reason = "Java combined with SQL/DSA is a strong foundation for software engineering roles.";
    }

    if (
        skills.includes("python") &&
        skills.includes("sql")
    ) {
        recommendation = "Data Analyst / Python Developer";
        reason = "Python and SQL are highly useful for data analysis and backend development.";
    }

    if (
        skills.includes("python") &&
        (
            skills.includes("ai") ||
            skills.includes("machine learning")
        )
    ) {
        recommendation = "AI / Machine Learning Engineer";
        reason = "Your Python + AI/ML combination aligns strongly with intelligent application development.";
    }

    if (
        skills.includes("cloud") &&
        skills.includes("linux")
    ) {
        recommendation = "Cloud Engineer";
        reason = "Cloud and Linux skills provide a strong foundation for cloud infrastructure roles.";
    }

    document.getElementById("careerRecommendation").textContent =
        recommendation;

    document.getElementById("careerReason").textContent =
        reason;
}

/* =========================
   DASHBOARD STATS
========================= */

function updateDashboardStats() {

    document.getElementById("savedCount").textContent =
        savedOpportunities.length;

    const skills = getSelectedSkills();

    if (!skills.length) {

        document.getElementById("profileBestMatch").textContent =
            "0%";

        return;
    }

    const results = getResults();

    if (results.length) {

        document.getElementById("profileBestMatch").textContent =
            results[0].match + "%";
    }
}

/* =========================
   CLOSE MODAL ON BACKDROP
========================= */

document.addEventListener("click", function(e) {

    if (e.target.id === "profileModal") {
        closeProfile();
    }

    if (e.target.id === "opportunityModal") {
        closeOpportunity();
    }
});

document.addEventListener("keydown", function(e) {

    if (e.key === "Escape") {
        closeProfile();
        closeOpportunity();
    }
});

/* =========================
   INITIALIZE
========================= */

document.addEventListener("DOMContentLoaded", function() {

    loadProfile();

    displayOpportunities(
        opportunities.map(op => ({
            ...op,
            match: 0
        }))
    );

    displaySavedOpportunities();

    updateSkillCount();

    document
        .getElementById("searchInput")
        .addEventListener("input", filterOpportunities);

    document
        .getElementById("categoryFilter")
        .addEventListener("change", filterOpportunities);

    document
        .getElementById("modeFilter")
        .addEventListener("change", filterOpportunities);

    document
        .getElementById("matchFilter")
        .addEventListener("change", filterOpportunities);

});

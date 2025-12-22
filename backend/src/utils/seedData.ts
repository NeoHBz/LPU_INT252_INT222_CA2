import { ACTIVITY_COLORS } from "../constants/colors.js";

const RAW_SEED_DATA = [
    // --- Morning Routine (Daily) ---
    {
        name: "Wake Up",
        description: "Rise and shine!",
        activityType: "LifeStyle",
        energyRequired: "Low",
        isFixed: true,
        repeatDays: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
        ],
        icon: "Sun",
        fixedSchedules: [
            { dayOfWeek: "Monday", startTime: "06:30", endTime: "06:45" },
            { dayOfWeek: "Tuesday", startTime: "06:30", endTime: "06:45" },
            { dayOfWeek: "Wednesday", startTime: "06:30", endTime: "06:45" },
            { dayOfWeek: "Thursday", startTime: "06:30", endTime: "06:45" },
            { dayOfWeek: "Friday", startTime: "06:30", endTime: "06:45" },
            { dayOfWeek: "Saturday", startTime: "06:30", endTime: "06:45" },
            { dayOfWeek: "Sunday", startTime: "06:30", endTime: "06:45" },
        ],
    },
    {
        name: "Morning Freshness",
        description: "Shower & Essentials",
        activityType: "LifeStyle",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
        ],
        icon: "ShowerHead",
        fixedSchedules: [
            { dayOfWeek: "Monday", startTime: "06:45", endTime: "07:00" },
            { dayOfWeek: "Tuesday", startTime: "06:45", endTime: "07:00" },
            { dayOfWeek: "Wednesday", startTime: "06:45", endTime: "07:00" },
            { dayOfWeek: "Thursday", startTime: "06:45", endTime: "07:00" },
            { dayOfWeek: "Friday", startTime: "06:45", endTime: "07:00" },
            { dayOfWeek: "Saturday", startTime: "06:45", endTime: "07:00" },
            { dayOfWeek: "Sunday", startTime: "06:45", endTime: "07:00" },
        ],
    },
    {
        name: "Breakfast",
        description: "Fuel for the day",
        activityType: "LifeStyle",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
        ],
        icon: "Coffee",
        fixedSchedules: [
            { dayOfWeek: "Monday", startTime: "07:15", endTime: "07:45" },
            { dayOfWeek: "Tuesday", startTime: "07:15", endTime: "07:45" },
            { dayOfWeek: "Wednesday", startTime: "07:15", endTime: "07:45" },
            { dayOfWeek: "Thursday", startTime: "07:15", endTime: "07:45" },
            { dayOfWeek: "Friday", startTime: "07:15", endTime: "07:45" },
            { dayOfWeek: "Saturday", startTime: "07:15", endTime: "07:45" },
            { dayOfWeek: "Sunday", startTime: "07:15", endTime: "07:45" },
        ],
    },
    // --- Fixed Class Schedule (Monday) ---
    // INT222: ADVANCED WEB DEVELOPMENT (2 hours split)
    {
        name: "INT222",
        description: "Lecture - ADVANCED WEB DEVELOPMENT",
        activityType: "Classes",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: ["Monday"],
        icon: "Book",
        fixedSchedules: [
            { dayOfWeek: "Monday", startTime: "14:00", endTime: "15:00" },
            { dayOfWeek: "Monday", startTime: "15:00", endTime: "16:00" }, // Split part 2
        ],
    },
    // --- Fixed Class Schedule (Tuesday) ---
    // PEV301: VERBAL ABILITY (2 hours split)
    {
        name: "PEV301",
        description: "Tutorial - VERBAL ABILITY",
        activityType: "Classes",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: ["Tuesday"],
        icon: "Book",
        fixedSchedules: [
            { dayOfWeek: "Tuesday", startTime: "10:00", endTime: "11:00" },
            { dayOfWeek: "Tuesday", startTime: "11:00", endTime: "12:00" }, // Split part 2
        ],
    },
    // INT331: FUNDAMENTALS OF DEVOPS
    {
        name: "INT331",
        description: "Lecture - FUNDAMENTALS OF DEVOPS",
        activityType: "Classes",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: ["Tuesday"],
        icon: "Book",
        fixedSchedules: [{ dayOfWeek: "Tuesday", startTime: "13:00", endTime: "14:00" }],
    },
    // INT252: WEB APP DEVELOPMENT WITH REACTJS (2 hours split)
    {
        name: "INT252",
        description: "Lecture - WEB APP DEVELOPMENT WITH REACTJS",
        activityType: "Classes",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: ["Tuesday"],
        icon: "Book",
        fixedSchedules: [
            { dayOfWeek: "Tuesday", startTime: "14:00", endTime: "15:00" },
            { dayOfWeek: "Tuesday", startTime: "15:00", endTime: "16:00" }, // Split part 2
        ],
    },

    // --- Fixed Class Schedule (Wednesday) ---
    // INT331: FUNDAMENTALS OF DEVOPS
    {
        name: "INT331",
        description: "Lecture - FUNDAMENTALS OF DEVOPS",
        activityType: "Classes",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: ["Wednesday"],
        icon: "Book",
        fixedSchedules: [
            { dayOfWeek: "Wednesday", startTime: "13:00", endTime: "14:00" },
        ],
    },
    // PEV301: VERBAL ABILITY
    {
        name: "PEV301",
        description: "Lecture - VERBAL ABILITY",
        activityType: "Classes",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: ["Wednesday"],
        icon: "Book",
        fixedSchedules: [
            { dayOfWeek: "Wednesday", startTime: "15:00", endTime: "16:00" },
        ],
    },

    // --- Fixed Class Schedule (Thursday) ---
    // PEV301: VERBAL ABILITY
    {
        name: "PEV301",
        description: "Lecture - VERBAL ABILITY",
        activityType: "Classes",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: ["Thursday"],
        icon: "Book",
        fixedSchedules: [{ dayOfWeek: "Thursday", startTime: "09:00", endTime: "10:00" }],
    },
    // INT222: ADVANCED WEB DEVELOPMENT (2 hours split)
    {
        name: "INT222",
        description: "Practical - ADVANCED WEB DEVELOPMENT",
        activityType: "Classes",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: ["Thursday"],
        icon: "Book",
        fixedSchedules: [
            { dayOfWeek: "Thursday", startTime: "10:00", endTime: "11:00" },
            { dayOfWeek: "Thursday", startTime: "11:00", endTime: "12:00" }, // Split part 2
        ],
    },
    // INT331: FUNDAMENTALS OF DEVOPS
    {
        name: "INT331",
        description: "Practical - FUNDAMENTALS OF DEVOPS",
        activityType: "Classes",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: ["Thursday"],
        icon: "Book",
        fixedSchedules: [{ dayOfWeek: "Thursday", startTime: "13:00", endTime: "14:00" }],
    },

    // --- Fixed Class Schedule (Friday) ---
    // PEAS05: ANALYTICAL - V
    {
        name: "PEAS05",
        description: "Lecture - ANALYTICAL - V",
        activityType: "Classes",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: ["Friday"],
        icon: "Book",
        fixedSchedules: [
            { dayOfWeek: "Friday", startTime: "10:00", endTime: "11:00" },
            { dayOfWeek: "Friday", startTime: "11:00", endTime: "12:00" }, // Split part 2 (if 2h) - Assuming 2h based on slot width in original image
        ],
    },
    // INT331: FUNDAMENTALS OF DEVOPS
    {
        name: "INT331",
        description: "Practical - FUNDAMENTALS OF DEVOPS",
        activityType: "Classes",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: ["Friday"],
        icon: "Book",
        fixedSchedules: [{ dayOfWeek: "Friday", startTime: "13:00", endTime: "14:00" }],
    },
    // INT252: WEB APP DEVELOPMENT WITH REACTJS (2 hours split)
    {
        name: "INT252",
        description: "Practical - WEB APP DEVELOPMENT WITH REACTJS",
        activityType: "Classes",
        energyRequired: "Medium",
        isFixed: true,
        repeatDays: ["Friday"],
        icon: "Book",
        fixedSchedules: [
            { dayOfWeek: "Friday", startTime: "14:00", endTime: "15:00" },
            { dayOfWeek: "Friday", startTime: "15:00", endTime: "16:00" }, // Split part 2
        ],
    },

    // --- Fixed Class Schedule (Saturday - Makeup) ---
    {
        name: "Makeup Class",
        description: "Room KO025",
        activityType: "Classes",
        energyRequired: "Low",
        isFixed: true,
        repeatDays: ["Saturday"],
        icon: "Book",
        fixedSchedules: [
            { dayOfWeek: "Saturday", startTime: "11:00", endTime: "12:00" }, // Split 3h -> 11-12, 12-13, 13-14
            { dayOfWeek: "Saturday", startTime: "12:00", endTime: "13:00" },
            { dayOfWeek: "Saturday", startTime: "13:00", endTime: "14:00" },
        ],
    },

    // --- Flexible Studying Activities (From Subject List) ---
    // Excluded: CSE443, PEMS08
    {
        name: "CHE110 - Environmental Studies",
        activityType: "Studying",
        energyRequired: "Low",
        isFixed: false,
        repeatDays: ["Saturday", "Sunday"],
        icon: "Book",
        flexibleConfig: { priority: "Low", minimumDuration: 30 },
    },
    {
        name: "INT108 - Python Programming",
        activityType: "Studying",
        energyRequired: "High",
        isFixed: false,
        repeatDays: ["Monday", "Wednesday", "Friday"],
        icon: "Code",
        flexibleConfig: { priority: "High", minimumDuration: 60 },
    },
    {
        name: "MTH174 - Engineering Mathematics",
        activityType: "Studying",
        energyRequired: "High",
        isFixed: false,
        repeatDays: ["Tuesday", "Thursday", "Saturday"],
        icon: "Calculator",
        flexibleConfig: { priority: "High", minimumDuration: 60 },
    },
    {
        name: "CSE101 - Computer Programming",
        activityType: "Coding",
        energyRequired: "High",
        isFixed: false,
        repeatDays: ["Monday", "Wednesday", "Saturday"],
        icon: "Code",
        flexibleConfig: { priority: "High", minimumDuration: 90 },
    },
    {
        name: "INT306 - Database Management Systems",
        activityType: "Studying",
        energyRequired: "Medium",
        isFixed: false,
        repeatDays: ["Tuesday", "Friday"],
        icon: "Database",
        flexibleConfig: { priority: "Medium", minimumDuration: 45 },
    },
    {
        name: "CSE205 - Data Structures And Algorithms",
        activityType: "Coding",
        energyRequired: "High",
        isFixed: false,
        repeatDays: ["Saturday", "Sunday"],
        icon: "Code",
        flexibleConfig: { priority: "High", minimumDuration: 120 },
    },
    {
        name: "CSE316 - Operating Systems",
        activityType: "Studying",
        energyRequired: "Medium",
        isFixed: false,
        repeatDays: ["Monday", "Thursday"],
        icon: "Cpu",
        flexibleConfig: { priority: "Medium", minimumDuration: 45 },
    },
    {
        name: "INT219 - Front End Web Developer",
        activityType: "Coding",
        energyRequired: "Medium",
        isFixed: false,
        repeatDays: ["Wednesday", "Sunday"],
        icon: "Layout",
        flexibleConfig: { priority: "Medium", minimumDuration: 60 },
    },
    {
        name: "MTH401 - Discrete Mathematics",
        activityType: "Studying",
        energyRequired: "High",
        isFixed: false,
        repeatDays: ["Tuesday", "Thursday"],
        icon: "Calculator",
        flexibleConfig: { priority: "High", minimumDuration: 50 },
    },
    {
        name: "CSE408 - Design And Analysis Of Algorithms",
        activityType: "Studying",
        energyRequired: "High",
        isFixed: false,
        repeatDays: ["Saturday", "Sunday"],
        icon: "GitGraph",
        flexibleConfig: { priority: "High", minimumDuration: 60 },
    },
];

export const SEED_DATA = RAW_SEED_DATA.map((activity, index) => ({
    ...activity,
    color: ACTIVITY_COLORS[index % ACTIVITY_COLORS.length],
}));

// Verification logic when run directly
// @ts-ignore
if (import.meta.main) {
    console.log("🔍 Verifying Seed Data...");
    let issuesFound = 0;

    SEED_DATA.forEach(activity => {
        // Check fixed schedules
        if (activity.isFixed && activity.fixedSchedules) {
            activity.fixedSchedules.forEach(schedule => {
                const start = parseInt(schedule.startTime.split(':')[0]) * 60 + parseInt(schedule.startTime.split(':')[1]);
                const end = parseInt(schedule.endTime.split(':')[0]) * 60 + parseInt(schedule.endTime.split(':')[1]);
                const duration = end - start;

                console.log(`  - [${activity.activityType}] ${activity.name} (${schedule.dayOfWeek}): ${schedule.startTime}-${schedule.endTime} (${duration} min)`);

                if (activity.activityType === "Classes" && duration < 60) {
                    console.warn(`    ⚠️  WARNING: Class duration < 60 mins!`);
                    issuesFound++;
                }
            });
        }

        // Check flexible config
        if (!activity.isFixed && activity.flexibleConfig) {
             console.log(`  - [${activity.activityType}] ${activity.name}: Flexible (Min Duration: ${activity.flexibleConfig.minimumDuration} min)`);
             if (activity.flexibleConfig.minimumDuration < 60 && activity.activityType !== "Studying") {
                  // For coding, maybe we want > 60? 
             }
        }
    });

    if (issuesFound > 0) {
        console.log(`\n❌ Found ${issuesFound} potential issues.`);
    } else {
        console.log("\n✅ Seed Data Verification Passed.");
    }
}

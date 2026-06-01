
const fs = require('fs');
const path = require('path');

const talksData = [
    {
        title: "The Future of AI in Software Development",
        speakers: ["Dr. Ada Lovelace"],
        category: ["AI", "Software Engineering", "Future Tech"],
        description: "Exploring the transformative role of Artificial Intelligence in modern software development, from automated code generation to intelligent debugging systems.",
        duration: 60 // in minutes
    },
    {
        title: "Mastering Cloud-Native Architectures",
        speakers: ["Mr. Alan Turing"],
        category: ["Cloud", "Architecture", "DevOps"],
        description: "A deep dive into designing and implementing scalable and resilient cloud-native applications using Kubernetes, microservices, and serverless functions.",
        duration: 60
    },
    {
        title: "Effective UI/UX Design for Developers",
        speakers: ["Ms. Grace Hopper", "Mr. Tim Berners-Lee"],
        category: ["UI/UX", "Design", "Frontend"],
        description: "Bridging the gap between design and development: practical strategies and tools for creating intuitive and engaging user interfaces.",
        duration: 60
    },
    {
        title: "Cybersecurity Essentials for Modern Applications",
        speakers: ["Dr. John von Neumann"],
        category: ["Security", "Cybersecurity", "Best Practices"],
        description: "Understanding common vulnerabilities and implementing robust security practices to protect web and mobile applications from emerging threats.",
        duration: 60
    },
    {
        title: "Data Science with Python: From Analysis to Deployment",
        speakers: ["Ms. Katherine Johnson"],
        category: ["Data Science", "Python", "Machine Learning"],
        description: "A comprehensive guide to leveraging Python for data analysis, machine learning model development, and deploying data-driven solutions.",
        "duration": 60
    },
    {
        title: "The Power of WebAssembly Beyond the Browser",
        speakers: ["Dr. Vinton Cerf"],
        category: ["WebAssembly", "Performance", "Emerging Tech"],
        description: "Discovering the potential of WebAssembly as a high-performance runtime for diverse environments, including server-side, IoT, and desktop applications.",
        duration: 60
    }
];

function generateSchedule(talks) {
    const schedule = [];
    let currentTime = new Date();
    currentTime.setHours(10, 0, 0, 0); // Start at 10:00 AM

    const addTime = (date, minutes) => new Date(date.getTime() + minutes * 60000);

    let talkIndex = 0;
    while (talkIndex < talks.length) {
        if (talkIndex === 2) { // After talk 2, before talk 3
            // Add lunch break
            const lunchStartTime = new Date(currentTime);
            const lunchEndTime = addTime(lunchStartTime, 60);
            schedule.push({
                type: 'break',
                title: 'Lunch Break',
                startTime: lunchStartTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
                endTime: lunchEndTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
            });
            currentTime = addTime(lunchEndTime, 0); // No transition after lunch before next talk starts at the hour
        }

        const talk = talks[talkIndex];
        const talkStartTime = new Date(currentTime);
        const talkEndTime = addTime(talkStartTime, talk.duration);

        schedule.push({
            type: 'talk',
            ...talk,
            startTime: talkStartTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
            endTime: talkEndTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
        });
        currentTime = talkEndTime;

        if (talkIndex < talks.length - 1) {
            // Add transition between talks
            const transitionStartTime = new Date(currentTime);
            const transitionEndTime = addTime(transitionStartTime, 10);
            schedule.push({
                type: 'transition',
                title: 'Transition',
                startTime: transitionStartTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
                endTime: transitionEndTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
            });
            currentTime = transitionEndTime;
        }
        talkIndex++;
    }

    return schedule;
}

const eventSchedule = generateSchedule(talksData);
const allCategories = [...new Set(talksData.flatMap(talk => talk.category))];

const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tech Talks Event Schedule</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f4f4f4;
            color: #333;
        }
        .container {
            max-width: 900px;
            margin: 20px auto;
            background-color: #fff;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        h1, h2 {
            color: #0056b3;
            text-align: center;
        }
        .search-container {
            margin-bottom: 20px;
            text-align: center;
        }
        .search-container label {
            font-weight: bold;
            margin-right: 10px;
        }
        .search-container select {
            padding: 8px;
            border-radius: 4px;
            border: 1px solid #ddd;
            width: 200px;
        }
        .schedule-item {
            background-color: #e9f7ff;
            border-left: 5px solid #007bff;
            margin-bottom: 15px;
            padding: 15px;
            border-radius: 5px;
        }
        .schedule-item.break {
            background-color: #f0f0f0;
            border-left-color: #6c757d;
        }
        .schedule-item.transition {
            background-color: #f8f9fa;
            border-left-color: #ffc107;
            font-style: italic;
        }
        .schedule-time {
            font-weight: bold;
            color: #0056b3;
            margin-bottom: 5px;
        }
        .schedule-title {
            font-size: 1.2em;
            font-weight: bold;
            margin-bottom: 5px;
            color: #007bff;
        }
        .schedule-speakers, .schedule-category {
            font-size: 0.9em;
            color: #555;
            margin-bottom: 3px;
        }
        .schedule-description {
            font-size: 0.9em;
            line-height: 1.5;
            margin-top: 10px;
        }
        .category-tag {
            display: inline-block;
            background-color: #007bff;
            color: white;
            padding: 2px 8px;
            border-radius: 12px;
            font-size: 0.8em;
            margin-right: 5px;
            margin-bottom: 5px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Tech Talks Event Schedule</h1>
        <div class="search-container">
            <label for="categoryFilter">Filter by Category:</label>
            <select id="categoryFilter">
                <option value="all">All Categories</option>
                ${allCategories.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
            </select>
        </div>
        <div id="schedule">
            <!-- Schedule items will be rendered here by JavaScript -->
        </div>
    </div>

    <script>
        const talksData = ${JSON.stringify(talksData, null, 2)};
        const eventSchedule = ${JSON.stringify(eventSchedule, null, 2)};

        function renderSchedule(filterCategory = 'all') {
            const scheduleContainer = document.getElementById('schedule');
            scheduleContainer.innerHTML = ''; // Clear previous schedule

            eventSchedule.forEach(item => {
                if (item.type === 'talk') {
                    const categories = item.category.map(cat => cat.toLowerCase());
                    if (filterCategory === 'all' || categories.includes(filterCategory.toLowerCase())) {
                        const talkElement = document.createElement('div');
                        talkElement.className = 'schedule-item talk';
                        talkElement.innerHTML = \`
                            <div class="schedule-time">\${item.startTime} - \${item.endTime}</div>
                            <div class="schedule-title">\${item.title}</div>
                            <div class="schedule-speakers"><strong>Speaker(s):</strong> \${item.speakers.join(', ')}</div>
                            <div class="schedule-category">
                                \${item.category.map(cat => \`<span class="category-tag">\${cat}</span>\`).join('')}
                            </div>
                            <div class="schedule-description">\${item.description}</div>
                        \`;
                        scheduleContainer.appendChild(talkElement);
                    }
                } else if (item.type === 'break' || item.type === 'transition') {
                    // Always show breaks and transitions, they are not searchable by category
                    const breakElement = document.createElement('div');
                    breakElement.className = \`schedule-item \${item.type}\`;
                    breakElement.innerHTML = \`
                        <div class="schedule-time">\${item.startTime} - \${item.endTime}</div>
                        <div class="schedule-title">\${item.title}</div>
                    \`;
                    scheduleContainer.appendChild(breakElement);
                }
            });
        }

        // Initial render
        renderSchedule();

        // Add event listener for category filter
        document.getElementById('categoryFilter').addEventListener('change', (event) => {
            renderSchedule(event.target.value);
        });
    </script>
</body>
</html>

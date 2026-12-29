document.addEventListener("DOMContentLoaded", () => {
    const projects = {
        scribble: {
            number: "PROJECT 01 / FEATURED",
            title: "Scribble",
            description: "A full-stack collaborative documentation platform where users can create, share and edit documents together in real time, with role-based access control and complete version history. Built with a strong focus on backend architecture, authorization, concurrency and real-time synchronization.",
            features: [
                "JWT-based authentication",
                "Document creation, reading, updating and deletion",
                "Role-based access: Owner, Admin, Editor and Viewer",
                "Document sharing and member management",
                "Accept and decline invitations",
                "Real-time collaborative editing using Yjs",
                "WebSocket authentication and document-level authorization",
                "Version history and document restoration",
                "Optimistic concurrency control",
                "Atomic document and version updates using database transactions",
                "Single-call dashboard endpoint"
            ],
            tech: {
                "Backend": ["Go", "Chi", "GORM", "JWT"],
                "Collaboration": ["Yjs", "Hocuspocus", "Node.js", "TypeScript"],
                "Database & Tools": ["PostgreSQL", "Atlas", "Docker"],
                "Frontend": [
                    "Next.js",
                    "TypeScript",
                    "Tailwind CSS",
                    "Tiptap",
                    "@hocuspocus/provider"
                ],
                "Communication": ["REST API", "WebSocket"]
            },
            image: "assets/images/projects/scribble.png",
            github: "https://github.com/vidhyalakshmi-ramanathan/Scribble",
            demo: "",
            video: ""
        },
        bloggers: {
            number: "PROJECT 02 / FULL STACK",
            title: "Bloggers",
            description: "A full-stack blogging platform where users can create, edit, delete and explore blog posts. Built with a React frontend, Flask backend and PostgreSQL database, featuring JWT-based authentication and protected routes.",
            features: [
                "User registration and login with JWT authentication",
                "Create, read, update and delete blog posts",
                "Secure APIs with token-based access",
                "Responsive interface using Material UI",
                "Authentication-protected routes",
                "RESTful API design",
                "PostgreSQL persistence using SQLAlchemy"
            ],
            tech: {
                "Frontend": [
                    "React.js",
                    "Material UI",
                    "Axios",
                    "React Router"
                ],
                "Backend": [
                    "Flask",
                    "Flask-JWT-Extended",
                    "SQLAlchemy"
                ],
                "Database": ["PostgreSQL"]
            },
            image: "assets/images/projects/bloggers.png",
            github: "https://github.com/vidhyalakshmi-ramanathan/Mini-Blog-Project",
            demo: "",
            video: ""
        },
        experiments: {
            number: "PROJECT 03 / PLAYGROUND",
            title: "Little Experiments",
            description: "A collection of smaller projects built while exploring frontend development, JavaScript fundamentals, interactive interfaces and responsive website design. Each experiment helped me practise something new and grow as a developer.",
            features: [
                "Weather App — Search weather by city, view temperature, conditions, humidity and wind information, with OpenWeatherMap API integration and invalid-city handling.",
                "Tic Tac Toe — Browser-based interactive game exploring JavaScript game logic.",
                "Stopwatch — A simple timing application built to practise JavaScript timing and DOM interactions.",
                "Café Website — A visually appealing responsive café website concept.",
                "Movie Website — A beginner project exploring HTML structure, CSS styling and website layouts."
            ],
            tech: {
                "Weather App": [
                    "HTML",
                    "CSS3",
                    "JavaScript",
                    "OpenWeatherMap API"
                ],
                "Tic Tac Toe & Stopwatch": [
                    "HTML",
                    "CSS",
                    "JavaScript"
                ],
                "Café Website": [
                    "HTML",
                    "CSS",
                    "JavaScript"
                ],
                "Movie Website": [
                    "HTML",
                    "CSS"
                ]
            },
            image: "assets/images/projects/weather.png",
            github: "",
            demo: "",
            video: ""
        }
    };
})
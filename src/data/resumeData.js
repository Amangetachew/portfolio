export const resumeData = {
  personal: {
    name: "Amanuel Getachew Worku",
    title: "Software Engineer",
    location: "Addis Ababa, Ethiopia",
    email: "amanuelg854@gmail.com",
    phone: "+251 970 380 821",
    github: "https://github.com/Amangetachew",
    linkedin: "https://www.linkedin.com/in/amanuel-getachew-06a075457",
    photo: "/profile.jpg",      // hero circle
    photoAbout: "/cv.png",      // about me section

    bio: "Motivated and detail-oriented Software Engineering graduate with hands-on experience in full-stack web development, RESTful API design, and database-driven management systems. Proficient in Python, JavaScript, and modern frameworks including React.js, FastAPI, and ASP.NET Core. Passionate about building scalable, real-world applications that address practical challenges.",

    aboutBio: `I'm Amanuel Getachew Worku, a recent Software Engineering graduate with a passion for full-stack development. I'm proficient in Python, JavaScript, and SQL, and work across both FastAPI and ASP.NET Core on the backend. Over the past year I've built projects like a Driver Training Management System, an end-to-end platform with role-based authentication, scheduling, and automated PDF/Excel reporting, built solo using React, FastAPI, and PostgreSQL. I also built an Online Booking & Reservation System using ASP.NET Core Web API and SQL Server.

I'm a fast learner who loves debugging complex issues and collaborating on team projects. During my internship at YOD Business Institution, I contributed to a School Management System built with ASP.NET Core, working across modules like Attendance Tracking and Examination Management. I'm eager to bring my strong foundation in REST APIs, relational database design, and JWT authentication to a dynamic engineering team where I can contribute while continuously growing my skills.`,

    stats: [
      { label: "Years Exp", value: "2+" },
      { label: "Projects",  value: "6+" },
      { label: "GPA",       value: "3.44" },
    ],

    education: {
      degree: "Bachelor of Science in Software Engineering",
      school: "Debre Berhan University",
      gpa: "3.44 / 4.0",
      exitExam: "83.75%",
    },

    certificates: [
      "Full Stack Web Development",
      "React Development",
      "Python Programming",
      "Machine Learning Fundamentals",
    ],

    languages: [
      { lang: "Amharic", level: "Native" },
      { lang: "English",  level: "Fluent" },
    ],

    competencies: [
      "Full-Stack Web Development",
      "RESTful API Design & Integration",
      "Database Design & Management",
      "Authentication & Security (JWT)",
      "Agile Software Development",
      "Problem Solving & Debugging",
    ],
  },

  skills: {
    languages:  ["Python", "JavaScript", "Java", "C++", "SQL", "HTML/CSS"],
    frameworks: ["React.js", "Next.js", "FastAPI", "ASP.NET Core", "Redux Toolkit", "SQLAlchemy", "Entity Framework", "Tailwind CSS"],
    databases:  ["PostgreSQL", "MySQL", "SQL Server", "SQLite"],
    tools:      ["Git & GitHub", "Docker", "REST APIs", "JWT Auth", "Swagger/OpenAPI", "Agile Development", "Postman"],
  },

  experience: [
    {
      role:    "Full Stack Developer, Driver Training Management System",
      company: "Independent Project",
      period:  "2023 - 2024",
      description: [
        "Independently designed and built a comprehensive Driver Training Management System covering student/staff management, scheduling, reporting, and account management.",
        "Implemented role-based JWT authentication, RESTful APIs, and responsive dashboards serving both mobile and desktop users.",
        "Integrated PDF and Excel export functionality using React, Redux Toolkit, FastAPI, SQLAlchemy, and PostgreSQL.",
      ],
    },
    {
      role:    "Internship Trainee / Software Developer",
      company: "YOD Business Institution",
      period:  "Internship Period",
      description: [
        "Participated in development and testing of a School Management System for educational administration.",
        "Contributed to modules including Parent-Teacher Communication, Examination Management, Student Management, Attendance Tracking, and Reporting.",
        "Collaborated through full SDLC phases; assisted in debugging, user workflow improvements, and QA.",
      ],
    },
  ],

  education: [
    {
      degree:      "Bachelor of Science in Software Engineering",
      institution: "Debre Berhan University",
      period:      "2019 - 2023",
      points: [
        "Graduated with a GPA of 3.44 / 4.0",
        "Scored 83.75% on the national Software Engineering Exit Exam",
        "Built a strong foundation in data structures, algorithms, database systems, and software design principles, later applied directly in independent projects like the Driver Training Management System",
      ],
    },
    {
      degree:      "Continuous Learning",
      institution: "Self-Directed",
      period:      "2023 - Present",
      points: [
        "Full-Stack Web Development",
        "RESTful API Design & Integration",
        "Database Design & Management",
        "Authentication & Security (JWT)",
        "Agile Software Development",
        "Problem Solving & Debugging",
      ],
    },
  ],

  expertise: {
    subtitle: "I provide specialized solutions in modern web development, bridging the gap between complex backend logic and intuitive frontend design.",
    cards: [
      {
        title: "Backend Development",
        description: "Designing robust, scalable APIs with FastAPI and ASP.NET Core, handling authentication, business logic, and data validation for real-world systems.",
      },
      {
        title: "Frontend Development",
        description: "Building responsive, user-centric interfaces with React.js and Redux Toolkit, focused on clean UI flows and smooth state management.",
      },
      {
        title: "Database Design",
        description: "Modeling relational schemas in PostgreSQL and SQL Server, from entity relationships to query optimization for performance at scale.",
      },
      {
        title: "Authentication & Security",
        description: "Implementing role-based access control and JWT authentication to keep multi-user systems secure without slowing down the user experience.",
      },
      {
        title: "REST API Integration",
        description: "Connecting frontend and backend through well-documented, testable REST APIs, designed, built, and verified using Postman.",
      },
      {
        title: "AI-Assisted Systems",
        description: "Exploring where machine learning meets web development, including deploying predictive models through FastAPI for real-time inference.",
      },
    ],
  },

  projects: [
    {
      title: "Online Booking & Reservation System",
      image: "/booking.png",
      tech:  "ASP.NET Core Web API, Entity Framework Core, React.js, Redux Toolkit, SQL Server",
      description:
        "Built a full-stack booking platform with user registration/authentication, service browsing, and real-time schedule availability with interactive date/time selection. Engineered an automated booking flow with multi-method payment processing (card, mobile money, bank transfer) and an admin portal for analytics dashboards.",
      demo: {
        links: [
          { label: "Customer Site", url: "https://online-booking-and-reservation-j2z2.vercel.app/" },
          { label: "Admin Portal",  url: "https://online-booking-and-reservation.vercel.app/" },
        ],
        note: "The backend runs on a free tier, so the first request can take a few seconds to wake the server.",
      },
    },
    {
      title: "Driver Training Management System",
      image: "/driving.png",
      tech:  "React, Redux Toolkit, FastAPI, SQLAlchemy, PostgreSQL",
      description:
        "Built an end-to-end training management platform with role-based access control for admins, staff, and students. Designed scheduling and reporting modules with an analytics dashboard summarizing enrollment, attendance, and performance trends. Implemented exportable PDF/Excel reports.",
      demo: {
        links: [
          { label: "Admin Portal",   url: "https://dtms-admins.vercel.app/login" },
          { label: "Student Portal", url: "https://dtms-students.vercel.app/" },
        ],
        accounts: [
          { role: "Admin",   email: "admin@gmail.com",    password: "admin123" },
          { role: "Student", email: "desu3096@gmail.com", password: "19231f4d" },
        ],
      },
    },
    {
      title: "School Management System",
      image: "/school-dashboard.jpg",
      tech:  "React, ASP.NET Core, SQL Server / MySQL",
      description:
        "Contributed to Parent-Teacher Communication, Examination Management, Student Management, Attendance Tracking, and Reporting modules. Improved overall usability and performance through UI and query optimizations across the full SDLC.",
    },
    {
      title: "Project Management System",
      image: "/project.png",
      tech:  "React, FastAPI, PostgreSQL",
      description:
        "Built a task-tracking system with task creation, assignment, priority levels, and status updates across teams. Developed team collaboration features including comments, activity logs, and workflow reporting dashboards for tracking project progress and deadlines.",
      demo: {
        links: [{ label: "Live Demo", url: "https://yod-pms.vercel.app/" }],
        accounts: [{ role: "Demo", email: "test@yod.com", password: "test1234" }],
      },
    },
    {
      title: "Gym Management System",
      image: "/gym-dashboard.jpg",
      repo:  "https://github.com/Amangetachew/gym-management-system",
      tech:  "MongoDB, Express.js, React, Node.js (MERN)",
      description:
        "A role-based gym management platform with dedicated Owner, Receptionist, Trainer, and Member portals. Covers member registration and subscriptions, staff operations, and trainer/member self-service, all governed by role-based access control.",
      demo: {
        links: [{ label: "Live Demo", url: "https://gym-management-system-uchw.onrender.com" }],
        accounts: [
          { role: "Owner",        email: "owner@kingsgym.et",    password: "Owner@123" },
          { role: "Receptionist", email: "recep1@kingsgym.et",   password: "Staff@123" },
          { role: "Trainer",      email: "trainer1@kingsgym.et", password: "Trainer@123" },
          { role: "Member",       email: "member1@kingsgym.et",  password: "Member@123" },
        ],
        note: "Hosted on Render's free tier. The first load can take up to a minute to wake up. Extra demo accounts are listed on the login page.",
      },
    },
    {
      title: "BookStore REST Web Service",
      image: "/Book Store Web Concept.jpg",
      tech:  "Java (HttpServer), REST API, PostgreSQL (Neon), Swing",
      description:
        "Built a lightweight CRUD REST API for managing a book catalog, backed by Neon PostgreSQL for cloud-hosted persistence. Shipped with two clients: a Java Swing desktop app and an HTML frontend, both consuming the same endpoints for full create/read/update/delete functionality.",
    },
  ],
};

// Portfolio data sourced from https://emanfazal.github.io/
const PORTFOLIO_DATA = {
  profile: {
    name: "Emaan Fazal",
    brand: "EmanFazal",
    roles: ["Flutter Developer", "Hybrid App Developer", "Software Engineer"],
    tagline: "Crafting immersive, cross-platform mobile & web experiences with precision.",
    bio: "I'm a Software Engineering graduate with expertise in hybrid app development, specializing in Flutter and Dart to create clean, responsive, and user-friendly cross-platform applications. I also have professional experience in web development with HTML and Tailwind CSS, along with backend technologies such as Firebase, REST APIs, and Python with Flask, enabling me to build scalable solutions with a strong full-stack perspective.",
    location: "Islamabad, Pakistan",
    availability: "Available · Onsite",
    experienceYears: "1+ Years",
    email: "emaanfazal52@gmail.com",
    phone: "+92 316 9485029",
    phoneHref: "tel:+923169485029",
    cvUrl: "https://drive.google.com/file/d/1IceR6xWyAbom3sTLlFOWxkTsqQWeSUI7/view?usp=drive_link",
    profileImage: null,
    heroImage: null,
    socials: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/eman-fazal-3b1200232", icon: "fab fa-linkedin-in" },
      { label: "GitHub", url: "https://github.com/emanfazal", icon: "fab fa-github" },
      { label: "Instagram", url: "https://www.instagram.com/emaan..02?igsh=YzljYTk1ODg3Zg==", icon: "fab fa-instagram" },
      { label: "Email", url: "mailto:emaanfazal52@gmail.com", icon: "fas fa-envelope" }
    ]
  },

  metrics: [
    { value: "10+", label: "Projects Completed", icon: "fas fa-layer-group" },
    { value: "10+", label: "Apps Developed", icon: "fas fa-mobile-alt" },
    { value: "15+", label: "Certifications", icon: "fas fa-award" },
    { value: "1+ yr", label: "Experience", icon: "fas fa-code" }
  ],

  skillCategories: [
    {
      title: "Hybrid App Development",
      icon: "fas fa-mobile-screen-button",
      accent: "pink",
      items: [
        "Flutter & Dart",
        "State Management (Provider, Bloc, GetX)",
        "REST API Integration",
        "Firebase Services",
        "MVC Architecture",
        "MVVM Architecture"
      ]
    },
    {
      title: "Backend & Database",
      icon: "fas fa-database",
      accent: "blue",
      items: [
        "Python Flask (basics)",
        "Firebase Firestore",
        "Cloud Storage",
        "Get Storage",
        "SQLite"
      ]
    },
    {
      title: "Web & Additional Tech",
      icon: "fas fa-microchip",
      accent: "purple",
      items: [
        "HTML & Tailwind CSS",
        "JavaScript & PHP",
        "Firebase Authentication",
        "Google Maps API",
        "Python (Pandas, NumPy)",
        "Speech Recognition"
      ]
    }
  ],

  orbitSkills: [
    "Flutter", "Dart", "Firebase", "GetX", "BLoC", "Provider",
    "REST APIs", "Python", "Flask", "SQLite", "Google Maps",
    "Tailwind CSS", "HTML5", "JavaScript", "MVC", "MVVM",
    "Firestore", "Pandas", "NumPy", "Speech AI"
  ],

  education: [
    {
      institution: "University of Poonch Rawalakot",
      period: "2021 – 2025",
      degree: "BS Software Engineering",
      detail: "Focused on software architecture, mobile application engineering, AI-driven web solutions, and scalable system design."
    },
    {
      institution: "Govt Inter College Tain",
      period: "2019 – 2020",
      degree: "Intermediate",
      detail: "Built a strong analytical foundation in mathematics, computing, and core sciences."
    }
  ],

  experience: [
    {
      role: "Flutter Developer",
      company: "Al Raheem Technologies – NASTP",
      period: "Feb 2025 – April 2025",
      description: "Worked closely with team members and a supervisor in a professional setting to enhance problem-solving abilities and advance expertise in Flutter development."
    },
    {
      role: "Flutter Developer",
      company: "Techup-24",
      period: "Dec 2024 – Feb 2025",
      description: "Leading mobile app development projects, implementing best practices for scalable applications, and contributing as an intern to various stages of the development lifecycle."
    },
    {
      role: "Flutter Developer",
      company: "Developermatic",
      period: "Jan 2024 – March 2024",
      description: "Developed and maintained multiple cross-platform applications, collaborated with design teams, and implemented complex features."
    }
  ],

  projects: [
    {
      id: "saut-al-huda",
      title: "Saut al Huda",
      subtitle: "AI-Based Qur'an Learning Web App",
      category: "web-ai",
      featured: true,
      description: "Built an AI-based learning Qur'an Web App that helps users improve Qur'an recitation accuracy. Provides real-time analysis of recitation with precise detection of Tajwid mistakes including Madd, Ghunnah, Qalqalah, and Phonetics.",
      tags: ["HTML", "Tailwind CSS", "Flask", "Speech AI"],
      image: "./assets/Saut_al_huda.png",
      link: "https://github.com/emanfazal",
      linkLabel: "GitHub Profile"
    },
    {
      id: "brogam-sports",
      title: "Brogam Sports App",
      subtitle: "Sports Event Management",
      category: "flutter",
      featured: true,
      description: "Versatile event management application tailored for sports organizations to plan, schedule, and coordinate tournaments, matches, and team events with real-time updates, venue management, and Firebase architecture.",
      tags: ["Flutter", "Firebase", "Google Maps"],
      image: "./assets/SportsManagementApp.png",
      link: "https://github.com/emanfazal/Brogam_SportsManagement_app.git",
      linkLabel: "View Source"
    },
    {
      id: "groceries-app",
      title: "Groceries App",
      subtitle: "E-Commerce Mobile Application",
      category: "firebase",
      featured: true,
      description: "Feature-rich e-commerce mobile app built with Firebase and MVC for smooth shopping experiences, real-time inventory management, sleek UI, and efficient local storage support.",
      tags: ["Flutter", "Firebase", "MVC", "Google Maps"],
      image: "./assets/Grocery_App.png",
      link: "https://github.com/emanfazal/GroceryApp.git",
      linkLabel: "View Source"
    },
    {
      id: "insight-shark",
      title: "Insight Shark",
      subtitle: "Flashcard Learning App",
      category: "flutter",
      featured: false,
      description: "Flashcard-based learning app built using Flutter with GetX, leveraging Google Translator, Flutter TTS, and local notifications for reminders, effective learning, and progress tracking.",
      tags: ["Flutter", "GetX", "Flutter TTS", "Notifications"],
      image: null,
      accentIcon: "fas fa-brain",
      link: "https://github.com/emanfazal",
      linkLabel: "GitHub Profile"
    },
    {
      id: "todo-app",
      title: "To-Do Task Tracker",
      subtitle: "Real-Time Productivity App",
      category: "firebase",
      featured: true,
      description: "Task management application with Firestore integration for adding, editing, and syncing tasks across multiple devices in real time, featuring prioritization, scheduling, and reminders.",
      tags: ["Flutter", "Provider", "Firestore"],
      image: "./assets/TodoApp.png",
      link: "https://github.com/emanfazal/Todoapp.git",
      linkLabel: "View Source"
    },
    {
      id: "quran-app",
      title: "Quran App",
      subtitle: "Adaptive Reading Experience",
      category: "flutter",
      featured: false,
      description: "Designed with Flutter and REST APIs, delivering Quranic verses and resources with a fully adaptive and responsive design tailored for all screen sizes.",
      tags: ["Flutter", "REST APIs", "Responsive UI"],
      image: null,
      accentIcon: "fas fa-book-open",
      link: "https://github.com/emanfazal/Quran_app.git",
      linkLabel: "View Source"
    },
    {
      id: "world-news-app",
      title: "World News App",
      subtitle: "Real-Time Global News",
      category: "flutter",
      featured: false,
      description: "News platform powered by APIs and Firebase to fetch and deliver real-time global news with GetX state management and a clean editorial UI design.",
      tags: ["Flutter", "GetX", "Firebase", "REST APIs"],
      image: null,
      accentIcon: "fas fa-globe",
      link: "https://github.com/emanfazal/WorldNewsApp.git",
      linkLabel: "View Source"
    },
    {
      id: "image-tracking-app",
      title: "Image Tracking App",
      subtitle: "Geo-Location & Cloud Sync",
      category: "firebase",
      featured: false,
      description: "Location tracking app built with Google Maps API and cloud storage, offering seamless real-time image tracking and mapping functionalities.",
      tags: ["Flutter", "Google Maps", "Cloud Storage"],
      image: null,
      accentIcon: "fas fa-map-marked-alt",
      link: "https://github.com/emanfazal/Image_tracking_app.git",
      linkLabel: "View Source"
    },
    {
      id: "ai-chatbot",
      title: "AI Chatbot",
      subtitle: "Conversational Assistant",
      category: "web-ai",
      featured: false,
      description: "Intelligent chatbot application built using Flutter, GetX, and the ChatGPT API for dynamic, context-aware conversational interactions.",
      tags: ["Flutter", "GetX", "ChatGPT API"],
      image: null,
      accentIcon: "fas fa-robot",
      link: "https://github.com/emanfazal",
      linkLabel: "GitHub Profile"
    }
  ],

  certifications: [
    { title: "Experience Letter", issuer: "Al Raheem Technologies – NASTP", date: "April 2025", image: "./assets/AlRaheem_experienceletter.png" },
    { title: "Internship Completion Certificate", issuer: "Al Raheem Technologies – NASTP", date: "April 2025", image: "./assets/AlRaheem_certificate.png" },
    { title: "Internship Completion Certificate", issuer: "Techup-24", date: "January 2025", image: "./assets/Techup24_certificate.png" },
    { title: "Certificate of Participation", issuer: "HEC & IBI Group", date: "December 2024", image: "./assets/WRE.png" },
    { title: "World Startup Championship 2024", issuer: "SEE Pakistan", date: "2024", image: "./assets/WorldStartup.png" },
    { title: "Certificate of Participation", issuer: "Zindgi Prize", date: "August 2024", image: "./assets/ZPParticipation.png" },
    { title: "Internship Certificate", issuer: "Developermatic", date: "March 2024", image: "./assets/DevelopermaticInternshipCertificate.png" },
    { title: "Flutter Developer Certification", issuer: "IT Excellence Center", date: "December 2023", image: "./assets/ITCenterAppDevelopment.png" },
    { title: "Flutter Development Certification", issuer: "Coursera · Google Cloud", date: "December 2023", image: "./assets/GoogleCloudAppDevelopment.png" },
    { title: "IVLP Impact Award Certificate", issuer: "Cognition Hub", date: "November 2023", image: "./assets/CognitionHub.png" },
    { title: "Certificate of Appreciation", issuer: "Zindgi Prize", date: "August 2023", image: "./assets/ZPAppreciation.png" },
    { title: "Zindgi Prize Campus Round Winner", issuer: "Zindgi Prize", date: "March 2023", image: "./assets/ZPWinner.png" },
    { title: "Introduction to Cyber Attacks", issuer: "Coursera", date: "February 2023", image: "./assets/IntroToCyberAttacks.png" },
    { title: "IELTS Preparation Specialization", issuer: "Coursera", date: "June 2023", image: "./assets/Specialization.png" },
    { title: "IELTS Listening & Speaking Mastery", issuer: "Coursera", date: "June 2023", image: "./assets/Listening&Speaking.png" },
    { title: "IELTS Reading Section Mastery", issuer: "Coursera", date: "June 2023", image: "./assets/ReadingSection.png" },
    { title: "IELTS Writing Section Mastery", issuer: "Coursera", date: "June 2023", image: "./assets/WritingSection.png" }
  ]
};

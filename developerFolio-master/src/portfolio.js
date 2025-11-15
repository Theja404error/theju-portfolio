/* Change this file to get your personal Portfolio */

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

// Splash Screen
const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};

// Illustration Section
const illustration = {
  animated: true // Set to false to use static SVG
};

// Greeting Section
const greeting = {
  username: "Thejashiwini M",
  title: "Hi, I'm Thejashiwini",
  subTitle: emoji(
    "Electronics and Communication Engineering student at VTU with a passion for IoT, embedded systems, and web automation. Skilled in Python, C, and Arduino."
  ),
  resumeLink: "/Theja_resume.pdf",
  displayGreeting: true,
  displayAvatar: false,
  avatarStyle: "Circle"
};

// Social Media Links
const socialMediaLinks = {
  github: "https://github.com/Theja404error",
  linkedin: "https://www.linkedin.com/in/theja-thejashwini-6686b7376",
  gmail: "thejashwini7676527122@gmail.com",
  gitlab: "",
  facebook: "",
  codechef: "",
  leetcode: "",
  display: true
};

// Skills Section
const skillsSection = {
  title: "My Skills",
  subTitle: "TECHNOLOGIES I WORK WITH",
  skills: [
    emoji("⚡ Develop IoT solutions with Arduino and sensor integration"),
    emoji("⚡ Build responsive web applications with modern technologies"),
    emoji("⚡ Create automation scripts and tools using Python")
  ],
  softwareSkills: [
    { skillName: "Python", fontAwesomeClassname: "fab fa-python" },
    { skillName: "C", fontAwesomeClassname: "fas fa-code" },
    { skillName: "HTML5", fontAwesomeClassname: "fab fa-html5" },
    { skillName: "CSS3", fontAwesomeClassname: "fab fa-css3-alt" },
    { skillName: "JavaScript", fontAwesomeClassname: "fab fa-js" },
    { skillName: "Arduino", fontAwesomeClassname: "fas fa-microchip" },
    { skillName: "Git", fontAwesomeClassname: "fab fa-git-alt" },
    { skillName: "Linux", fontAwesomeClassname: "fab fa-linux" }
  ],
  display: true
};

// Tech Stack Section
const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Programming Languages",
      progressPercentage: "80%"
    },
    {
      Stack: "IoT & Embedded Systems",
      progressPercentage: "75%"
    },
    {
      Stack: "Web Development",
      progressPercentage: "65%"
    },
    {
      Stack: "Data Processing",
      progressPercentage: "70%"
    }
  ],
  displayCodersrank: false
};

// Work Experience Section
const workExperiences = {
  display: false,
  experience: []
};

// Open Source Section
const openSource = {
  showGithubProfile: "false",
  display: false
};

// Big Projects Section
const bigProjects = {
  title: "My Projects",
  subtitle: "SOME OF MY NOTABLE PROJECTS",
  projects: [
    {
      image: "/project-images/microplastic.png",
      projectName: "Microplastic Pollution Study",
      projectDesc: "Research on microplastic pollution in aquatic ecosystems, analyzing current monitoring methods and proposing sensor-based solutions.",
      footerLink: [
        { name: "View Details", url: "https://github.com/Theja404error/Micro-plastic-software" }
      ]
    },
    {
      image: "/project-images/autoscrap.png",
      projectName: "AutoScrap Web Scraping Tool",
      projectDesc: "Python-based library for simplified web scraping automation, designed for beginners to automate data collection tasks.",
      footerLink: [
        { name: "View Details", url: "https://github.com/Akshay404error/Web-Scraping-Automation-for-Everyone/tree/main/Web%20Scraping%20Automation%20for%20Everyone" }
      ]
    }
  ],
  display: true
};

// Achievement Section
const achievementSection = {
  title: emoji("Achievements & Certifications 🏆"),
  subtitle: "",
  achievementsList: [
    "Internet of Things Foundation Certification",
    "TechA: Internet of Things with Arduino",
    "RF Basic Concepts & Components (Radio Frequency - Entry Level)",
    "MATLAB - Beginners",
    "Beginning PHP",
    "Advanced Concepts of PHP (Reactive Programming)",
    "Mastering IoT with Arduino",
    "Python Clean Coding",
    "Digital Electronics - Online Course",
    "Prompt Engineering",
    "Introduction to OpenAI GPT Models",
    "Six-day online student workshop on Universal Human Values (AICTE)"
  ],
  display: true,
  style: {
    listStyleType: 'none',
    padding: 0,
    margin: 0
  }
};

// Education Section
const educationInfo = {
  display: true,
  isTimeline: true, // This will enable the timeline view
  schools: [
    {
      schoolName: "Visvesvaraya Technological University (VTU)",
      logo: require("./assets/images/vtuLogo.png.svg"),
      subHeader: "B.E in Electronics and Communication Engineering",
      duration: "2023 - 2027 (Expected)",
      desc: "CGPA: 8.95/10",
      descBullets: [
        "Focus on IoT systems and embedded technologies",
        "Coursework in Python, C, and web technologies"
      ]
    },
    {
      schoolName: "Aditya PU College",
      logo: require("./assets/images/schoolLogo.png.svg"),
      subHeader: "PCMB Stream",
      duration: "2021 - 2023",
      desc: "Percentage: 80%"
    },
    {
      schoolName: "Narayana e-techno School",
      logo: require("./assets/images/schoolLogo.png.svg"),
      subHeader: "Class 10th",
      duration: "2021",
      desc: "Percentage: 83%"
    }
  ]
};

// Blog Section
const blogSection = {
  title: "Blogs",
  display: false,
  subtitle: "I occasionally write about technology and my learning journey.",
  displayMediumBlogs: "false",
  blogs: [
    {
      url: "#",
      title: "Coming Soon: My First Blog Post",
      description: "I'll be sharing my experiences and learnings here soon!"
    }
  ]
};

// Talk Section
const talkSection = {
  title: "TALKS",
  display: false,
  subtitle: emoji("I love to share my knowledge and experiences"),
  talks: []
};

// Podcast Section
const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I love to share my knowledge and experiences",
  display: false,
  podcast: []
};

// Contact Info
const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle: "DISCUSS A PROJECT OR JUST WANT TO SAY HI? MY INBOX IS OPEN FOR ALL!",
  email_address: "thejashwini7676527122@gmail.com"
};

// Hireable Status
const isHireable = true; // Set to false if you're not looking for opportunities

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  resumePdf: "/Theja_resume.pdf",
  display: true
};

// Twitter Section
const twitterDetails = {
  userName: "twitter", // Replace with your Twitter username
  display: false
};

// Export all sections
export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection,
  educationInfo
};

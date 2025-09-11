/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Bilal Bin Rasheed",
  title: "Hi all, I'm Bilal",
  subTitle: emoji(
    "A passionate Full Stack Software Developer 🚀 with expertise in MERN Stack Development and ASP .NET Core, experienced in building dynamic Web and Mobile applications using modern frameworks and libraries."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1f1PucuozCvDD6k8uWKcydlyBszLCQaqv/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/bilalrasheed922",
  linkedin: "https://www.linkedin.com/in/bilal-bin-rasheed-525738261/",
  gmail: "bilalbinrasheed922@gmail.com",
  instagram: "https://www.instagram.com/bilal_rasheed09/",
  facebook: "https://www.facebook.com/Bilal.b.rasheed09",
  outlook: "cs21f-122@ssuet.edu.pk",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    emoji(
      "⚡ Develop highly interactive Front end / User Interfaces for your web and mobile applications"
    ),
    emoji("⚡ Progressive Web Applications (PWA) using MERN Stack and ASP .NET Core frameworks"),
    emoji(
      "⚡ Integration of third party services/APIs such as Firebase/ AWS / Hugging face"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "sass",
      fontAwesomeClassname: "fab fa-sass"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "C sharp",
      fontAwesomeClassname: "fab fa-microsoft"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
  skillName: "C# / .NET",
  imageSrc: require("./assets/images/dot-net-svgrepo-com.png")
}
    
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Sir Syed University of Engineering and Technology",
      logo: require("./assets/images/harvardLogo.png"),
      subHeader: "Bachelor's of Science in Computer Science",
      duration: "October 2021 - July 2025",
      desc: "Completed Bachelor's degree in Computer Science with a strong foundation in software development, algorithms, and database systems.",
descBullets: [
  "Gained hands-on experience in MERN Stack and ASP .NET Core development",
  "Developed multiple academic projects including web and mobile applications"
]
    },
   
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/HTML/CSS/Bootstrap/ReactJS", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend/ExpressJS/.Net/C#",
      progressPercentage: "90%"
    },
    {
      Stack: "Programming",
      progressPercentage: "80%"
    },
    {
      Stack: "Problem solving",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
     {
      role: "Final Year Project",
      company: "AI-Powered Personality Prediction App",
      companylogo: require("./assets/images/project-logo.PNG"), // put any logo or icon
      date: "2024 – 2025",
      desc: "Designed and developed an AI-based mobile application to analyze and compare user personalities using NLP models.",
      descBullets: [
        "Implemented features for personality insights, file/image upload, and friend comparison",
        "Integrated backend with OpenAI GPT for natural language processing"
      ]
    },
    {
      role: "ASP .Net Core MVC",
      company: "Ecommerce Website",
      companylogo: require("./assets/images/ecommerce-website.jpg"),
      date: "august 2025 – July 2025",
      desc: "Developing an e-commerce website using ASP.NET Core MVC, incorporating features such as user registration and login, along with role-based authorization for both admin and regular users."
    },
    {
      role: "ASP .Net Core Web API",
      company: "CRUD Application",
      companylogo: require("./assets/images/CRUD.png"),
      date: "august 2025 – PRESENT",
      desc: "Experienced in developing RESTful APIs using .NET Core Web API and integrating them across web, mobile, and desktop applications."
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Academic Projects",
  subtitle: "Built startup, gaining in-depth knowledge and strong hands-on tech experience.",
  projects: [
    {
      image: require("./assets/images/Resume.png"),
      projectName: "Resume Builder",
      projectDesc: "Developed a resume builder with React (frontend), Express.js (backend), and MongoDB (database)",
      footerLink: [
        {
          name: "Visit Code",
          url: "https://github.com/bilalrasheed922/resume-builder-using-react"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/W3school.png"),
      projectName: "W3 School Clone",
      projectDesc: "Built a static W3Schools clone with HTML, CSS, Bootstrap & JavaScript.",
      footerLink: [
        {
          name: "Visit Code",
          url: "https://github.com/bilalrasheed922/w3-school-website-clone-"
        }
      ]
    },
    {
      image: require("./assets/images/weatherAPP.png"),
      projectName: "Weather Application",
      projectDesc: "Built a weather application using HTML, CSS, JavaScript, and Google Cloud Weather API.",
      footerLink: [
        {
          name: "Visit Code",
          url: "https://github.com/bilalrasheed922/weather-APP"
        }
      ]
    },
     
  ],
    extraNote: "I’ve built over 10 open-source projects. Visit my GitHub to explore more.",
githubButton: {
  name: "Visit GitHub",
  url: "https://github.com/bilalrasheed922"
},
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements and Certifications that I have done !",

  achievementsCards: [
    {
      title: "Microsoft Azure Certification ",
      subtitle:
       "Microsoft Azure certified with strong expertise in cloud computing, virtual machines, and infrastructure management.",
      image: require("./assets/images/MS-Azure.webp"),
      imageAlt: "MS Azure Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"
        },
        
        {
          name: "MS Azure",
          url: "https://azure.microsoft.com/en-us/get-started/azure-portal/?msockid=325e112b486861ae1a110748499a60c1"
        }
      ]
    },
    {
      title: "MERN Stack Developer",
      subtitle:
        "MERN Stack Developer creating responsive, user-friendly, and attractive websites.",
      image: require("./assets/images/MernStack.jpg"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"
        }
      ]
    },

    {
      title: ".Net Web App Developer",
      subtitle: "Completed a .NET Core course on Coursera and gained hands-on experience through various projects.",
      image: require("./assets/images/dotnet.png"),
      imageAlt: "PWA Logo",
      footerLink: [
        {name: "Certification", url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"},
        {
          name: "Coursera",
          url: "https://www.coursera.org/learn/intro-to-dotnet-core?action=enroll&msockid=1f5ab844ee23615b3836ad48ef666066"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+92-3122132621",
  email_address: "bilalbinrasheed922@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "Bilal Bin Rasheed", //Replace "twitter" with your twitter username without @
  display: true // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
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
  resumeSection
};

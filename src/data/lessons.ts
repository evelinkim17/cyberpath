export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type Lesson = {
  id: string;
  roadmapId: string;
  title: string;
  description: string;
  duration: string;
  xp: number;

  sections: {
    heading: string;
    content: string;
  }[];

  quiz: QuizQuestion[];
};

export const lessons: Lesson[] = [
  {
    id: "what-is-cybersecurity",
    roadmapId: "what-is-cybersecurity",
    title: "What is Cybersecurity?",
    description:
      "Understand what cybersecurity means, what it protects, and why it matters in everyday life.",
    duration: "8 min",
    xp: 50,

    sections: [
      {
        heading: "What is cybersecurity?",
        content:
          "Cybersecurity is the practice of protecting computers, networks, applications, and data from unauthorized access, misuse, damage, or disruption.",
      },
      {
        heading: "What are we protecting?",
        content:
          "Cybersecurity protects things such as personal information, passwords, financial information, computer systems, websites, and business data.",
      },
      {
        heading: "The three goals of security",
        content:
          "A common way to understand cybersecurity is through confidentiality, integrity, and availability. Confidentiality means information is only accessible to authorized people. Integrity means information remains accurate and trustworthy. Availability means systems and information are accessible when they are needed.",
      },
      {
        heading: "Cybersecurity is more than hacking",
        content:
          "Cybersecurity includes preventing attacks, detecting suspicious activity, responding to incidents, managing risks, protecting information, and helping people use technology safely.",
      },
    ],

    quiz: [
      {
        question: "What is the main purpose of cybersecurity?",
        options: [
          "To make computers faster",
          "To protect systems and information",
          "To create websites",
          "To replace computer hardware",
        ],
        correctAnswer: 1,
        explanation:
          "Cybersecurity focuses on protecting systems, networks, applications, and information from threats.",
      },
      {
        question: "What does confidentiality mean?",
        options: [
          "Information is always available",
          "Information is accurate",
          "Only authorized people can access information",
          "Information is deleted regularly",
        ],
        correctAnswer: 2,
        explanation:
          "Confidentiality means preventing unauthorized people from accessing information.",
      },
      {
        question: "Which of these is part of cybersecurity?",
        options: [
          "Risk management",
          "Incident response",
          "Access control",
          "All of the above",
        ],
        correctAnswer: 3,
        explanation:
          "Cybersecurity covers many areas, including risk management, incident response, and access control.",
      },
    ],
  },

  {
    id: "how-computers-work",
    roadmapId: "how-computers-work",
    title: "How Computers Work",
    description:
      "Learn the basic parts of a computer and how they work together.",
    duration: "10 min",
    xp: 60,

    sections: [
      {
        heading: "The CPU",
        content:
          "The CPU, or Central Processing Unit, executes instructions and performs calculations. You can think of it as the part of the computer that carries out the work requested by programs.",
      },
      {
        heading: "Memory and storage",
        content:
          "RAM is temporary memory used by programs while they are running. Storage, such as an SSD, keeps data even when the computer is turned off.",
      },
      {
        heading: "How programs run",
        content:
          "When you open a program, the operating system loads the program and its required data into memory. The CPU then executes the program's instructions.",
      },
      {
        heading: "Why this matters for cybersecurity",
        content:
          "Understanding how computers work helps security professionals understand where attacks can happen, such as through malicious programs, stolen files, or unauthorized access to system resources.",
      },
    ],

    quiz: [
      {
        question: "What is the main job of the CPU?",
        options: [
          "Store files permanently",
          "Execute instructions",
          "Connect to Wi-Fi",
          "Display websites",
        ],
        correctAnswer: 1,
        explanation:
          "The CPU executes instructions and performs calculations required by programs.",
      },
      {
        question: "Which type of memory is temporary?",
        options: [
          "SSD",
          "Hard drive",
          "RAM",
          "USB drive",
        ],
        correctAnswer: 2,
        explanation:
          "RAM temporarily stores data and instructions that programs are actively using.",
      },
      {
        question: "What happens when a program runs?",
        options: [
          "The CPU executes its instructions",
          "The monitor executes the program",
          "The keyboard stores the program",
          "The computer deletes the program",
        ],
        correctAnswer: 0,
        explanation:
          "The CPU executes the instructions that make up a running program.",
      },
    ],
  },

  {
    id: "operating-systems",
    roadmapId: "operating-systems",
    title: "Operating Systems",
    description:
      "Understand what an operating system does and why it is important for cybersecurity.",
    duration: "12 min",
    xp: 70,

    sections: [
      {
        heading: "What is an operating system?",
        content:
          "An operating system is software that manages a computer's hardware and provides services that applications use. Examples include Windows, Linux, macOS, Android, and iOS.",
      },
      {
        heading: "Processes",
        content:
          "A process is a program that is currently running. The operating system manages processes and gives them access to CPU time, memory, and other resources.",
      },
      {
        heading: "Files and permissions",
        content:
          "Operating systems manage files and control who can access them. Permissions help prevent users or programs from accessing resources they should not be able to use.",
      },
      {
        heading: "Why security depends on the OS",
        content:
          "Security features such as user accounts, permissions, updates, process isolation, and system logs are closely connected to the operating system.",
      },
    ],

    quiz: [
      {
        question: "What is the main role of an operating system?",
        options: [
          "Only browse the internet",
          "Manage hardware and provide services to applications",
          "Only store photos",
          "Only run antivirus software",
        ],
        correctAnswer: 1,
        explanation:
          "An operating system manages computer resources and provides services that applications use.",
      },
      {
        question: "What is a process?",
        options: [
          "A computer cable",
          "A program that is currently running",
          "A type of storage",
          "A network address",
        ],
        correctAnswer: 1,
        explanation:
          "A process is a program currently being executed by the computer.",
      },
      {
        question: "Why are file permissions important?",
        options: [
          "They make files larger",
          "They control who can access resources",
          "They increase CPU speed",
          "They connect computers to Wi-Fi",
        ],
        correctAnswer: 1,
        explanation:
          "Permissions help restrict access to files and other system resources.",
      },
    ],
  },

  {
    id: "linux-basics",
    roadmapId: "linux-basics",
    title: "Linux Basics",
    description:
      "Learn the basic Linux concepts and commands that are useful in cybersecurity.",
    duration: "15 min",
    xp: 80,

    sections: [
      {
        heading: "What is Linux?",
        content:
          "Linux is an operating system commonly used on servers, cloud systems, networking devices, and security tools. It is also available in many distributions, such as Ubuntu and Fedora.",
      },
      {
        heading: "The terminal",
        content:
          "The terminal allows users to interact with a system by entering commands. Instead of clicking through graphical menus, you can use commands to work with files and system resources.",
      },
      {
        heading: "Useful commands",
        content:
          "Commands such as pwd show your current directory, ls lists files, cd changes directories, and mkdir creates a directory. These basic commands help you navigate a Linux system.",
      },
      {
        heading: "Linux and cybersecurity",
        content:
          "Linux is widely used in cybersecurity because security professionals often work with servers, networking tools, logs, scripts, and command-line utilities.",
      },
    ],

    quiz: [
      {
        question: "Which command lists files in a directory?",
        options: [
          "ls",
          "cd",
          "pwd",
          "mkdir",
        ],
        correctAnswer: 0,
        explanation:
          "The ls command displays files and directories in the current location.",
      },
      {
        question: "What does cd do?",
        options: [
          "Deletes a file",
          "Changes the current directory",
          "Shows the current directory",
          "Creates a new user",
        ],
        correctAnswer: 1,
        explanation:
          "The cd command is used to change the current working directory.",
      },
      {
        question: "Why is Linux useful in cybersecurity?",
        options: [
          "It can only run games",
          "It is commonly used for servers and security tools",
          "It cannot use a terminal",
          "It prevents every cyberattack",
        ],
        correctAnswer: 1,
        explanation:
          "Linux is widely used in servers, security tools, networking, and command-line environments.",
      },
    ],
  },

  {
    id: "networking",
    roadmapId: "networking",
    title: "Networking",
    description:
      "Understand how computers communicate and learn the basic concepts behind network security.",
    duration: "20 min",
    xp: 100,

    sections: [
      {
        heading: "What is a network?",
        content:
          "A computer network allows devices to communicate and exchange data. Networks can connect computers, phones, servers, printers, and other devices.",
      },
      {
        heading: "IP addresses",
        content:
          "An IP address identifies a device or network interface so that data can be sent to the correct destination. IPv4 addresses are commonly written as four numbers separated by dots.",
      },
      {
        heading: "DNS",
        content:
          "DNS, or Domain Name System, translates human-friendly domain names such as example.com into IP addresses that computers can use to communicate.",
      },
      {
        heading: "Why networking matters for security",
        content:
          "Security professionals need to understand network traffic to identify suspicious connections, unauthorized access, scanning, and other unusual activity.",
      },
    ],

    quiz: [
      {
        question: "What is the purpose of an IP address?",
        options: [
          "To identify a network interface or device",
          "To store passwords",
          "To increase CPU speed",
          "To create a web page",
        ],
        correctAnswer: 0,
        explanation:
          "IP addresses help identify where network traffic should be sent.",
      },
      {
        question: "What does DNS do?",
        options: [
          "Encrypts every file",
          "Translates domain names into IP addresses",
          "Deletes network traffic",
          "Creates computer hardware",
        ],
        correctAnswer: 1,
        explanation:
          "DNS maps human-readable domain names to IP addresses.",
      },
      {
        question: "Why is networking important in cybersecurity?",
        options: [
          "Security professionals need to understand network traffic",
          "Networks are only used for gaming",
          "Networking has nothing to do with security",
          "It replaces operating systems",
        ],
        correctAnswer: 0,
        explanation:
          "Understanding network traffic helps security professionals identify suspicious and unauthorized activity.",
      },
    ],
  },

  {
    id: "web-basics",
    roadmapId: "web-basics",
    title: "Web Basics",
    description:
      "Learn how websites work and understand the basic concepts behind web security.",
    duration: "15 min",
    xp: 80,

    sections: [
      {
        heading: "How websites work",
        content:
          "When you visit a website, your browser acts as a client and communicates with a web server. The server responds with resources such as HTML, CSS, JavaScript, images, or data.",
      },
      {
        heading: "HTTP and HTTPS",
        content:
          "HTTP is a protocol used for communication between web clients and servers. HTTPS uses encryption to protect data exchanged between the browser and server.",
      },
      {
        heading: "Cookies",
        content:
          "Cookies are small pieces of data that websites can store in a browser. They can be used for things such as maintaining sessions and remembering preferences.",
      },
      {
        heading: "Why web security matters",
        content:
          "Web applications often handle sensitive information. Security problems can expose accounts, personal data, or other resources, which is why authentication, authorization, input validation, and secure communication are important.",
      },
    ],

    quiz: [
      {
        question: "What acts as the client when you visit a website?",
        options: [
          "Your web browser",
          "The web server",
          "The database",
          "The router only",
        ],
        correctAnswer: 0,
        explanation:
          "Your browser acts as the client and communicates with the web server.",
      },
      {
        question: "What is the main security benefit of HTTPS?",
        options: [
          "It makes websites load instantly",
          "It encrypts communication between the browser and server",
          "It removes all website vulnerabilities",
          "It prevents users from accessing websites",
        ],
        correctAnswer: 1,
        explanation:
          "HTTPS uses encryption to protect data exchanged between a browser and a web server.",
      },
      {
        question: "What can cookies be used for?",
        options: [
          "Maintaining sessions",
          "Increasing CPU speed",
          "Replacing the operating system",
          "Physically connecting computers",
        ],
        correctAnswer: 0,
        explanation:
          "Cookies can store information used for sessions, preferences, and other website functionality.",
      },
    ],
  },
];
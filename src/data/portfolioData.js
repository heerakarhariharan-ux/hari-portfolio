export const PERSONAL_INFO = {
  name: "Hariharan Heerakar",
  role: "Robotics R&D Enthusiast • ECE Researcher • Student Leader",
  tagline: "I don't just build projects. I engineer systems.",
  heroSubtext: "Engineering intelligent machines at the intersection of electronics, robotics, automation and real-world systems.",
  status: "ONLINE",
  version: "HARI.OS v2.6 // SECURE R&D",
  location: "Hyderabad, India",
  coordinates: "17.3850° N, 78.4867° E",
  field: "ECE / ROBOTICS / R&D",
  college: "Matrusri Engineering College",
  email: "heerakarhariharan@gmail.com",
  phone: "9704613278",
  phoneFormatted: "+91 97046 13278",
  linkedin: "https://www.linkedin.com/in/hari-haran-heerakar",
  bio: `I am an Electronics & Communication Engineering student focused on robotics, embedded systems, autonomous machines, electronics, human-machine interaction and research-oriented engineering.

My work revolves around turning ideas into functional systems — from mechanical design and embedded control to sensing, automation and intelligent interaction.

I am particularly interested in technologies that sit at the intersection of robotics, defence applications, electronics, autonomous systems and cybersecurity.`,
  technicalProfile: {
    field: "Electronics & Communication Engineering",
    focus: "Robotics / Embedded Systems / R&D",
    interests: [
      "Autonomous Systems",
      "Mechatronics",
      "Defence Technology",
      "Cybersecurity",
      "Human-Machine Interfaces"
    ]
  }
};

export const CORE_DOMAINS = [
  { id: "robotics", label: "ROBOTICS", category: "Core R&D", color: "#00F0FF", icon: "Bot" },
  { id: "ece", label: "ECE", category: "Hardware", color: "#38BDF8", icon: "Cpu" },
  { id: "embedded", label: "EMBEDDED SYSTEMS", category: "Firmware", color: "#818CF8", icon: "CircuitBoard" },
  { id: "autonomous", label: "AUTONOMOUS SYSTEMS", category: "Control", color: "#34D399", icon: "Navigation" },
  { id: "defence", label: "DEFENCE TECHNOLOGY", category: "Mission Critical", color: "#F59E0B", icon: "Shield" },
  { id: "cybersecurity", label: "CYBERSECURITY", category: "Domain Interest", color: "#EF4444", icon: "Lock" },
  { id: "rnd", label: "R&D", category: "Applied Science", color: "#A855F7", icon: "FlaskConical" },
  { id: "hmi", label: "HUMAN-MACHINE INTERACTION", category: "Interfaces", color: "#EC4899", icon: "Activity" }
];

export const EDUCATION = [
  {
    id: "btech",
    institution: "Matrusri Engineering College",
    degree: "B.Tech — Electronics & Communication Engineering",
    period: "2023 — 2027",
    status: "CURRENT",
    level: "Undergraduate",
    isPrimary: true,
    focusAreas: [
      "Digital Signal Processing",
      "Microcontrollers & Embedded C",
      "Analog & Digital Communication",
      "Control Systems Engineering",
      "VLSI & Circuit Design"
    ],
    highlights: [
      "Active Student Leader & Technical Coordinator",
      "Robotics R&D Club Leadership (Science & Tech Club, IEEE RAS)",
      "DRDO RCI Research Internship Selected Scholar"
    ]
  },
  {
    id: "intermediate",
    institution: "Sri Chaitanya",
    degree: "10+2 / Intermediate",
    period: "Pre-University",
    status: "COMPLETED",
    level: "Foundational MPC",
    isPrimary: false,
    focusAreas: [
      "Mathematics & Analytical Calculus",
      "Classical Mechanics & Electrodynamics",
      "Physical Chemistry"
    ],
    highlights: [
      "Strong foundational problem-solving & mathematical grounding",
      "Prepared for intensive competitive engineering examination"
    ]
  }
];

export const INTERNSHIPS = [
  {
    id: "drdo-rci",
    title: "RESEARCH INTERN",
    organization: "Research Centre Imarat (RCI), DRDO",
    fullOrg: "Defence Research and Development Organisation (DRDO)",
    duration: "45 DAYS",
    location: "Hyderabad, India",
    status: "COMPLETED",
    projectTitle: "Study and Implementation of FIR Filter for Dither Removal in Optical Rotation Sensor Signals",
    summary: "Analyzed and implemented digital Finite Impulse Response (FIR) filter algorithms to eliminate dither-frequency noise from optical gyro signals, improving navigational processing stability.",
    technicalDetails: {
      problemStatement: "Optical rotation sensors (Fiber Optic Gyros / Ring Laser Gyros) employ high-frequency mechanical dither to eliminate lock-in non-linearities. However, the residual dither frequency corrupts downstream navigational angle integration.",
      solutionMethod: "Engineered customized digital FIR bandstop and low-pass filter taps to isolate and attenuate the dither spike while preserving high-bandwidth angular rate dynamics without phase distortion.",
      algorithm: "Direct-form FIR convolution: y[n] = Σ b_k · x[n - k], optimized for low-latency DSP computation.",
      impact: "Eliminated high-frequency dither harmonics, preventing angle quantization errors in mission-critical guidance systems."
    },
    technologies: [
      "Digital Signal Processing (DSP)",
      "FIR Filter Synthesis",
      "MATLAB / Python Signal Processing",
      "Optical Gyro Telemetry",
      "Frequency Domain Analysis (FFT)"
    ],
    metrics: [
      { label: "Dither Noise Attenuation", value: "> 45 dB" },
      { label: "Phase Linearity", value: "Strictly Linear" },
      { label: "Signal Latency", value: "Minimized < 2.5ms" }
    ]
  }
];

export const PROJECTS = [
  {
    id: "motion-mate",
    title: "Motion-Mate",
    subtitle: "R&D & Multi-Control Robotic Platform",
    category: "ROBOTICS PLATFORM",
    status: "R&D / PROTOTYPE",
    badgeColor: "cyan",
    description: "Developed an R&D framework exploring real-time gesture tracking and human-machine interface synchronization across multi-axis wireless servo arrays.",
    visualType: "4-Wheel Mobile Robotic Chassis with Multi-Axis Arm",
    tags: [
      "ROBOTICS",
      "ESP32",
      "HMI",
      "WIRELESS CONTROL",
      "SERVO CONTROL",
      "AUTONOMOUS SYSTEMS"
    ],
    overview: "Motion-Mate combines a high-traction 4-wheel mobile rover base with a multi-DOF articulated robotic arm, governed by a low-latency ESP32 wireless communication mesh and IMU gesture sensor tracking.",
    engineeringBreakdown: [
      "Custom kinematic joint mapping for intuitive remote arm articulation.",
      "Multi-channel PWM signal generation with microsecond pulse resolution for jitter-free servo positions.",
      "Robust ESP32 Wi-Fi / Bluetooth dual-mode wireless control packet synchronization.",
      "Onboard power management handling high-current inductive actuator surges."
    ],
    role: "Lead Hardware & Embedded Systems Engineer",
    specs: {
      chassis: "4-Wheel Differential / Omni-Drive Base",
      microcontroller: "ESP32 32-bit Dual-Core MCU",
      actuators: "High-Torque Metal Gear Servos + DC Geared Motors",
      interface: "IMU Wireless Gesture Glove + GUI Command Hub"
    }
  },
  {
    id: "robo-dog",
    title: "Robo-Dog",
    subtitle: "12-DOF Quadruped Robot",
    category: "BIOMIMETIC ROBOTICS",
    status: "R&D / PROTOTYPE",
    badgeColor: "blue",
    description: "Built a 12 Degrees-of-Freedom quadruped robot using custom-designed mechanical CAD link configurations; programmed multi-channel PWM control loops in C++ to stabilize real-time gait dynamics on irregular terrains.",
    visualType: "12-DOF Quadruped Mechanism",
    tags: [
      "QUADRUPED",
      "12-DOF KINEMATICS",
      "C++ EMBEDDED",
      "PWM CONTROL",
      "GAIT DYNAMICS",
      "CAD MECHATRONICS"
    ],
    overview: "Robo-Dog is a 12-actuator biomimetic quadruped robot designed for stable trot and crawl locomotion. Each leg features 3 active degrees of freedom (Coxa roll, Femur pitch, Tibia pitch) governed by real-time inverse kinematics.",
    engineeringBreakdown: [
      "Geometric Inverse Kinematics (IK) calculation solved in C++ per leg trajectory.",
      "Coordinated trot gait cycle generator maintaining dynamic center-of-mass balance.",
      "Rigid lightweight chassis structure engineered in CAD for optimal strength-to-weight ratio.",
      "Multi-channel I2C servo driver multiplexing with closed-loop voltage telemetry."
    ],
    role: "Mechatronics Designer & Kinematics Programmer",
    specs: {
      dof: "12 Degrees of Freedom (3 per leg)",
      servos: "12x High-Torque Digital Metal-Gear Servos",
      locomotion: "Trot, Creep, and Dynamic Pitch/Roll Stance Adjustments",
      architecture: "3D Printed Structural Carbon-Composite Reinforced Brackets"
    }
  },
  {
    id: "ant-bot",
    title: "Ant-Bot",
    subtitle: "Bio-Inspired Multi-Legged Robot",
    category: "HEXAPOD LOCOMOTION",
    status: "R&D / PROTOTYPE",
    badgeColor: "amber",
    description: "Assembled an 18-servo bio-inspired multi-legged platform; developed kinematic stride coordination algorithms paired with sensor closed-loop correction feedback loops.",
    visualType: "18-Servo Hexapod Biomimetic Platform",
    tags: [
      "18-SERVO HEXAPOD",
      "TRIPOD GAIT",
      "CLOSED-LOOP CORRECTION",
      "BIOMIMETICS",
      "KINEMATICS",
      "EMBEDDED C"
    ],
    overview: "Ant-Bot implements an alternating tripod gait where three legs maintain ground support while the remaining three advance through the swing phase, ensuring static stability on complex surfaces.",
    engineeringBreakdown: [
      "Alternating tripod gait synchronization with 18 synchronized servo PWM streams.",
      "Sensor feedback integration for terrain adaptation and obstacle avoidance.",
      "Body rotation and translation in 6-DOF coordinate space without shifting leg footprints.",
      "Power distribution network with distributed decoupling capacitors to prevent brownouts."
    ],
    role: "Robotics Hardware & Locomotion Engineer",
    specs: {
      servos: "18 High-Performance Micro-Servos",
      legs: "6 Hexagonal Articulated Limbs (Coxa, Femur, Tibia)",
      gaitType: "Tripod, Ripple, and Wave Gait Matrices",
      stability: "Inherently Statically Stable 3-Point Ground Contact"
    }
  },
  {
    id: "ai-home-helper",
    title: "AI-Home Helper Bot",
    subtitle: "Indoor Assistive IoT Mobile Platform",
    category: "ASSISTIVE ROBOTICS",
    status: "R&D / PROTOTYPE",
    badgeColor: "emerald",
    description: "Designed an indoor assistive helper bot using smart IoT sensor matrices for environmental awareness and automated interaction.",
    visualType: "Compact Indoor Service Robot with Sensor Cluster",
    tags: [
      "ASSISTIVE TECH",
      "SMART IOT",
      "SENSOR MATRIX",
      "ENVIRONMENTAL AWARENESS",
      "MICROCONTROLLERS",
      "AUTOMATION"
    ],
    overview: "A compact indoor mobile assistive unit tailored for continuous environmental sensing, hazardous air quality monitoring, obstacle proximity detection, and automated smart-room task assistance.",
    engineeringBreakdown: [
      "Multi-sensor environmental matrix integrating temperature, humidity, and gas sensors.",
      "Ultrasonic and infrared ring proximity scanner for safe collision-free indoor navigation.",
      "MQTT / WebSocket wireless telemetry streaming real-time status to home automation dashboards.",
      "Autonomous docking and battery monitoring routines."
    ],
    role: "System Architect & IoT Firmware Developer",
    specs: {
      sensors: "Ultrasonic Proximity Ring + Environmental Sensor Suite",
      drive: "Dual Differential Silent Geared Drive",
      communication: "Wi-Fi Telemetry & Local Cloud Bridge",
      application: "Smart Home Assistance & Ambient Telemetry"
    }
  },
  {
    id: "self-balancing-robot",
    title: "Self-Balancing Robot",
    subtitle: "Two-Wheeled Inverted Pendulum with PID",
    category: "CONTROL SYSTEMS",
    status: "R&D / PROTOTYPE",
    badgeColor: "cyan",
    description: "Designed a two-wheeled balancing robot tuned using MPU6050 IMU sensor fusion and real-time PID stabilization loops.",
    visualType: "Two-Wheeled Inverted Pendulum",
    tags: [
      "PID CONTROL",
      "MPU6050 IMU",
      "SENSOR FUSION",
      "INVERTED PENDULUM",
      "ENCODER MOTORS",
      "CONTROL THEORY"
    ],
    overview: "A classical control engineering masterpiece: an unstable inverted pendulum on wheels dynamically maintained in vertical equilibrium via high-frequency sensor fusion and tuned Proportional-Integral-Derivative control loops.",
    engineeringBreakdown: [
      "Complementary / Kalman filtering fusing MPU6050 accelerometer and gyroscope data at 200 Hz.",
      "Real-time PID control loop computing motor PWM corrections to counter angular acceleration.",
      "Optically-encoded DC motors providing precise speed and deadband compensation.",
      "Interactive PID telemetry: Live control loop mapping input angle error to motor torque."
    ],
    role: "Control Systems & Firmware Engineer",
    specs: {
      imu: "MPU6050 6-Axis Motion Tracking Sensor",
      loopRate: "200 Hz Deterministic Control Loop",
      controlPipeline: "IMU → Angle Estimation → PID Computation → Motor H-Bridge → Dynamics Feedback",
      balanceStability: "Dynamic Recovery up to ±18° tilt angle"
    }
  },
  {
    id: "line-follower",
    title: "Autonomous Line Follower",
    subtitle: "Multi-Sensor Infrared Guidance Rover",
    category: "AUTONOMOUS NAVIGATION",
    status: "R&D / PROTOTYPE",
    badgeColor: "blue",
    description: "Assembled an automated mobile robot capable of tracking complex paths using integrated multi-sensor infrared arrays.",
    visualType: "High-Speed Mobile Rover with Optical Array",
    tags: [
      "IR SENSOR ARRAY",
      "PATH TRACKING",
      "DIFFERENTIAL STEERING",
      "ANALOG COMPARATORS",
      "ROBOTICS R&D"
    ],
    overview: "A precision path-tracking autonomous mobile rover featuring an array of calibrated infrared reflectance sensors and high-speed differential motor steering algorithms.",
    engineeringBreakdown: [
      "Multi-channel phototransistor reflectance array with active analog thresholding.",
      "Smooth curve negotiation using weighted position error calculation.",
      "High-speed H-bridge motor driver with regenerative braking.",
      "Intersection detection and recovery algorithms."
    ],
    role: "Hardware & Navigation Engineer",
    specs: {
      sensorBank: "5-Channel High-Sensitivity IR Sensor Array",
      chassis: "Low-Center-of-Gravity Lightweight Acrylic Rover",
      responseLatency: "< 5ms Path Correction Cycle",
      guidance: "Continuous Proportional Differential Path Tracking"
    }
  }
];

export const ROLES = [
  {
    id: "stc-mecs",
    title: "Ex-Vice Chair & Executive Member",
    organization: "Science and Technology Club, MECS",
    period: "Leadership Term",
    description: "Coordinated over 20 active members to direct technical innovation programs, manage student engineering projects, and conduct hands-on hardware workshops.",
    category: "Technical Club Leadership",
    teamSize: "20+ Active Members",
    badge: "EX-VICE CHAIR",
    metrics: [
      { label: "Coordinated Team", value: "20+ Engineers" },
      { label: "Initiatives", value: "Hardware & Tech Workshops" }
    ]
  },
  {
    id: "ieee-ras",
    title: "Vice Chair",
    organization: "IEEE Robotics & Automation Society (RAS)",
    period: "Leadership Term",
    description: "Managed robotics hackathons, mechatronics skill development sessions, and academic outreach activities connecting student engineers with modern robotics practices.",
    category: "Professional Society",
    teamSize: "Chapter Leadership",
    badge: "VICE CHAIR",
    metrics: [
      { label: "Focus", value: "Robotics Hackathons & Skill Hubs" },
      { label: "Domain", value: "Mechatronics & Automation" }
    ]
  },
  {
    id: "ieee-core",
    title: "IEEE Committee Member",
    organization: "IEEE Student Branch",
    period: "Active Member",
    description: "Contributed to organizing technical symposiums, research paper awareness sessions, and engineering student community initiatives.",
    category: "Professional Organization",
    badge: "COMMITTEE MEMBER"
  },
  {
    id: "ndli",
    title: "Committee Member",
    organization: "National Digital Library of India (NDLI) Club",
    period: "Active Member",
    description: "Promoted open digital academic resources, curated research reading sessions, and supported institutional digital literacy initiatives.",
    category: "Academic & Research Resource",
    badge: "COMMITTEE MEMBER"
  },
  {
    id: "student-tribe",
    title: "College Representative & Campus Ambassador",
    organization: "Student Tribe",
    period: "Campus Outreach",
    description: "Represented the college student body across statewide youth platforms, fostering student networking, startup events, and career growth sessions.",
    category: "Campus Outreach & Networking",
    badge: "CAMPUS AMBASSADOR"
  }
];

export const PUBLICATIONS = [
  {
    id: "smart-implant",
    title: "A Smart Implant with Subdermal Solar Energy Harvesting for Long-term Biomedical Monitoring",
    role: "Research Co-Author",
    domain: "Biomedical Hardware Engineering & Subdermal Energy Harvesting",
    status: "RESEARCH PUBLICATION / PAPER",
    abstract: "Contributed to embedded system micro-architecture design, optical power harvesting loops and hardware simulation validations for long-term clinical monitoring implants.",
    keyContributions: [
      "Micro-power energy harvesting circuit architecture converting transdermal optical flux into regulated DC bias.",
      "Ultra-low-power embedded micro-controller sleep/wake scheduling algorithms for persistent physiological biosensing.",
      "Hardware simulation validation assessing thermal dissipation and sub-milliwatt power budgets.",
      "Biomedical telemetry protocol design for secure external data synchronization."
    ],
    technicalHighlights: [
      { label: "Power Source", value: "Subdermal Optical Solar Harvesting" },
      { label: "Application", value: "Long-term Clinical Biosensing" },
      { label: "Hardware Focus", value: "Ultra-Low Power Micro-Architecture" }
    ]
  }
];

export const NAV_ITEMS = [
  { id: "hero", number: "00", label: "HOME", icon: "Terminal" },
  { id: "about", number: "01", label: "ABOUT", icon: "User" },
  { id: "education", number: "02", label: "EDUCATION", icon: "GraduationCap" },
  { id: "internships", number: "03", label: "INTERNSHIPS", icon: "Cpu" },
  { id: "work", number: "04", label: "WORK", icon: "Bot" },
  { id: "roles", number: "05", label: "ROLES", icon: "Network" },
  { id: "publications", number: "06", label: "PUBLICATIONS", icon: "FileText" },
  { id: "contact", number: "07", label: "CONTACT", icon: "Radio" }
];

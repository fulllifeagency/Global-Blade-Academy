import { CourseLevel, StatItem } from './types';

// Placeholder images - in a real scenario, these would be the specific assets provided
export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=2070&auto=format&fit=crop", // Wind turbine landscape
  technician: "https://images.unsplash.com/photo-1498084393753-b411b2d26b34?q=80&w=1932&auto=format&fit=crop", // Technician working
  blades: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop", // Close up or field
  repair: "https://images.unsplash.com/photo-1548337138-e87d889cc369?q=80&w=2000&auto=format&fit=crop", // Industrial detail
  team: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" // Team meeting
};

export const STATS: StatItem[] = [
  { value: "5", label: "Certification Levels", description: "From novice to master instructor" },
  { value: "100%", label: "Hands-On Focus", description: "Real-world repair scenarios" },
  { value: "50+", label: "Weeks of Training", description: "Comprehensive cumulative curriculum" },
];

export const COURSE_LEVELS: CourseLevel[] = [
  {
    id: 1,
    title: "Level 1: Foundations & Field Readiness",
    subtitle: "Start Your Journey",
    duration: "4 Weeks",
    description: "Learn blade anatomy, safety, and basic repair concepts. The essential starting point for all technicians.",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2070&auto=format&fit=crop",
    syllabus: [
      "Introduction to the wind industry",
      "Turbine and blade anatomy",
      "Composite basics and blade materials",
      "Damage types and classification",
      "Safety fundamentals (PPE, GWO concepts, rescue basics)",
      "Tools and equipment orientation",
      "Basic repair workflow overview"
    ],
    handsOn: [
      { title: "Tool Familiarization Lab", description: "Identify, assemble, and safely operate grinders, sanders, and resin equipment." },
      { title: "Material Handling Practice", description: "Measure, mix, and apply resin correctly." },
      { title: "Basic Sanding & Surface Prep", description: "Perform sanding patterns on practice panels." },
      { title: "Damage Identification", description: "Students evaluate sample panels with mock damage." }
    ]
  },
  {
    id: 2,
    title: "Level 2: Core Repair Skills",
    subtitle: "Master the Fundamentals",
    duration: "6 Weeks",
    description: "Hands-on scarfing, layups, vacuum bagging, and LEP application. Building the technician's core toolkit.",
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a782?q=80&w=2070&auto=format&fit=crop",
    syllabus: [
      "Composite theory and fiber orientation",
      "Resin systems and curing requirements",
      "Scarfing principles & geometry",
      "Standard layup techniques",
      "Vacuum bagging fundamentals",
      "LEP prep & application",
      "Gelcoat and finishing",
      "OEM spec fundamentals"
    ],
    handsOn: [
      { title: "Scarf Ratio Lab", description: "Students cut and measure proper scarf geometry." },
      { title: "Layup Simulation", description: "Multi-layer composite layups on curved panels." },
      { title: "Vacuum Bag Setup", description: "Install full vacuum system and test seal integrity." },
      { title: "LEP Application", description: "Apply leading-edge protection on mock blade sections." }
    ]
  },
  {
    id: 3,
    title: "Level 3: Advanced Repairs",
    subtitle: "Complex Problem Solving",
    duration: "10 Weeks",
    description: "Structural repairs, LPS, trailing edge work, and NDT. For those ready to handle serious damage.",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1932&auto=format&fit=crop",
    syllabus: [
      "Structural repairs (core, web, deep shell damage)",
      "Lightning Protection System (LPS) diagnostics",
      "NDT basics (tap test, UT concepts, thermal)",
      "Advanced vacuum bagging & temp control",
      "Trailing edge repairs",
      "QC processes and documentation"
    ],
    handsOn: [
      { title: "Structural Core Repair Build", description: "Remove damaged core and rebuild using OEM steps." },
      { title: "Trailing Edge Rebond", description: "Clamp, bond, and finish TE joints." },
      { title: "LPS Continuity Testing", description: "Measure resistance and diagnose mock LPS failures." },
      { title: "NDT Lab", description: "Students detect defects using tap-testing and infrared demonstrations." }
    ]
  },
  {
    id: 4,
    title: "Level 4: In-Field Operations",
    subtitle: "Real World Execution",
    duration: "12 Weeks",
    description: "Perform real-world repair cycles on elevated access systems. Mastering the environment.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
    syllabus: [
      "Platform / rope-access operations",
      "Environmental controls & field variables",
      "Nonstandard repair adaptation",
      "Job planning and time management",
      "Site leadership & communication",
      "Advanced QC & reporting"
    ],
    handsOn: [
      { title: "High-Access Simulation", description: "Perform repairs on elevated platforms or training towers." },
      { title: "Environmental Constraint Drill", description: "Students execute repairs with controlled variables (wind, temperature challenges)." },
      { title: "Full Repair Cycle", description: "Inspect → plan → repair → finish → document." },
      { title: "Team Lead Scenario", description: "Student leads a small crew through a mock incident." }
    ]
  },
  {
    id: 5,
    title: "Level 5: Master Technician",
    subtitle: "Expert & Instructor",
    duration: "18 Weeks",
    description: "Procedure writing, advanced diagnostics, and instructor-level skills. The pinnacle of the profession.",
    image: "https://images.unsplash.com/photo-1507537297725-24a1c43c8b33?q=80&w=2070&auto=format&fit=crop",
    syllabus: [
      "Repair design and engineering interpretation",
      "Advanced diagnostics & moisture mapping",
      "Writing/validating repair procedures",
      "Instructor certification modules",
      "Complex structural rebuilds",
      "Leadership, training delivery, and team management"
    ],
    handsOn: [
      { title: "Repair Procedure Drafting", description: "Students write a full OEM-style repair procedure." },
      { title: "Moisture Intrusion Mapping", description: "Operate moisture meters and identify hidden defects." },
      { title: "Capstone Repair Project", description: "Complete a full structural repair from diagnosis to sign-off." },
      { title: "Teach-Back Module", description: "Students deliver a 30-minute instructional session to peers." }
    ]
  }
];
import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa6";
// ----- PROFIL -----
export const profile = {
  name: "Hendra Rahmat, A.Md",
  initials: "HR",
  role: "Web Developer",
  tagline:
    "Welcome to my personal website where I showcase my skills and projects as a web developer.",
  description:
    "Welcome to my personal website where I showcase my skills and projects as a web developer.",
  photo: `${import.meta.env.BASE_URL}profile.jpg`,
  cvUrl:
    "https://drive.google.com/file/d/1rXNc9NFdCUQgHBfX_fIRecv9W95ippZd/view?usp=sharing",
  socials: {
    cvurl:
      "https://drive.google.com/file/d/1rXNc9NFdCUQgHBfX_fIRecv9W95ippZd/view?usp=sharing",
  },
  about: [
    "I am an education and technology enthusiast with a strong interest in designing meaningful learning experiences through curriculum development, STEM education, and emerging technologies.",
    "With a background in Computer Engineering and experience in educational product and curriculum management, I enjoy bridging the gap between technology and education. My work focuses on developing learning strategies, designing structured curricula, and transforming complex technological concepts such as Artificial Intelligence, Internet of Things, Robotics, and programming into engaging and accessible learning experiences.",
    "Beyond curriculum development, I am passionate about empowering educators through professional development, training, and facilitation. I believe that meaningful education goes beyond delivering knowledge; it is about creating opportunities for learners to explore, think critically, experiment, and innovate.",
    "I continuously explore new ideas, learn across disciplines, and turn ideas into practical learning solutions that create impact.",
  ],

  stats: [
    { value: "5+", label: "Years in EdTech" },
    { value: "500+", label: "Educators Trained" },
    { value: "50+", label: "Learning Modules" },
  ],

  focusAreas: [
    {
      title: "Curriculum Design",
      description:
        "Structured curricula and learning strategies for STEM and technology subjects.",
    },
    {
      title: "Educator Training",
      description:
        "Professional development and facilitation for teachers across regions.",
    },
    {
      title: "Learning Products",
      description:
        "Turning complex tech concepts into engaging, accessible learning experiences.",
    },
  ],

  domains: [
    "Web Development",
    "Artificial Intelligence",
    "Internet of Things",
    "Robotics",
    "Coding",
    "STEM",
  ],
};

// ----- MENU NAVBAR -----
export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// ----- KEAHLIAN -----
export const skills = [
  {
    title: "Education & Tech",
    description:
      "Designing practical vocational learning, web applications, and connected hardware systems.",
    items: [
      "Web & Mobile Dev (PHP, Laravel, React, Flutter)",
      "Computer & Network (TJKT / IoT & ESP32)",
      "Curriculum & Project Mentoring",
      "Git & GitHub",
      "MySQL & PostgreSQL",
    ],
  },
  {
    title: "Music & Session",
    description:
      "Performing, arranging, and teaching across traditional Sundanese and modern instruments.",
    items: [
      "Kacapi & Rebab",
      "Guitar, Piano & Violin",
      "Keyboard & Arranger",
      "Private Music Coaching",
      "Live & Studio Session",
    ],
  },
  {
    title: "Performing Arts",
    description:
      "Directing traditional dance training, stage repertoire, and studio operations.",
    items: [
      "Tari Jaipong Direction",
      "Sanggar Management",
      "Stage & Repertoire Coaching",
      "Pedalangan & Sundanese Arts",
    ],
  },
];

// ----- PROYEK -----
export const projects = [
  {
    id: 1,
    title: "Guru Produktif SMK PPLG / RPL",
    description:
      "Teaching and mentoring vocational high school students in software and game development, covering web programming, mobile apps, and structured project workflows.",
    category: "Vocational Tech",
    tags: ["PPLG / RPL", "Web & Mobile Dev", "SMK"],
    link: "https://github.com/lismudaparahyangan-ops",
    image: `${import.meta.env.BASE_URL}projects/rpl.jfif`,
    color: "from-blue-500 to-cyan-400",
  },
  {
    id: 2,
    title: "Guru Produktif SMK TKJ / TJKT",
    description:
      "Delivering practical instruction in computer and network engineering, including network fundamentals, wireless configuration, and hands-on lab troubleshooting.",
    category: "Vocational Tech",
    tags: ["TKJ / TJKT", "Computer & Network", "SMK"],
    link: "#",
    image: `${import.meta.env.BASE_URL}projects/tjkt.jfif`,
    color: "from-emerald-500 to-teal-400",
  },
  {
    id: 3,
    title: "Private Music Tutor (Guitar, Piano & Violin)",
    description:
      "One-on-one and private music coaching tailored to learners' pace, building technique, rhythm, repertoire, and musical confidence on guitar, piano, and violin.",
    category: "Music",
    tags: ["Guitar", "Piano", "Violin"],
    link: "#",
    image: `${import.meta.env.BASE_URL}projects/modern.jfif`,
    color: "from-violet-500 to-fuchsia-400",
  },
  {
    id: 4,
    title: "Sanggar Tari Jaipong Owner & Director",
    description:
      "Managing, directing, and developing traditional Sundanese Jaipong dance training, studio operations, repertoire coaching, and stage evaluations.",
    category: "Performing Arts",
    tags: ["Tari Jaipong", "Sanggar Seni", "Dance Direction"],
    link: "#",
    image: `${import.meta.env.BASE_URL}projects/tari.jpg`,
    color: "from-amber-500 to-orange-400",
  },
  {
    id: 5,
    title: "Traditional Session Player (Kacapi & Rebab)",
    description:
      "Performing as a session musician on traditional Sundanese instruments—kacapi and rebab—for cultural performances, stage productions, and ensemble recordings.",
    category: "Performing Arts",
    tags: ["Kacapi", "Rebab", "Traditional Session"],
    link: "#",
    image: `${import.meta.env.BASE_URL}projects/tradisi.jfif`,
    color: "from-rose-500 to-pink-400",
  },
  {
    id: 6,
    title: "Modern Session Player (Teaching Repertoire)",
    description:
      "Performing modern session arrangements across taught instruments—guitar, piano, and violin—bridging live accompaniment, arrangement, and instructional practice.",
    category: "Music",
    tags: ["Modern Session", "Arranger & Keys", "Guitar / Piano / Violin"],
    link: "#",
    image: `${import.meta.env.BASE_URL}projects/session1.jpg`,
    color: "from-sky-500 to-indigo-400",
  },
];

// ----- KONTAK & MEDIA SOSIAL -----
export const socials = [
  {
    label: "LinkedIn",
    handle: "Hendra Rahmat",
    url: "https://www.linkedin.com/in/hendra-rahmat-2590a98b/",
    icon: FaLinkedinIn,
    color: "group-hover:bg-sky-700",
  },
  {
    label: "Instagram",
    handle: "@kinantis_art_prod",
    // URL Instagram ditulis TANPA tanda @
    url: "https://www.instagram.com/kinantis_art_prod/",
    icon: FaInstagram,
    color: "group-hover:bg-pink-600",
  },
  {
    label: "WhatsApp",
    handle: "0814-6381-4423",
    // Format wa.me: kode negara 62 + nomor TANPA angka 0 di depan, TANPA tanda hubung
    // 081323664628 → 6281323664628
    url: "https://wa.me/6281463814423",
    icon: FaWhatsapp,
    color: "group-hover:bg-green-600",
  },
  {
    label: "GitHub",
    handle: "hndrrahmat-ux",
    url: "https://github.com/hndrrahmat-ux",
    icon: FaGithub,
    color: "group-hover:bg-slate-900",
  },
  {
    label: "Email",
    handle: "hndrrahmat@gmail.com",
    // mailto: → membuka aplikasi email pengunjung dengan alamat tujuan terisi otomatis
    url: "mailto:hndrrahmat@gmail.com",
    icon: FaEnvelope,
    color: "group-hover:bg-brand",
  },
];
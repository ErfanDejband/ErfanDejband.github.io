export type ExperienceEntry = {
  organization: string;
  title: string;
  start: string;
  end: string;
  context: string;
  displayRange: string;
};

export type EducationEntry = {
  degree: string;
  field: string;
  institution: string;
  years: string;
};

export type Profile = {
  name: string;
  headline: string;
  intro: string[];
  location: string;
  focus: string;
  tools: string;
  status: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  portrait: string | null;
};

export const profile: Profile = {
  name: "Yury Davydov",
  headline: "AI Engineer: production LLM systems, recommendations, real-time vision",
  intro: [
    "Yury Davydov is a physics graduate and former researcher with 17 papers on spiking neural networks and computer vision.",
    "He then worked in real-time computer vision research and development.",
    "He now ships LLM, recommendation, and image and video generation features to paying users of consumer AI apps. He designs systems end to end and works with AI coding agents daily.",
  ],
  location: "Bangkok, Thailand (remote-friendly)",
  focus: "LLM serving & routing, recommendation systems, applied computer vision",
  tools:
    "Python, C++, TypeScript, Go · PyTorch · vLLM · FastAPI · PostgreSQL · Docker/Kubernetes",
  status: "open to roles",
  experience: [
    {
      organization: "Studio Neiro",
      title: "AI Engineer",
      start: "2025-06",
      end: "present",
      context: "Consumer AI apps, iOS and web, remote",
      displayRange: "Jun 2025 – present",
    },
    {
      organization: "MotionX Studio",
      title: "AI Engineer",
      start: "2023-10",
      end: "2025-06",
      context: "Real-time computer vision research and development, Bangkok",
      displayRange: "Oct 2023 – Jun 2025",
    },
    {
      organization: "VIA Technologies",
      title: "Intelligent Vision intern",
      start: "2023-02",
      end: "2023-06",
      context: "Taipei",
      displayRange: "Feb 2023 – Jun 2023",
    },
  ],
  education: [
    {
      degree: "M.S.",
      field: "Mechanical Engineering & Automation",
      institution: "National Taipei University of Technology",
      years: "2021–2023",
    },
    {
      degree: "B.S.",
      field: "Physics with Honors",
      institution: "Moscow State University",
      years: "2016–2020",
    },
  ],
  portrait: "/profile.png",
};

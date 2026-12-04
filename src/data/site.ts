export const site = {
  name: "Tazky Ferliansyah",
  firstName: "Tazky",
  lastName: "Ferliansyah",
  logo: "Tazky.F",
  githubUser: "ZyrexFX",
  githubUrl: "https://github.com/ZyrexFX",
  email: "tazky.ferliansyah21@gmail.com",
  location: "Bogor, Indonesia",
  role: "Undergrad",
  degree: "Undergraduate B.Sc. Informatics",
  semester: "7th semester",
  focus: "Data and front-end",
  learning: ["JavaScript", "Python", "MySQL", "MongoDB"],
  year: 2026,
} as const;

export type Showcase = {
  name: string;
  url: string;
  displayUrl: string;
  description: string;
  tags: string[];
  note: string;
  desktop: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  mobile: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
};

/**
 * The one project shown as a website, not a repo card.
 * Its repository is private, so the screenshots and the live URL are the proof.
 */
export const showcase: Showcase = {
  name: "ruangGheva",
  url: "https://ruanggheva.site",
  displayUrl: "ruanggheva.site",
  description:
    "A warm landing page for a children's tutoring service in Bogor, plus a small admin panel behind it. Parents can meet the teacher, check programmes and prices, pick a weekly slot, and register from their phone.",
  tags: ["Landing page", "Admin panel", "Next.js", "TypeScript"],
  note: "The repository is private, so there's no code link for this one. The live site is open to visit.",
  desktop: {
    src: "/showcase/ruanggheva-desktop.webp",
    width: 1440,
    height: 900,
    alt: "ruangGheva homepage on a desktop screen: a cream hero that reads “Tempat belajar yang hangat untuk si kecil bertumbuh”, with an illustration of two children reading at a desk and a weekly class card.",
  },
  mobile: {
    src: "/showcase/ruanggheva-mobile.webp",
    width: 780,
    height: 1688,
    alt: "The same ruangGheva homepage on a phone, with the hero stacked above full-width register and WhatsApp buttons.",
  },
};

export type ProjectPreview = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type FeaturedRepo = {
  repo: string;
  tags: string[];
  liveUrl?: string;
  description?: string;
  preview?: ProjectPreview;
  fallback: {
    name: string;
    description: string;
    url: string;
    homepage: string | null;
    language: string | null;
    license: string | null;
    pushedAt: string;
    topics: string[];
  };
};

/**
 * Project picks, not an auto-generated list.
 * Add new entries here to show a public repository on the page.
 * Fill `fallback` with the last known metadata so the work section
 * still has something to show when the GitHub API is unreachable.
 */
export const featuredRepos: FeaturedRepo[] = [
  {
    repo: "flagmint",
    tags: ["Geography quiz", "Two languages", "Next.js"],
    liveUrl: "https://flagmint.vercel.app",
    description:
      "A flag, capital, and subdivision flag quiz in Indonesian and English. Short rounds, typed answers.",
    preview: {
      src: "/previews/flagmint.webp",
      width: 640,
      height: 400,
      alt: "flagmint homepage on a desktop screen: a dark quiz page that reads “Dunia, satu bendera setiap kali.”, with a sample flag question card beside it.",
    },
    fallback: {
      name: "flagmint",
      description:
        "Flag, capital, and subdivision flag quizzes in Indonesian and English. Short rounds, typed answers.",
      url: "https://github.com/ZyrexFX/flagmint",
      homepage: "https://flagmint.vercel.app",
      language: "TypeScript",
      license: "MIT",
      pushedAt: "2026-11-23T12:24:31Z",
      topics: ["flags", "geography", "indonesia", "nextjs", "quiz"],
    },
  },
  {
    repo: "sentimen-access-kai",
    tags: ["Sentiment analysis", "FastAPI", "scikit-learn"],
    liveUrl: "https://sentimen-access-kai.vercel.app",
    description:
      "Review sentiment for Access by KAI, from TF-IDF and a LinearSVC model behind FastAPI to a React front end.",
    preview: {
      src: "/previews/sentimen-access-kai.webp",
      width: 640,
      height: 400,
      alt: "sentimen-access-kai homepage on a desktop screen: a light dashboard that reads “Pahami sentimen ulasan Access by KAI”, with a review input and a three-stage model explanation.",
    },
    fallback: {
      name: "sentimen-access-kai",
      description:
        "Analisis sentimen ulasan Access by KAI: FastAPI, TF-IDF + LinearSVC, React.",
      url: "https://github.com/ZyrexFX/sentimen-access-kai",
      homepage: "https://sentimen-access-kai.vercel.app",
      language: "Python",
      license: null,
      pushedAt: "2026-11-24T03:17:20Z",
      topics: ["fastapi", "indonesia", "react", "scikit-learn", "sentiment-analysis", "vercel"],
    },
  },
];

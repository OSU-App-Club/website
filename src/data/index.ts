import type { MemberCardItem, ProjectCardItem, TeamCardItem } from "@/types";

const pastProjectsData: ProjectCardItem[] = [
  {
    title: "Beavbright",
    description:
      "Beavbright is a web platform that allows students to find and share study resources. The platform is built using Next.js, Tailwind CSS, and PostgreSQL. We completed this project during the Spring 2024 term.",
    href: "/",
    github: "https://github.com/OSU-App-Club/beavbright",
    live: "https://beavbright-web.vercel.app/",
    images: ["/beavbright-1.png", "/beavbright.png"],
    video: "",
    tags: ["Next.js", "Tailwind CSS", "PostgreSQL"],
  },
  {
    title: "BeavsAI",
    description:
      "BeavsAI is a full-stack web application that allows OSU students to have conversations with their course syllabi. Simply add the course and start chatting away. The frontend was made in React, the backend in Express.js and MongoDB, and AI service using Python. We completed this project during the Fall 2023 term.",
    href: "/",
    github: "https://github.com/OSU-App-Club/beavsai-frontend",
    live: "https://beavsai.onrender.com/",
    images: [
      "/beavsai.png",
      "https://d3uraa353l50l1.cloudfront.net/image-1705999424668-Screen_Shot_2023-12-08_at_11.06.02_PM_d9zj0j.png?Expires=1866411416&Key-Pair-Id=K2QFIALPUONXG1&Signature=CX2myqCLMHfzQpsKCMa6K8bH3~DCMYq~s6u-ZYgtFZlbCOBbFMqwBCpk-5hWvRBt0oRl4mKW44eWpEhq85V0pktXK3A8Gl~sEDoTvYJUWhbtNSxScLlhltWFV3y~TBN04a-uqgJ6n0UbYXm-bJvQkAIHtdUytm-nUJ9bx1Lx5MvtsCWSLU2D6Nv4v9qlfHfsBsUQyl3XZrLjnVjrHi3zTNclBCg449pdXKDUixxLysrcY4PRtlDxsUTxYADmli~EEqfI3BId94oui~Pf1BjAimwXOXgvdcXx~1Fv9bMjqc1Xn3J~fCbc~1AVvXeM9yy1RyjOPiOnKHgjDb1wDz3yug__",
      "/beavsai-2.png",
      "beavsai-3.png",
      "beavsai-4.png",
      "beavsai-5.png",
    ],
    video: "",
    tags: [
      "React",
      "PineconeDB",
      "Express.js",
      "RAG",
      "MongoDB",
      "Python",
      "Langchain",
    ],
  },
  {
    title: "Gesture Project",
    description:
      "Gesture Project is a full-stack web application that allows users to control their computer using hand gestures. It is a NextJS web app which reads hand gestures from Ultraleap 3Di camera and user interface is displayed through Holo Industries holographic plate. The backend is deployed on AWS ECS cluster via AWS Copilot using gRPC and Apache Kafka to distrubute messages. The project was made during Spring 2023",
    href: "/",
    github: "https://github.com/OSU-App-Club/GestureProject-AWS",
    live: "https://www.youtube.com/watch?v=OmSSALhqRVc",
    images: ["/gesture-1.webp", "/gesture-2.webp", "/gesture-3.png"],
    video: "",
    tags: [
      "RabbitMQ",
      "Ultraleap 3Di",
      "Holo Industries",
      "AWS ECS",
      "gRPC",
      "AWS Copilot",
      "Apache Kafka",
      "Go",
    ],
  },
  {
    title: "Portfolio Websites",
    description:
      "As a part of spring 2023, we had a portfolio website competition where members of our club were tasked with building a portfolio website throughout the term. We allowed members to choose what individual technologies they used, with the only requirement being that the website had to be hosted on the web. The winners of the competition were awarded a prize. Here are the top 3 winners.",
    href: "/",
    github: "https://github.com/nyumat/showcase",
    live: "https://www.youtube.com/watch?v=OmSSALhqRVc",
    images: ["/website.png", "/website-1.png", "/website-2.png"],
    video: "",
    tags: ["React", "JavaScript", "Svelte", "HTML/CSS", "Angular", "Wix"],
  },
];

export interface ClubContactItem {
  display: string;
  link?: string;
}

export interface ClubInfoData {
  email?: ClubContactItem;
  discord?: ClubContactItem;
  meetingTime?: ClubContactItem;
  meetingLocation?: ClubContactItem;
  instagram?: ClubContactItem;
  [key: string]: ClubContactItem | undefined;
}

export interface SheetData {
  members: MemberCardItem[];
  officers: TeamCardItem[];
  clubInfo: ClubInfoData;
}

const SHEET_ID = import.meta.env.PUBLIC_GOOGLE_SHEET_ID;

const HEADER_MAP: Record<string, string> = {
  name: "name",
  fullname: "name",
  photolink: "image",
  photo: "image",
  image: "image",
  imageurl: "image",
  bio: "biography",
  biography: "biography",
  about: "biography",
  role: "role",
  position: "role",
  website: "other",
  portfolio: "other",
  other: "other",
  github: "github",
  email: "email",
  linkedin: "linkedin",
};

const ROLE_PRIORITY: Record<string, number> = {
  president: 1,
  "vice president": 2,
  "secretary & webmaster": 3,
  secretary: 4,
  webmaster: 5,
  treasurer: 6,
  "public relations": 7,
  "community outreach": 8,
};

function getRoleRank(role: string): number {
  const clean = role.toLowerCase().trim();
  for (const [key, rank] of Object.entries(ROLE_PRIORITY)) {
    if (clean.includes(key)) return rank;
  }
  return 99;
}

function normalizeHeader(label: string): string {
  const clean = label.toLowerCase().replace(/[^a-z0-9]/g, "");
  return HEADER_MAP[clean] ?? clean;
}

function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";

  const driveMatch = trimmed.match(
    /(?:drive\.google\.com\/(?:file\/d\/|open\?id=)|docs\.google\.com\/file\/d\/)([a-zA-Z0-9_-]+)/,
  );
  if (driveMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
  }

  if (/^(https?:\/\/|\/|mailto:)/i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function normalizeGitHubUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("github.com/")) return `https://${trimmed}`;
  return `https://github.com/${trimmed.replace(/^@/, "")}`;
}

function resolveAvatar(imageUrl: string, githubUrl: string): string {
  if (imageUrl.trim()) return normalizeUrl(imageUrl);
  const match = githubUrl.match(/github\.com\/([a-zA-Z0-9_-]+)/);
  if (match?.[1]) return `https://avatars.githubusercontent.com/${match[1]}`;
  return "/no-photo.png";
}

function cellToString(cell: { v?: unknown } | null | undefined): string {
  return cell?.v == null ? "" : String(cell.v).trim();
}

let inFlightFetch: Promise<SheetData | null> | null = null;

export async function fetchSheetData(): Promise<SheetData | null> {
  if (!SHEET_ID) return null;
  if (inFlightFetch) return inFlightFetch;

  inFlightFetch = (async () => {
    try {
      const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&headers=1`;
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return null;

      const text = await res.text();
      const match = text.match(
        /google\.visualization\.Query\.setResponse\(([\s\S]*)\);?\s*$/,
      );
      if (!match?.[1]) return null;

      const json = JSON.parse(match[1]);
      const cols: Array<{ label?: string }> = json?.table?.cols ?? [];
      const rows: Array<{ c?: Array<{ v?: unknown } | null> }> =
        json?.table?.rows ?? [];

      const headers = cols.map((col) => normalizeHeader(col.label ?? ""));
      const members: MemberCardItem[] = [];
      const officers: TeamCardItem[] = [];
      const clubInfo: ClubInfoData = {};

      for (const row of rows) {
        const cells = row.c ?? [];
        const record: Record<string, string> = {};
        headers.forEach((key, idx) => {
          if (key) record[key] = cellToString(cells[idx]);
        });

        const name = record.name ?? "";
        if (name) {
          const github = normalizeGitHubUrl(record.github ?? "");
          const linkedin = normalizeUrl(record.linkedin ?? "");
          const other = normalizeUrl(record.other ?? "");
          const email = (record.email ?? "").trim();
          const biography = (record.biography ?? "").trim();
          const image = resolveAvatar(record.image ?? "", github);
          const role = (record.role ?? "").trim();

          const member: MemberCardItem = {
            name,
            image,
            github: github || undefined,
            linkedin: linkedin || undefined,
            other: other || undefined,
            email: email || undefined,
            biography: biography || undefined,
          };
          members.push(member);

          if (role && role.toLowerCase() !== "member") {
            officers.push({ ...member, role });
          }
        }

        const label = cellToString(cells[9])
          .toLowerCase()
          .replace(/[^a-z]/g, "");
        const display = cellToString(cells[10]);
        const rawLink = cellToString(cells[11]);
        const link = rawLink ? normalizeUrl(rawLink) : undefined;

        if (label && display) {
          if (label.includes("email")) {
            clubInfo.email = { display, link: link || `mailto:${display}` };
          } else if (label.includes("discord")) {
            clubInfo.discord = {
              display,
              link: link || `https://${display.replace(/^https?:\/\//, "")}`,
            };
          } else if (label.includes("time")) {
            clubInfo.meetingTime = { display, link };
          } else if (label.includes("location") || label.includes("place")) {
            clubInfo.meetingLocation = { display, link };
          } else if (label.includes("instagram")) {
            clubInfo.instagram = {
              display,
              link:
                link ||
                `https://www.instagram.com/${display.replace(/^@/, "")}/`,
            };
          } else {
            clubInfo[label] = { display, link };
          }
        }
      }

      officers.sort((a, b) => getRoleRank(a.role) - getRoleRank(b.role));
      return { members, officers, clubInfo };
    } catch (err) {
      console.warn("[GoogleSheets] Failed to fetch live sheet data:", err);
      return null;
    } finally {
      inFlightFetch = null;
    }
  })();

  return inFlightFetch;
}

export { pastProjectsData };

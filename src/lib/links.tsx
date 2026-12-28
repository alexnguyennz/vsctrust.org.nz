import {
  HeartHandshake,
  HandCoins,
  Megaphone,
  type LucideIcon,
} from "lucide-react";
import {
  IconBackpack,
  IconUsersGroup,
  IconShieldCheck,
  IconNews,
  IconMapPin,
  type Icon,
} from "@tabler/icons-react";
import { DoSomeGood, Take10 } from "@/components/ProgrammeLogos.tsx";

interface MenuLink {
  title: string;
  href: string;
  description: string;
  icon: LucideIcon | Icon | (() => JSX.Element);
  logo?: boolean;
  children?: {
    title: string;
    href: string;
    description: string;
    icon: LucideIcon | Icon | (() => JSX.Element);
  }[];
}

interface MenuLinks {
  [key: string]: MenuLink[];
}

export const menuLinks: MenuLinks = {
  "About Us": [
    {
      title: "The Team",
      href: "/team/",
      description: "The people running our programmes",
      icon: IconUsersGroup,
    },
    {
      title: "The Trust",
      href: "/trust/",
      description: "Meet our trustees",
      icon: IconShieldCheck,
    },
    {
      title: "News",
      href: "/news/",
      description: "Stories and updates",
      icon: IconNews,
    },
  ],
  "Our Work": [
    {
      title: "Do Some Good",
      href: "/dosomegood/",
      description: "Kai for tamariki in local schools",
      icon: DoSomeGood,
      logo: true,
    },
    {
      title: "Take 10",
      href: "/take10/",
      description: "A free late-night safe space",
      icon: Take10,
      logo: true,
      children: [
        {
          title: "Take 10 Wellington",
          href: "/take10-wellington/",
          description: "Courtenay Place",
          icon: IconMapPin,
        },
        {
          title: "Take 10 Auckland",
          href: "/take10-auckland/",
          description: "Te Wharekura, Quay Street",
          icon: IconMapPin,
        },
      ],
    },
  ],
  "Get Involved": [
    {
      title: "Support Us",
      href: "/support-us/",
      description: "Donate and help us grow",
      icon: HandCoins,
    },
    {
      title: "Volunteer",
      href: "/volunteer/",
      description: "How you can help out",
      icon: HeartHandshake,
    },
    {
      title: "Sponsor a School",
      href: "/sponsor-a-school/",
      description: "Help a school or kindergarten",
      icon: IconBackpack,
    },
    {
      title: "Become a Sponsor",
      href: "/sponsor/",
      description: "Put your brand on Take 10",
      icon: Megaphone,
    },
  ],
};
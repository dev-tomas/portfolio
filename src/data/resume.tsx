import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon, Monitor, Wrench, Shield, Users, Server, Settings, Cpu, LifeBuoy } from "lucide-react";import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";


export const DATA = {
  name: "Tomas Lindblom",
  initials: "TL",
  url: "https://dillion.io",
  location: "Helsinki, Suomi",
  locationLink: "https://www.google.com/maps/place/Helsinki",
  description:
    "Monipuolinen digiosaaja, tietojenkäsittelyn tradenomi ja nuorisotyön ammattilainen. Hallitsen niin ohjelmistot kuin fyysiset laitteetkin, ja taklaan vaikeimmatkin IT-haasteet periksiantamattomalla asenteella",
  summary:
    "Vuoden 2017 valmistumiseni jälkeen työskentelin monipuolisesti nuoriso- ja vapaa-ajan ohjauksen parissa. Vuonna 2022 päätin seurata toista suurta mielenkiinnon kohdettani eli teknologiaa, joten aloitin [tietojenkäsittelyn tradenomiopinnot](/#education). Nautin erilaisten IT-projektien parissa työskentelystä – yksi tuoreimmista töistäni on [verkkovalmennussivusto, jonka löydät projektit-osiosta](/#projects). Minua kiehtoo se, miten teknisellä osaamisella ja Helpdesk-tuella voidaan helpottaa ihmisten arkea.",
  avatarUrl: "/me.png",
  skills: [
    { name: "IT-tuki & Helpdesk", icon: LifeBuoy },
    { name: "Laitteistoasennukset", icon: Cpu },
    { name: "Vianmääritys & Ongelmanratkaisu", icon: Wrench },
    { name: "Windows & MacOS", icon: Monitor },
    { name: "Tietoturvakäytännöt", icon: Shield },
    { name: "Tikettijärjestelmät", icon: Server },
    { name: "Laitteiden konfigurointi", icon: Settings },
    { name: "IT-asiakaspalvelu", icon: Users },
    { name: "Projektinhallinta", icon: NotebookIcon },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "hello@example.com",
    tel: "+123456789",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/dev-tomas",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://dub.sh/dillion-linkedin",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://dub.sh/dillion-twitter",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://dub.sh/dillion-youtube",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Power Finland Oy",
      href: "https://www.power.fi",
      badges: [],
      location: "Suomi",
      title: "Asentaja",
      logoUrl: "power.png", 
      start: "Syyskuu 2024",
      end: "Nykyhetki",
      description: "Support-asentajan työssä yhdistyvät laaja-alainen tekninen ongelmanratkaisu ja ystävällinen asiakaspalvelu nopeatempoisessa myymäläympäristössä. Päivittäisiin tehtäviin kuuluu erilaisten laitteiden – kuten tietokoneiden, puhelinten ja televisioiden – asennukset, tiedonsiirrot, vianmääritykset sekä asennuspalveluiden myynti. Rooli vaatii oma-aloitteista otetta tiedonhakuun ja kykyä auttaa asiakkaita monimutkaisissakin tietoteknisissä haasteissa hymyissä suin.",
    },
    {
      company: "Vantaan kaupunki ",
      href: "https://www.vantaa.fi",
      badges: [],
      location: "Vantaa",
      title: "Nuorisotyöntekijä",
      logoUrl: "vantaa.png",
      start: "Elokuu 2023",
      end: "Helmikuu 2024",
      description: "Nuorten ohjaus ja tukeminen erilaisissa toimintaympäristöissä.",
    },
    {
      company: "Helsingin kaupunki",
      href: "https://www.hel.fi",
      badges: [],
      location: "Helsinki",
      title: "Rantapelastaja",
      logoUrl: "helsinki.png",
      start: "Toukokuu 2023",
      end: "Elokuu 2023",
      description: "Asiakasturvallisuuden valvonta, ensiapu ja rantapelastustehtävät.",
    },
    {
      company: "Vantaan kaupunki",
      href: "https://www.vantaa.fi",
      badges: [],
      location: "Vantaa",
      title: "Nuorisotyöntekijä",
      logoUrl: "vantaa.png",
      start: "Joulukuu 2020",
      end: "Toukokuu 2022",
      description: "Avoimen nuorisotyön suunnittelu ja toteutus, vastuu pelitalosta ja sen toiminnasta",
    },
    {
      company: "Naviter Oy / Adecco Oy",
      href: "",
      badges: [],
      location: "Suomi",
      title: "Varastotyöntekijä",
      logoUrl: "naviter.png",
      start: "Heinäkuu 2020",
      end: "Joulukuu 2020",
      description: "Varastonhallinta ja logistiikan käytännön tehtävät.",
    },
    {
      company: "Kriminaalihuollon tukisäätiö",
      href: "https://www.krits.fi",
      badges: [],
      location: "Suomi",
      title: "Ohjaaja",
      logoUrl: "rets.png",
      start: "Lokakuu 2018",
      end: "Joulukuu 2019",
      description: "nykyisin Rikoksettoman elämän tukisäätiö. Asiakkaiden tukeminen, arjenhallinnan ohjaus ja kuntouttava työote.",
    },
  ],
  education: [
    {
      school: "Laurea ammattikorkeakoulu",
      href: "https://buildspace.so",
      degree: "Liiketalouden ammattikorkeakoulututkinto, tietojenkäsittely",
      logoUrl: "laurea.png",
      start: "2022",
      end: "2026",
    },
    {
      school: "Keuda",
      href: "https://uwaterloo.ca",
      degree: "Nuoriso- ja vapaa-ajan ohjauksen perustutkinto",
      logoUrl: "keuda.png",
      start: "2014",
      end: "2017",
    },  
  ],
  projects: [
  
    {
      title: "Verkkosivuprojekti",
      href: "https://magicui.design",
      dates: "June 2023 - Present",
      active: true,
      description:
        "Designed, developed and sold animated UI components for developers.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Stripe",
        "Shadcn UI",
        "Magic UI",
      ],
      links: [
        {
          type: "Website",
          href: "https://fannisavela.fi",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/magicuidesign/magicui",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "https://cdn.magicui.design/bento-grid.mp4",
    },
    
    {
      title: "Opinnäytetyö",
      href: "https://llm.report",
      dates: "April 2023 - September 2023",
      active: true,
      description:
        "Developed an open-source logging and analytics platform for OpenAI: Log your ChatGPT API requests, analyze costs, and improve your prompts.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
        "Magic UI",
        "Stripe",
        "Cloudflare Workers",
      ],
      
      links: [
        {
          type: "Website",
          href: "https://llm.report",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/dillionverma/llm.report",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "https://cdn.llm.report/openai-demo.mp4",
    },
      {
      title: "Korson Pelitalon Perustaminen",
      href: "",
      dates: "2023 - 2024",
      active: true,
      description: "Vastasin uuden pelitalon pystyttämisestä Korson nuorisotilalle. Projekti sisälsi laitteistovaatimusten määrittelyn, budjetoinnin ja hankintojen toteuttamisen. Asensin ja konfiguroin pelikoneet käyttövalmiiksi sekä kehitin tilan tietoturvakäytäntöjä (esim. automaattiset välimuistin ja salasanojen tyhjennykset) nuorten yksityisyyden suojaamiseksi. Lisäksi toimin ohjaajana digitaalisessa nuorisotyössä.",
      technologies: [
        "Laitteistoasennukset",
        "Budjetointi & Hankinta",
        "Tietoturvakäytännöt",
        "Käyttöjärjestelmät (Windows)",
        "Digitaalinen nuorisotyö",
      ],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "Automatic Chat",
      href: "https://automatic.chat",
      dates: "April 2023 - March 2024",
      active: true,
      description:
        "Developed an AI Customer Support Chatbot which automatically responds to customer support tickets using the latest GPT models.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
        "Magic UI",
        "Stripe",
        "Cloudflare Workers",
      ],
      links: [
        {
          type: "Website",
          href: "https://automatic.chat",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/automatic-chat.mp4",
    },
  ],
  hackathons: [
    {
      title: "Ensiapukurssi EA1",
      dates: "Toukokuu 2023",
      location: "Helsinki",
      description: "Hätäensiapu ja pelastustoimet. Valmius toimia yllättävissä hätätilanteissa.",
      image: "",
      links: [],
    },
    {
      title: "Hygieniapassi",
      dates: "2020",
      location: "Suomi",
      description: "Suoritettu osana nuoriso-ohjaajan työtä.",
      image: "",
      links: [],
    }
    ],
} as const;
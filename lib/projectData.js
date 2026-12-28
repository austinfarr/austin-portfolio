export const projectData = [
  {
    id: 1,
    image: "/work/AriseAfricaMockup.png",
    imageWidth: 2001,
    imageHeight: 1501,
    category: "Next.JS",
    name: "Arise Auctions",
    short_description:
      "A real-time digital auction platform that helped Arise Africa raise funds for children in Zambia.",
    long_description:
      "Arise Africa needed a better way to run the silent auction at their annual fundraiser — their old third-party service was expensive and clunky. I built them a custom real-time auction platform where guests could browse items, watch bids update live, and outbid each other from their phones. \n The app debuted at the \"Arise Together\" event with over 200 guests bidding throughout the night. The live, competitive bidding kept people engaged, the event raised significant funds for Zambia's youth, and the organization now owns a platform they can reuse for every future event instead of paying a vendor each year.",
    tools: ["Next.js", "Supabase", "MaterialUI", "Twilio Auth"],
    link: "/",
    github: "",
  },
  {
    id: 2,
    image: "/work/PortfolioSite.png",
    imageWidth: 2794,
    imageHeight: 1922,
    category: "Next.JS",
    name: "Portfolio Website",
    short_description:
      "I created this personal site to showcase my development projects I'm working on and tools I'm learning.",
    long_description:
      "My portfolio is a dynamic showcase of my work, built on the robust and agile framework of Next.js. TailwindCSS paired with ShadCN gives it a sharp, responsive design that adapts fluidly across devices, while Framer Motion breathes life into each page with subtle animations. \n Here, I want to show my skills and connect with new people to collaborate on exciting new projects. If you want to work together, don't hesitate to reach out!",
    tools: ["Next.js", "TailwindCSS", "ShadCN", "Framer Motion"],
    link: "/",
    github: "https://github.com/austinfarr/austin-portfolio",
  },
  {
    id: 3,
    image: "/work/traditions-site.png",
    imageWidth: 1920,
    imageHeight: 1440,
    category: "Next.JS",
    name: "Traditions Insurance Group",
    featured: true,
    short_description:
      "A fresh online presence for an independent insurance agency — rebuilt from Squarespace to be fast, professional, and easy to find.",
    long_description:
      "Traditions Insurance Group's Squarespace site was slow, hard to customize, and nearly invisible in search — a real problem for a business whose new clients mostly arrive through Google. I rebuilt their site from the ground up at traditions-group.com. \n The new site gives the agency a clean, professional presence that loads instantly on any device and puts their coverage offerings front and center. Search visibility and page speed improved significantly after the migration, and the agency can now update content and add new coverage lines quickly instead of fighting a website builder.",
    tools: ["Next.js", "TailwindCSS", "ShadCN"],
    link: "https://www.traditions-group.com",
    github: "",
  },
  {
    id: 4,
    image: "/work/neighborsure-site.png",
    imageWidth: 1280,
    imageHeight: 800,
    category: "Next.JS",
    name: "NeighborSure",
    short_description:
      "The online home for a community-first insurance agency, where neighbors can request quotes and send documents straight to their agent.",
    long_description:
      "NeighborSure is a local insurance agency built around a simple idea: coverage should feel personal, not corporate. I designed and built their website to carry that same feeling — warm, trustworthy, and unmistakably local, from the custom branding down to the \"Built by Neighbors, For Neighbors\" story. \n The centerpiece is the quote-request flow: visitors share what they're looking for and can attach documents like existing policies or declarations pages, which land directly in their agent's inbox — no phone tag, no follow-up emails asking for paperwork. \n The site replaced the agency's aging Squarespace page, preserving every old link and adding the search-engine fundamentals a local business depends on to get found.",
    tools: ["Next.js", "TailwindCSS", "ShadCN", "Resend"],
    link: "https://www.neighborsure.com",
    github: "",
  },
  {
    id: 5,
    image: "/work/speeche-site.png",
    imageWidth: 1280,
    imageHeight: 800,
    category: "E-Commerce",
    name: "Speeche & Co.",
    featured: true,
    short_description:
      "An apparel brand for speech-language pathologists that my wife and I designed, built, and launched end to end.",
    long_description:
      "Speeche & Co. is a direct-to-consumer apparel brand I run with my wife Raney, a school-based speech-language pathologist. The idea: SLPs deserve better than clip-art t-shirts. We make buttery-soft, garment-dyed pieces with an editorial, minimal aesthetic — \"wear the work you love.\" \n This one goes beyond writing code. I own the whole operation: the brand identity, the product designs and production print files, the storefront at speeche.co, email marketing, analytics, and the print-on-demand fulfillment behind every order. \n The site itself is intentionally simple and fast — a photo-driven storefront with a shoppable product grid, an email list with a first-order discount, and real behavioral analytics that have already shaped design decisions since launch.",
    tools: ["Next.js", "Klaviyo", "Printify", "Etsy", "Vercel"],
    link: "https://speeche.co",
    github: "",
  },
  {
    id: 6,
    image: "/work/overcharged-site.png",
    imageWidth: 1280,
    imageHeight: 800,
    category: "Next.JS",
    name: "Overcharged Electric",
    short_description:
      "An energy plan marketplace where people in deregulated states compare live electricity rates and switch to a better plan in minutes.",
    long_description:
      "Most people overpay for electricity without knowing they have a choice. Overcharged Electric, an independent energy broker, fixes that — and I built the marketplace at overchargedelectric.com that makes it possible. \n Visitors type in their ZIP code and instantly see live residential electricity plans for their area, with real rates pulled from the broker's plan network. From there they can compare options and enroll directly on the site — no phone call required. Businesses get their own path: a commercial quote flow that routes their energy needs straight to the broker's team. \n Beyond the marketplace itself, the site is a full marketing presence — resources, company story, and the SEO groundwork a growing brokerage needs to compete for customers searching for a better rate.",
    tools: ["Next.js", "TailwindCSS", "ShadCN", "Power Kiosk API"],
    link: "https://overchargedelectric.com",
    github: "",
  },
  {
    id: 7,
    image: "/work/guppio.png",
    imageWidth: 1440,
    imageHeight: 617,
    imageAlt: "A guppy chasing a school of fish with a shark closing in behind it",
    screenshots: [
      { src: "/work/guppio-1-hunt.jpg", alt: "A lionfish fleeing a shark in the multiplayer arena" },
      { src: "/work/guppio-2-crown.jpg", alt: "An orca wearing the leaderboard crown at the surface" },
    ],
    category: "Game",
    name: "gupp.io",
    featured: true,
    short_description:
      "A multiplayer browser game where you start as a tiny guppy, dodge bigger fish, and eat your way up to an orca.",
    long_description:
      "I built gupp.io around a split-second decision. Do you chase one more fish, or save your dash for the shark behind you? Every time you grow, the fish you used to run from can become your next meal.\nThe trickiest part was making a close escape feel fair. The server runs the ocean 30 times a second and decides who eats whom. I shared the movement rules between the server and the browser so your fish can react to a turn or a dash without waiting for a round trip over the network.\nYou can share a room with friends or play solo. I drew the fish and their animations in code with Canvas, so the same game runs on a phone or a desktop.",
    tools: ["TypeScript", "Canvas 2D", "Node.js", "WebSockets", "Vite"],
    link: "https://gupp.io/",
    linkLabel: "Play gupp.io",
    github: "",
  },
];

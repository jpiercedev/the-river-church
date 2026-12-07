/**
 * Site content — all editable marketing copy lives here so the church can
 * update text without touching component code. Centralizing strings also
 * keeps JSX free of unescaped typographic characters.
 */
import type { StaticImageData } from "next/image";

import { site } from "@/lib/site";
import kevinBishop from "@/assets/kevin-bishop-portrait-oct22.jpg";
import sharonBishop from "@/assets/sharon-bishop.webp";
import jacobAnderson from "@/assets/jacob-anderson.webp";
import amandaRoberson from "@/assets/amanda-roberson.webp";
import erleneJackson from "@/assets/erlene-jackson.webp";
import debraFiegen from "@/assets/debra-fiegen.webp";
import arnoldKing from "@/assets/arnold-king.webp";
import baptism from "@/assets/baptism.webp";
import fellowshipCookout from "@/assets/fellowship-cookout.webp";
import ladiesNight from "@/assets/ladies-night.webp";
import powerForce from "@/assets/power-force-october-25.png";
import ironMenConference from "@/assets/iron-men-conference-december-2026.png";
import christmasRollerSkating from "@/assets/christmas-roller-skating-party-2026.png";
import christmasEveService from "@/assets/christmas-eve-service-2026.jpg";
import holidaySchedule from "@/assets/holiday-schedule-2026.jpg";
import debbieWinkler from "@/assets/debbie-winkler.png";

export type NavItem = { label: string; href: string };

/** Primary navigation shared by desktop and mobile menus. */
export const navItems: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Ministries", href: "/ministries" },
  { label: "Our Team", href: "/#team" },
  { label: "Messages", href: "/#message" },
  { label: "Events", href: "/#events" },
  { label: "Prayer", href: "/#visit" },
];

export const giveLink: NavItem = { label: "Give", href: site.links.give };

export const dailyVerse = {
  text:
    "There is a river whose streams make glad the city of God, the holy place where the Most High dwells.",
  reference: "Psalm 46:4",
};

export const hero = {
  eyebrow: "Welcome To The River Church",
  titleLine1: "Igniting Fire,",
  titleLine2: "Faith and Freedom!",
  body:
    "A welcoming church family in Wisconsin Rapids where people encounter God, grow in faith, and discover freedom in Christ.",
  primaryCta: { label: "Plan Your Visit", href: "#visit" },
  secondaryCta: { label: "Watch A Message", href: "#message" },
};

export const intro = {
  eyebrow: "You Belong Here",
  heading: "Join Us This Sunday",
  body:
    "Whether you are exploring faith, returning to church, or looking for a place to call home, there is room for you at The River Church.",
  cta: { label: "Plan Your Visit", href: "#visit" },
  cards: [
    {
      title: "Our Mission",
      body: "Discover what we hope to accomplish as a church family.",
      link: { label: "Learn More", href: "/about" },
      accent: "teal" as const,
    },
    {
      title: "Our Beliefs",
      body: "Learn about our faith, salvation, and the hope we have in Jesus.",
      link: { label: "Learn More", href: "/about#beliefs" },
      accent: "blue" as const,
    },
    {
      title: "Give & Serve",
      body: "Partner with the work of The River through generosity and service.",
      link: { label: "Give Online", href: site.links.give },
      accent: "gold" as const,
    },
  ],
};

export const latestMessage = {
  eyebrow: "Latest Message",
  titleLine1: "Faith That Moves",
  titleLine2: "Forward",
  meta: "Pastor Kevin Bishop · Sunday Message",
  body:
    "Be encouraged by the latest message from The River Church and discover how God is calling us to live with faith, purpose, and freedom.",
  primaryCta: { label: "Watch On YouTube", href: site.links.youtube },
  secondaryCta: { label: "Watch On Facebook", href: site.links.facebookVideos },
};

export type ChurchEvent = {
  /** URL-safe identifier used by the reusable event-detail page. */
  slug: string;
  image: StaticImageData;
  imageAlt: string;
  date: string;
  title: string;
  body: string;
  details?: string;
  bio?: { heading: string; body: string };
  speakers?: string;
  expectations?: { title: string; body: string }[];
  registration?: NavItem;
  archived?: boolean;
  notice?: boolean;
  venue: string;
  address: string;
  schedule?: {
    day: string;
    date: string;
    note?: string;
    items: { time: string; title: string; detail?: string }[];
  }[];
};

export const events: {
  eyebrow: string;
  heading: string;
  cta: NavItem;
  items: ChurchEvent[];
} = {
  eyebrow: "What's Happening",
  heading: "Upcoming Events",
  cta: { label: "See All Events", href: site.links.facebookEvents },
  items: [
    {
      slug: "next-generation-power-force",
      image: powerForce,
      imageAlt:
        "John Jacobs’ Next Generation Power Force at The River Church — October 25, services at 10:00 AM and 6:00 PM",
      date: "Sunday, October 25, 2026 · 10:00 AM & 6:00 PM",
      title: "John Jacobs’ Next Generation Power Force",
      body:
        "Everyone is invited! Join us at The River Church for two services with John Jacobs’ Next Generation Power Force.",
      details: "Doors open at 5:30 PM for the evening service. Come early for seating.",
      bio: {
        heading: "Meet John Jacobs",
        body: "John Jacobs founded The Power Team, now called The Next Generation Power Force. He has led more than 4,000 crusades in 40 countries, and his team has held more than 30,000 public school assemblies across the United States. At the heart of his ministry is a passion to see people come to Christ, the brokenhearted healed, and the discouraged encouraged—with Christ receiving all the credit.",
      },
      venue: site.name,
      address: site.address.full,
    },
    {
      slug: "iron-men-conference-2026",
      archived: true,
      image: ironMenConference,
      imageAlt:
        "Iron Men Men’s Conference — Iron Sharpens Iron, Proverbs 27:17. December 4–6, 2026 at The River Church in Wisconsin Rapids.",
      date: "December 4–6, 2026",
      title: "Iron Men Conference",
      registration: {
        label: "Register Now",
        href: "https://theriverchurchinc.brushfire.com/ironmenmensconference/639446",
      },
      body:
        "The IRON MEN Conference was a weekend calling men to be strengthened in Christ, sharpened through brotherhood, and equipped to courageously impact their families, communities, and the Kingdom.",
      details: "A full weekend of worship, teaching, ministry, food, and brotherhood.",
      speakers:
        "Hosted by Pastor Kevin Bishop, with Pastor Luis Pizarro, Minister Marco Ledesma, and Rev. Daniel Tedtman.",
      bio: {
        heading: "What to Expect",
        body: "Experience powerful worship, prophetic teaching, and practical biblical equipping for marriage, family, leadership, and everyday life. We’re believing for men to be refreshed and empowered by the Holy Spirit, with opportunities to build authentic friendships and encourage one another in faith—because iron sharpens iron.",
      },
      venue: site.name,
      address: site.address.full,
      schedule: [
        {
          day: "Friday",
          date: "December 4",
          items: [
            { time: "5:30–6:15 PM", title: "Check-In", detail: "Food and drinks available" },
            { time: "6:30 PM", title: "Heart Cry Worship Team" },
            { time: "7:00 PM", title: "Keynote Speaker", detail: "Pastor Luis Pizarro" },
            { time: "8:15 PM", title: "Altar Ministry & Dismissal" },
          ],
        },
        {
          day: "Saturday",
          date: "December 5",
          items: [
            { time: "9:30–10:00 AM", title: "Check-In", detail: "Donuts and coffee" },
            { time: "10:15 AM", title: "Heart Cry Worship Team" },
            { time: "10:45 AM", title: "Keynote Speaker", detail: "Minister Marco Ledesma" },
            { time: "11:45 AM", title: "Altar Ministry & Dismissal" },
            { time: "12:00–12:15 PM", title: "Lunch", detail: "Provided by the church" },
            { time: "1:15 PM", title: "Heart Cry Worship Team" },
            {
              time: "1:45 PM",
              title: "Round Table Q&A",
              detail:
                "Hosted by Pastor Kevin Bishop with Pastor Luis Pizarro, Minister Marco Ledesma, and Rev. Daniel Tedtman",
            },
            { time: "2:45 PM", title: "Closing Prayer & Dismissal" },
          ],
        },
        {
          day: "Sunday",
          date: "December 6",
          note: "This service is for everyone.",
          items: [
            { time: "10:00 AM", title: "Sunday Morning Service", detail: "Praise and worship" },
            {
              time: "10:30 AM",
              title: "A quick word",
              detail: "Pastor Luis Pizarro and Minister Marco Ledesma",
            },
            { time: "10:40 AM", title: "Keynote Speaker", detail: "Rev. Daniel Tedtman" },
          ],
        },
      ],
    },
    {
      slug: "christmas-roller-skating-party-2026",
      image: christmasRollerSkating,
      imageAlt:
        "Annual Church Christmas Roller Skating Party at Skate City in Wisconsin Rapids, Wednesday, December 16, 2026, 6:30–9:00 PM. $7 per person includes skates, all-you-can-eat pizza, and soda. All are welcome!",
      date: "Wednesday, December 16, 2026 · 6:30–9:00 PM",
      title: "Annual Christmas Roller Skating Party",
      body:
        "You, your family and friends are invited to our Annual Christmas Roller Skating Party! Whether you love to skate or would rather just watch from the sidelines, come enjoy an unforgettable evening filled with laughter, food, fellowship, and wonderful memories. We’ll also have exciting giveaways and door prizes throughout the night, so bring your family, invite a friend, and join us for some Christmas fun—there is something for everyone!",
      details:
        "$7 per person includes skates, all-you-can-eat pizza, and soda. All are welcome!",
      venue: "Skate City",
      address: "2211 36th Street N, Wisconsin Rapids, WI 54494",
    },
    {
      slug: "christmas-eve-service-2026",
      image: christmasEveService,
      imageAlt:
        "Christmas Eve Service at The River Church, Thursday, December 24 at 6:00 PM. No Wednesday service on December 23.",
      date: "Thursday, December 24, 2026 · 6:00 PM",
      title: "Christmas Eve Service",
      body:
        "You, your family and friends are invited to spend Christmas Eve at The River Church! Come worship with us and take time to reflect on the birth of Jesus and the hope we have in Him. Luke 2:11 reminds us why we celebrate: a Savior is born. Whether you call The River home or this is your first time with us, we’d love to see you. All are welcome!",
      details: "There will be no Wednesday evening service on December 23.",
      venue: site.name,
      address: site.address.full,
    },
    {
      slug: "holiday-schedule-2026",
      notice: true,
      image: holidaySchedule,
      imageAlt:
        "The River Church holiday schedule: no Monday night prayer meeting December 28 and no Wednesday evening service December 30.",
      date: "December 28 & 30, 2026",
      title: "Holiday Schedule",
      body:
        "River Church family, we’re taking a short break from our midweek gatherings over the holidays. There will be no Monday night prayer meeting on December 28 and no Wednesday evening service on December 30. We hope you’ll enjoy some time with your family and friends, take a moment to rest and reconnect, and rejoice in the hope we have in Jesus. We’re grateful for our church family and look forward to worshiping with you again!",
      venue: site.name,
      address: site.address.full,
    },
  ],
};

/** Returns event content for the reusable /events/[slug] route. */
export function getEventBySlug(slug: string) {
  return events.items.find((event) => event.slug === slug);
}

export type TeamMember = {
  name: string;
  role: string;
  image?: StaticImageData;
  initials?: string;
};

export const team = {
  eyebrow: "Meet The People Who Serve",
  heading: "Our Team",
  cta: { label: "Meet Our Leaders", href: "/about#leadership" },
  members: [
    { name: "Pastor Kevin R. Bishop", role: "Founding & Senior Pastor", image: kevinBishop },
    { name: "Sharon Bishop", role: "Praise & Worship Leader", image: sharonBishop },
    { name: "Jacob Anderson", role: "Youth Leader", image: jacobAnderson },
    { name: "Amanda Roberson", role: "Outreach Coordinator", image: amandaRoberson },
    { name: "Erlene Jackson", role: "Church Secretary", image: erleneJackson },
    { name: "Debbie Winkler", role: "Children’s Ministry Coordinator", image: debbieWinkler },
    { name: "Debra Fiegen", role: "Ladies Ministry", image: debraFiegen },
    { name: "Arnold King", role: "Iron Men's Ministry", image: arnoldKing },
  ] as TeamMember[],
};

export const gallery = {
  eyebrow: "Life At The River",
  heading: "Faith, Family, Freedom",
  body:
    "From the waters of baptism to Sunday cookouts on the lawn, this is what life together looks like at The River.",
  // `focus` is the CSS object-position used to crop each photo into the
  // gallery's uniform tiles, keeping the subject centered.
  photos: [
    {
      image: baptism,
      alt: "A man being baptized during an outdoor baptism service at The River Church",
      caption: "New life in Christ",
      focus: "center 52%",
    },
    {
      image: fellowshipCookout,
      alt: "Church family gathering outside for a summer cookout at The River Church",
      caption: "Fellowship on the lawn",
      focus: "center 78%",
    },
    {
      image: ladiesNight,
      alt: "A speaker addressing the congregation during Ladies Night at The River Church",
      caption: "Ladies Night",
      focus: "center 38%",
    },
  ],
};

export const location = {
  eyebrow: "Location & Services",
  heading: "Come Worship With Us",
  body:
    "We would love to welcome you to The River Church. Join us on Sunday or Wednesday and experience a community where faith comes alive.",
  cta: { label: "Get Directions" },
};

export const planYourVisit = {
  eyebrow: "We Would Love To Meet You",
  heading: "Plan Your Visit",
  body:
    "Tell us a little about yourself and we will help you plan your first visit. Have a prayer request or a question? Send it along and someone from our team will be in touch.",
};

export const footer = {
  blurb: "Igniting Fire, Faith and Freedom in Wisconsin Rapids and beyond.",
  columns: [
    {
      title: "Connect",
      links: [
        { label: "Plan Your Visit", href: "/#visit" },
        { label: "Prayer Request", href: "/#visit" },
        { label: "Events", href: "/#events" },
        { label: "Our Team", href: "/#team" },
        { label: "Give Online", href: site.links.give },
      ],
    },
    {
      title: "Explore",
      links: [
        { label: "Our Mission", href: "/about" },
        { label: "Our Beliefs", href: "/about#beliefs" },
        { label: "Core Values", href: "/about#values" },
        { label: "Ministries", href: "/ministries" },
        { label: "Watch Messages", href: site.links.youtube },
      ],
    },
  ],
};

/* ──────────────────────────  About page  ────────────────────────── */

export const aboutHero = {
  eyebrow: "About The River Church",
  heading: "Who We Are",
  body:
    "The River Church is a Spirit-filled family in Wisconsin Rapids, Wisconsin, committed to igniting fire, faith, and freedom in the lives of everyday people. We exist to help you encounter God, grow in faith, and discover the freedom found in Jesus Christ.",
};

export type CoreValue = { title: string; lead: string; body: string };

export const coreValues: { eyebrow: string; heading: string; intro: string; values: CoreValue[] } = {
  eyebrow: "What Drives Us",
  heading: "Our Core Values",
  intro:
    "These values shape who we are as a church family and guide everything we do.",
  values: [
    {
      title: "Jesus",
      lead: "is our message",
      body: "Everything we say and do points to the person and finished work of Jesus Christ.",
    },
    {
      title: "People",
      lead: "are our priority",
      body: "Every person matters to God, so every person matters to us.",
    },
    {
      title: "Faith",
      lead: "is our perspective",
      body: "We choose to see our lives and our world through the lens of faith in God.",
    },
    {
      title: "Passion",
      lead: "is our response",
      body: "We worship and serve wholeheartedly in response to God's goodness.",
    },
    {
      title: "Excellence",
      lead: "is our standard",
      body: "We honor God by giving our best in all things, with humility and care.",
    },
    {
      title: "Generosity",
      lead: "is our privilege",
      body: "We give freely of our time, talents, and resources to advance God's kingdom.",
    },
    {
      title: "Serving",
      lead: "is our calling",
      body: "We follow the example of Jesus by serving one another and our community.",
    },
  ],
};

export type Belief = { title: string; body: string; refs: string };

export const statementOfFaith: {
  eyebrow: string;
  heading: string;
  intro: string;
  beliefs: Belief[];
} = {
  eyebrow: "What We Believe",
  heading: "Statement of Faith",
  intro:
    "We hold to the historic, foundational truths of the Christian faith. The following affirmations summarize what we believe the Bible teaches.",
  beliefs: [
    {
      title: "The Trinity",
      body: "There is only one true and living God who has eternally revealed Himself as Father, Son, and Holy Spirit — one God in three Persons.",
      refs: "Deuteronomy 6:4; Isaiah 43:10–11; Matthew 28:19; Luke 3:22",
    },
    {
      title: "Jesus Christ",
      body: "We believe in the virgin birth of Jesus Christ — that He is both the Son of God and the son of man — and that He came to save humanity from the condemnation of sin by offering His blood as atonement, making salvation available to all who place their faith in Him.",
      refs: "Matthew 1:23; Luke 1:31, 35; John 3:16; 1 Corinthians 15:3; 2 Corinthians 5:21",
    },
    {
      title: "Salvation",
      body: "All people are sinful by nature and in need of redemption. Salvation is the free gift of God, received by grace through faith in Jesus Christ and not by works, so that no one may boast.",
      refs: "Romans 5:12–21; Romans 10:13–15; Ephesians 2:8–9; Titus 2:11",
    },
    {
      title: "Regeneration",
      body: "For the salvation of lost and sinful people, regeneration — the new birth — by the Holy Spirit is absolutely essential.",
      refs: "John 3:3–7; Titus 3:5–7; 2 Corinthians 5:17",
    },
    {
      title: "The Holy Spirit",
      body: "The Holy Spirit is a divine Person who shares the attributes of God and carries out the works of God, including creation, inspiration of Scripture, the giving of life, conviction of sin, and sanctification.",
      refs: "Genesis 1:2; John 16:8, 13; 1 Corinthians 2:11; 2 Peter 1:21",
    },
    {
      title: "Sanctification",
      body: "Through the indwelling and sanctifying power of the Holy Spirit, the believer is enabled to grow in holiness and live a life that honors God.",
      refs: "Romans 8:5; 1 Thessalonians 4:3; 1 John 2:29",
    },
    {
      title: "Baptism in the Holy Spirit",
      body: "The baptism in the Holy Spirit is a gift promised by God and given to believers who ask, empowering them for life and service.",
      refs: "Joel 2:28; Acts 2:4; Luke 11:13",
    },
    {
      title: "The Resurrection",
      body: "We believe in the bodily resurrection of both the saved and the lost — the saved to everlasting life with God, and those without Christ to everlasting separation from Him.",
      refs: "Acts 24:15; John 5:28–29; Revelation 22:11–12",
    },
    {
      title: "The Return of Christ",
      body: "We believe in the personal, imminent return of our Lord and Savior Jesus Christ to gather His people to Himself.",
      refs: "Acts 1:11; 1 Thessalonians 4:13–18",
    },
    {
      title: "Healing Through Christ",
      body: "The redemptive work of Christ on the cross provides healing for the human body in answer to believing prayer.",
      refs: "Isaiah 53:4–5; James 5:14–15; 1 Peter 2:24",
    },
  ],
};

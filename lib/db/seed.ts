import { db } from "./index";
import { programs, projects, campaigns, posts, impactMetrics } from "@/db/schema";
import { count } from "drizzle-orm";

export const defaultPrograms = [
  {
    title: "Community Development & Governance",
    slug: "community-development-governance",
    summary: "Community-led initiatives, local capacity building, women leadership, and inclusive participatory governance.",
    content: "Our community development initiatives empower grassroots leadership, build civic infrastructure, and enable local communities across Bangladesh to determine their own sustainable development pathways.",
    status: "PUBLISHED",
    featured: true,
  },
  {
    title: "Environment & Climate Action",
    slug: "environment-climate-action",
    summary: "Biodiversity conservation, climate change adaptation, coastal reforestation, and community clean-up drives.",
    content: "Protecting vulnerable coastal and riverine ecosystems across Bangladesh through native mangrove restoration, climate-resilient agriculture, and active youth eco-clubs.",
    status: "PUBLISHED",
    featured: true,
  },
  {
    title: "Education & Youth Empowerment",
    slug: "education-youth-empowerment",
    summary: "Access to quality learning, vocational skills training, digital literacy, and youth leadership incubators.",
    content: "Providing underprivileged youth and rural students with computer literacy, STEM learning toolkits, and modern vocational apprenticeships for the future digital economy.",
    status: "PUBLISHED",
    featured: true,
  },
  {
    title: "Sustainable Livelihoods & Micro-Enterprise",
    slug: "sustainable-livelihoods-micro-enterprise",
    summary: "Empowering rural artisans, micro-farming collectives, and small entrepreneurs with tools and market linkages.",
    content: "Unlocking economic self-sufficiency by funding training, seed capital, and direct supply-chain connections for cottage industries and rural agricultural cooperatives.",
    status: "PUBLISHED",
    featured: false,
  },
  {
    title: "Public Health & Clean Water",
    slug: "public-health-clean-water",
    summary: "Community water purification, hygiene awareness, maternal wellness, and preventative healthcare camps.",
    content: "Deploying solar-powered deep-tube wells, arsenic filtration units, and community health outposts in remote char and wetland areas of Bangladesh.",
    status: "PUBLISHED",
    featured: false,
  },
  {
    title: "Humanitarian & Emergency Disaster Relief",
    slug: "humanitarian-emergency-disaster-relief",
    summary: "Rapid, accountable emergency response, flood recovery assistance, and rehabilitation for displaced families.",
    content: "Immediate deployment of dry rations, emergency medical kits, water purification tablets, and post-disaster house reconstruction during catastrophic monsoon floods and cyclones.",
    status: "PUBLISHED",
    featured: false,
  },
];

export const defaultProjects = [
  {
    title: "Coastal Mangrove Green Belt Initiative",
    slug: "coastal-mangrove-green-belt",
    summary: "Reforestation of 150+ hectares of mangrove barriers to protect coastal families from tropical cyclone storm surges.",
    location: "Khulna & Satkhira Coastline",
    status: "ACTIVE",
    content: "Engaging local coastal communities to plant and preserve over 250,000 mangrove saplings along cyclone-prone river banks.",
  },
  {
    title: "Digital Learning Labs for Char Schools",
    slug: "digital-learning-labs-char-schools",
    summary: "Equipping 12 isolated river island schools with solar-powered digital tablets and interactive offline learning systems.",
    location: "Kurigram & Gaibandha",
    status: "ACTIVE",
    content: "Bringing modern multimedia education and digital literacy to over 2,400 students residing in remote riverine islands.",
  },
  {
    title: "Arsenic-Free Deep Well Network",
    slug: "arsenic-free-deep-well-network",
    summary: "Installation of 45 deep aquifer water filtration systems serving 18,000+ rural residents with safe drinking water.",
    location: "Chandpur & Noakhali",
    status: "COMPLETED",
    content: "Providing reliable, tested, and arsenic-free potable water to schools and village centers with community-managed maintenance.",
  },
  {
    title: "Women Weaver Micro-Enterprise Collective",
    slug: "women-weaver-micro-enterprise",
    summary: "Providing loom upgrades, design training, and fair-trade market access to 120 indigenous craftswomen.",
    location: "Sirajganj & Tangail",
    status: "ACTIVE",
    content: "Boosting household incomes by linking traditional handloom artisans with ethical fashion retailers across Dhaka and abroad.",
  },
];

export const defaultCampaigns = [
  {
    title: "Clean Water for River Char Communities",
    slug: "clean-water-river-char-communities",
    summary: "Help us deploy 20 additional solar-powered water filtration plants for flood-affected families in northern river islands.",
    goal: "1500000.00",
    raised: "1125000.00",
    currency: "BDT",
    status: "ACTIVE",
  },
  {
    title: "Emergency Monsoon Flood Relief Fund",
    slug: "emergency-monsoon-flood-relief",
    summary: "Provide critical emergency food rations, dry medical packs, and clean drinking water to stranded rural families.",
    goal: "2500000.00",
    raised: "1850000.00",
    currency: "BDT",
    status: "ACTIVE",
  },
  {
    title: "Coastal Climate Shield: 100K Mangrove Trees",
    slug: "coastal-climate-shield-mangrove",
    summary: "Support coastal communities in planting and protecting resilient green buffers against increasing cyclone intensity.",
    goal: "800000.00",
    raised: "640000.00",
    currency: "BDT",
    status: "ACTIVE",
  },
];

export const defaultPosts = [
  {
    title: "Deploying Solar-Powered Water Systems Across Remote Northern Chars",
    slug: "deploying-solar-water-systems-northern-chars",
    excerpt: "How innovative off-grid filtration technology is bringing safe drinking water to over 15,000 residents in Kurigram.",
    content: "Across the Brahmaputra river basin, isolated island communities face acute clean water scarcity during seasonal flooding. SURID Bangladesh has deployed resilient solar-powered purification stations that function autonomously even during high flood levels.",
    category: "Field Dispatch",
    status: "PUBLISHED",
    featured: true,
  },
  {
    title: "Empowering Rural Women Through Cooperative Handloom Enterprises",
    slug: "empowering-rural-women-handloom-enterprises",
    excerpt: "A look inside the Sirajganj women artisans collective creating sustainable, fair-trade livelihood opportunities.",
    content: "By combining traditional Bengali weaving techniques with modern quality standards and direct digital marketplace links, rural craftswomen have increased their household income by over 180%.",
    category: "Impact Story",
    status: "PUBLISHED",
    featured: false,
  },
  {
    title: "Annual Sustainability & Climate Action Review 2025-2026",
    slug: "annual-sustainability-review-2025-2026",
    excerpt: "Key milestones, verified metrics, and community-driven progress across our environmental and social programs.",
    content: "Our annual review details over 250,000 mangrove trees planted, 45,000+ community members served with clean water, and 12 digital learning labs operating in remote regions.",
    category: "Institutional Report",
    status: "PUBLISHED",
    featured: false,
  },
];

export const defaultImpactMetrics = [
  {
    label: "Lives Directly Supported",
    value: "150,000+",
    unit: "People",
    period: "2020 - 2026",
    source: "Field Monitoring Registry",
    verified: true,
  },
  {
    label: "Active Community Programs",
    value: "25+",
    unit: "Initiatives",
    period: "Ongoing",
    source: "Operational Portfolio",
    verified: true,
  },
  {
    label: "Districts Reached",
    value: "18",
    unit: "Districts",
    period: "Across Bangladesh",
    source: "Geographic Audit",
    verified: true,
  },
  {
    label: "Verified Program Transparency",
    value: "100%",
    unit: "Audited",
    period: "Annual Review",
    source: "Third-Party Audit",
    verified: true,
  },
];

export async function seedDatabaseIfEmpty(): Promise<void> {
  try {
    const existingProg = await db.select({ val: count() }).from(programs);
    if (Number(existingProg[0]?.val ?? 0) === 0) {
      for (const p of defaultPrograms) {
        await db.insert(programs).values(p);
      }
    }

    const existingProj = await db.select({ val: count() }).from(projects);
    if (Number(existingProj[0]?.val ?? 0) === 0) {
      for (const p of defaultProjects) {
        await db.insert(projects).values(p);
      }
    }

    const existingCamp = await db.select({ val: count() }).from(campaigns);
    if (Number(existingCamp[0]?.val ?? 0) === 0) {
      for (const c of defaultCampaigns) {
        await db.insert(campaigns).values(c);
      }
    }

    const existingPosts = await db.select({ val: count() }).from(posts);
    if (Number(existingPosts[0]?.val ?? 0) === 0) {
      for (const post of defaultPosts) {
        await db.insert(posts).values(post);
      }
    }

    const existingMetrics = await db.select({ val: count() }).from(impactMetrics);
    if (Number(existingMetrics[0]?.val ?? 0) === 0) {
      for (const m of defaultImpactMetrics) {
        await db.insert(impactMetrics).values(m);
      }
    }
  } catch {
    // Database table may be creating or running without migrations in local sandbox
  }
}

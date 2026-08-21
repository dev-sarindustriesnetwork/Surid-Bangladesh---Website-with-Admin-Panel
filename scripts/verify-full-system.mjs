async function verifyAll() {
  const baseUrl = "http://localhost:3000";
  console.log("=== SURID BANGLADESH SYSTEM VERIFICATION ===");

  // 1. Check Public Routes & Strategic Portals
  const publicRoutes = [
    "/",
    "/about",
    "/programs",
    "/programs/community-development-governance",
    "/projects",
    "/projects/coastal-mangrove-green-belt",
    "/campaigns",
    "/campaigns/clean-water-river-char-communities",
    "/impact",
    "/volunteer",
    "/transparency",
    "/news",
    "/news/deploying-solar-water-systems-northern-chars",
    "/donate",
    "/contact",
    "/donation-status",
  ];

  console.log("\n[1] Verifying Public Routes...");
  for (const route of publicRoutes) {
    try {
      const res = await fetch(`${baseUrl}${route}`);
      console.log(`  - ${route.padEnd(20)} -> Status ${res.status}`);
    } catch (err) {
      console.error(`  - ${route.padEnd(20)} -> FAILED: ${err.message}`);
    }
  }

  // 2. Test Admin Login Page
  console.log("\n[2] Verifying Admin Login Page...");
  try {
    const res = await fetch(`${baseUrl}/admin/login`);
    console.log(`  - /admin/login        -> Status ${res.status}`);
  } catch (err) {
    console.error(`  - /admin/login        -> FAILED: ${err.message}`);
  }

  console.log("\n=== AUDIT VERIFICATION COMPLETE ===");
}

verifyAll();

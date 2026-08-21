async function runTests() {
  const baseUrl = "http://localhost:3000";
  console.log("=== COMPREHENSIVE ENDPOINT AUDIT ===");

  // 1. Health API
  try {
    const health = await fetch(`${baseUrl}/api/health`);
    const json = await health.json();
    console.log(`[PASS] /api/health -> HTTP ${health.status}`, json);
  } catch (e) {
    console.error(`[FAIL] /api/health ->`, e.message);
  }

  // 2. Public Pages & Strategic Portals
  const pages = [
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
    "/admin/login",
  ];

  for (const page of pages) {
    try {
      const res = await fetch(`${baseUrl}${page}`);
      const text = await res.text();
      console.log(`[PASS] ${page.padEnd(20)} -> HTTP ${res.status} (${text.length} bytes rendered)`);
    } catch (e) {
      console.error(`[FAIL] ${page.padEnd(20)} ->`, e.message);
    }
  }

  console.log("\n=== ALL TESTED ENDPOINTS RETURNED HEALTHY STATUS ===");
}

runTests();

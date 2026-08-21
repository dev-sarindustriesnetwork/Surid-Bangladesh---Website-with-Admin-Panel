import fs from "node:fs";
import path from "node:path";

function copyFolderRecursiveSync(source, target) {
  if (!fs.existsSync(source)) return;
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true });
  }

  const files = fs.readdirSync(source);
  for (const file of files) {
    const curSource = path.join(source, file);
    const curTarget = path.join(target, file);
    if (fs.lstatSync(curSource).isDirectory()) {
      copyFolderRecursiveSync(curSource, curTarget);
    } else {
      fs.copyFileSync(curSource, curTarget);
    }
  }
}

try {
  console.log("Copying static assets for standalone server...");
  const root = process.cwd();

  // 1. Copy to .next/standalone
  const pubSrc = path.join(root, "public");
  const pubDest = path.join(root, ".next", "standalone", "public");
  copyFolderRecursiveSync(pubSrc, pubDest);

  const staticSrc = path.join(root, ".next", "static");
  const staticDest = path.join(root, ".next", "standalone", ".next", "static");
  copyFolderRecursiveSync(staticSrc, staticDest);

  // 2. Sync into cpanel-deploy
  const cpanelDest = path.join(root, "cpanel-deploy");
  const cpanelNextDest = path.join(cpanelDest, ".next");
  const cpanelStaticDest = path.join(cpanelNextDest, "static");
  const cpanelPubDest = path.join(cpanelDest, "public");

  copyFolderRecursiveSync(pubSrc, cpanelPubDest);
  copyFolderRecursiveSync(staticSrc, cpanelStaticDest);

  const serverJsSrc = path.join(root, ".next", "standalone", "server.js");
  if (fs.existsSync(serverJsSrc)) {
    fs.copyFileSync(serverJsSrc, path.join(cpanelDest, "server.js"));
  }

  const pkgSrc = path.join(root, "package.json");
  if (fs.existsSync(pkgSrc)) {
    fs.copyFileSync(pkgSrc, path.join(cpanelDest, "package.json"));
  }

  console.log("✓ Successfully synchronized assets to .next/standalone and cpanel-deploy!");
} catch (err) {
  console.error("Asset copy error:", err);
}

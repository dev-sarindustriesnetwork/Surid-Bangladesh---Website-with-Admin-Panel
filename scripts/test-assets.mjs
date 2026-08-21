async function test() {
  const r = await fetch("http://localhost:3000/");
  const html = await r.text();
  const cssMatch = html.match(/href="(\/_next\/static\/css\/[^"]+)"/);
  console.log("CSS link in HTML:", cssMatch ? cssMatch[1] : "not found");
  if (cssMatch) {
    const cssRes = await fetch("http://localhost:3000" + cssMatch[1]);
    const cssContent = await cssRes.text();
    console.log("CSS response status:", cssRes.status, "size bytes:", cssContent.length);
  }
  const imgRes = await fetch("http://localhost:3000/brand/logo-symbol.webp");
  const imgBuf = await imgRes.arrayBuffer();
  console.log("Image response status:", imgRes.status, "size bytes:", imgBuf.byteLength);
}
test();

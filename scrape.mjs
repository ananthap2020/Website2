// Quick scraper to extract text content from Cyberjeet service pages
const urls = [
  { name: "SOC_NOC", url: "https://www.cyberjeet.com/Cyber_SOC_Security.php" },
  { name: "VAPT", url: "https://www.cyberjeet.com/VAPT_Service.php" },
  { name: "Software", url: "https://www.cyberjeet.com/Software_Development.php" },
  { name: "Cloud", url: "https://www.cyberjeet.com/Data_Center_Cloud.php" },
  { name: "ISO", url: "https://www.cyberjeet.com/ISO_Certifications_IT_Audits" },
  { name: "ManagedIT", url: "https://www.cyberjeet.com/Managed_IT_Remote_Support" },
  { name: "Consulting", url: "https://www.cyberjeet.com/Resource_Consulting" },
  { name: "CRM_ERP", url: "https://www.cyberjeet.com/CRM_ERP.php" },
  { name: "Resource", url: "https://www.cyberjeet.com/Resource_Consulting.php" },
];

async function scrape(name, url) {
  try {
    const res = await fetch(url);
    const html = await res.text();

    // Extract text from slide containers (main body content)
    // Remove script/style tags first
    let clean = html
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<nav[\s\S]*?<\/nav>/gi, "")
      .replace(/<footer[\s\S]*?<\/footer>/gi, "");

    // Extract text from h1-h6, p, li tags
    const headings = [...clean.matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi)]
      .map((m) => {
        const tag = m[0].match(/<h([1-6])/)[1];
        const text = m[1].replace(/<[^>]+>/g, "").trim();
        return text ? `H${tag}: ${text}` : null;
      })
      .filter(Boolean);

    const paragraphs = [...clean.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((m) => {
        const text = m[1].replace(/<[^>]+>/g, "").trim();
        return text ? `P: ${text}` : null;
      })
      .filter(Boolean);

    const listItems = [...clean.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
      .map((m) => {
        const text = m[1].replace(/<[^>]+>/g, "").trim();
        return text ? `LI: ${text}` : null;
      })
      .filter(Boolean);

    console.log(`\n${"=".repeat(80)}`);
    console.log(`SERVICE: ${name}`);
    console.log(`URL: ${url}`);
    console.log(`${"=".repeat(80)}`);

    headings.forEach((h) => console.log(h));
    console.log("---PARAGRAPHS---");
    paragraphs.forEach((p) => console.log(p));
    console.log("---LIST ITEMS---");
    listItems.forEach((l) => console.log(l));
  } catch (e) {
    console.log(`ERROR for ${name}: ${e.message}`);
  }
}

for (const { name, url } of urls) {
  await scrape(name, url);
}

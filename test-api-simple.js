/**
 * Jednostavan test DeepSeek API-ja bez dotenv
 * Next.js automatski učitava .env.local, ali za test koristimo direktno čitanje
 */

const fs = require('fs');
const path = require('path');

// Čitaj .env.local direktno
const envPath = path.join(__dirname, '.env.local');
let apiKey = null;

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/DEEPSEEK_API_KEY=(.+)/);
  if (match) {
    apiKey = match[1].trim();
  }
}

console.log("==========================================");
console.log("DeepSeek API Test");
console.log("==========================================\n");

if (!apiKey) {
  console.log("❌ API key nije pronađen u .env.local");
  process.exit(1);
}

console.log("✅ API key pronađen");
console.log(`   Key: ${apiKey.substring(0, 10)}...${apiKey.substring(apiKey.length - 4)}`);
console.log(`   Dužina: ${apiKey.length} karaktera\n`);

if (!apiKey.startsWith('sk-')) {
  console.log("⚠️  Upozorenje: Key ne počinje sa 'sk-'");
}

console.log("🔄 Testiranje API poziva...\n");

fetch("https://api.deepseek.com/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
  },
  body: JSON.stringify({
    model: "deepseek-chat",
    messages: [
      { role: "user", content: "Say 'Hello' if you can read this." }
    ],
    max_tokens: 10,
  }),
})
  .then(async (response) => {
    console.log(`Status: ${response.status} ${response.statusText}\n`);

    if (!response.ok) {
      const errorText = await response.text();
      console.log("❌ API Error Response:");
      console.log(errorText);
      
      if (response.status === 401) {
        console.log("\n🔴 Problem: Unauthorized (401)");
        console.log("   - API key nije validan");
        console.log("   - Proverite da li ste kopirali ceo key");
        console.log("   - Kreirajte novi key na https://platform.deepseek.com/");
      } else if (response.status === 429) {
        console.log("\n🔴 Problem: Rate limit (429)");
        console.log("   - Prekoračili ste limit zahteva");
      } else {
        console.log(`\n🔴 Problem: ${response.status}`);
      }
      process.exit(1);
    }

    return response.json();
  })
  .then((data) => {
    console.log("✅ API poziv uspešan!\n");
    console.log("Response structure:");
    console.log(JSON.stringify(data, null, 2));

    const content = data.choices?.[0]?.message?.content;
    if (content) {
      console.log(`\n📝 AI Odgovor: "${content}"`);
      console.log("\n✅ Sve radi! API key je validan.");
    } else {
      console.log("\n⚠️  Odgovor primljen, ali nema content-a");
      console.log("Response structure:", JSON.stringify(data, null, 2));
    }
  })
  .catch((error) => {
    console.log("\n❌ Greška pri pozivu API-ja:");
    console.log(error.message);
    if (error.message.includes('fetch')) {
      console.log("\n🔴 Problem: Network error");
      console.log("   - Proverite internet konekciju");
    }
    process.exit(1);
  });

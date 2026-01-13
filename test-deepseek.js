/**
 * Test script za proveru DeepSeek API key-a
 * Pokrenite: node test-deepseek.js
 */

require('dotenv').config({ path: '.env.local' });

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";

async function testDeepSeek() {
  console.log("==========================================");
  console.log("DeepSeek API Key Test");
  console.log("==========================================\n");

  // 1. Provera da li key postoji
  if (!DEEPSEEK_API_KEY) {
    console.log("❌ DEEPSEEK_API_KEY nije pronađen u .env.local");
    console.log("\nRešenje:");
    console.log("1. Otvorite .env.local");
    console.log("2. Dodajte: DEEPSEEK_API_KEY=sk-your-key-here");
    console.log("3. Restartujte dev server");
    return;
  }

  console.log("✅ API key pronađen");
  console.log(`   Key: ${DEEPSEEK_API_KEY.substring(0, 10)}...${DEEPSEEK_API_KEY.substring(DEEPSEEK_API_KEY.length - 4)}`);
  console.log(`   Dužina: ${DEEPSEEK_API_KEY.length} karaktera\n`);

  // 2. Provera formata
  if (!DEEPSEEK_API_KEY.startsWith('sk-')) {
    console.log("⚠️  Upozorenje: Key ne počinje sa 'sk-'");
  }

  // 3. Test API poziva
  console.log("🔄 Testiranje API poziva...\n");

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "user", content: "Say 'Hello' if you can read this." }
        ],
        max_tokens: 10,
      }),
    });

    console.log(`Status: ${response.status} ${response.statusText}`);

    if (!response.ok) {
      const errorText = await response.text();
      console.log("\n❌ API Error Response:");
      console.log(errorText);
      
      if (response.status === 401) {
        console.log("\n🔴 Problem: Unauthorized (401)");
        console.log("   - API key nije validan");
        console.log("   - Proverite da li ste kopirali ceo key");
        console.log("   - Kreirajte novi key na https://platform.deepseek.com/");
      } else if (response.status === 429) {
        console.log("\n🔴 Problem: Rate limit (429)");
        console.log("   - Prekoračili ste limit zahteva");
        console.log("   - Sačekajte nekoliko minuta");
      } else {
        console.log(`\n🔴 Problem: ${response.status}`);
        console.log("   - Proverite DeepSeek status: https://status.deepseek.com/");
      }
      return;
    }

    const data = await response.json();
    console.log("\n✅ API poziv uspešan!");
    console.log("\nResponse:");
    console.log(JSON.stringify(data, null, 2));

    const content = data.choices?.[0]?.message?.content;
    if (content) {
      console.log(`\n📝 AI Odgovor: "${content}"`);
      console.log("\n✅ Sve radi! API key je validan i funkcionalan.");
    } else {
      console.log("\n⚠️  Odgovor primljen, ali nema content-a");
    }

  } catch (error) {
    console.log("\n❌ Greška pri pozivu API-ja:");
    console.log(error.message);
    
    if (error.message.includes('fetch')) {
      console.log("\n🔴 Problem: Network error");
      console.log("   - Proverite internet konekciju");
      console.log("   - Proverite da li je DeepSeek API dostupan");
    }
  }
}

testDeepSeek();

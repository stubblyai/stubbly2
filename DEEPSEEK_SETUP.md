# DeepSeek API Setup Guide

## Zašto je potreban DeepSeek API key?

Stubbly.ai koristi DeepSeek AI za generisanje svih AI odgovora (study planovi, sesije, AI Tutor chat). Bez validnog API key-a, AI Tutor neće moći da odgovori.

## Kako da dobijete DeepSeek API key

### Korak 1: Kreirajte DeepSeek account

1. Idite na: **https://platform.deepseek.com/**
2. Kliknite na **"Sign Up"** ili **"Register"**
3. Popunite formu (email, password)
4. Potvrdite email adresu (proverite inbox)

### Korak 2: Dobijte API key

1. Nakon prijave, idite na **API Keys** sekciju (obično u Settings ili Dashboard)
2. Kliknite **"Create API Key"** ili **"New Key"**
3. Dajte ime key-u (npr. "Stubbly Production")
4. **KOPIRAJTE KEY ODMAH** - nećete moći da ga vidite ponovo!

API key izgleda ovako: `sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

### Korak 3: Dodajte key u projekat

1. Otvorite `.env.local` fajl u root direktorijumu projekta
2. Pronađite liniju:
   ```
   DEEPSEEK_API_KEY=sk-your-real-key-here
   ```
3. Zamenite `sk-your-real-key-here` sa vašim pravim API key-om:
   ```
   DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
4. **SAČUVAJTE FAJL**

### Korak 4: Restartujte dev server

**VAŽNO:** Nakon dodavanja API key-a, morate restartovati Next.js dev server:

1. Zaustavite trenutni server (Ctrl+C u terminalu)
2. Pokrenite ponovo:
   ```bash
   npm run dev
   ```

### Korak 5: Proverite da li radi

1. Otvorite AI Tutor stranicu
2. Pošaljite test poruku (npr. "Hello")
3. Trebalo bi da dobijete AI odgovor umesto error poruke

## Troubleshooting

### Problem: "I'm sorry, I encountered an error"

**Uzrok:** API key nije postavljen ili nije validan

**Rešenje:**
1. Proverite da li je key u `.env.local` fajlu
2. Proverite da li nema razmaka oko `=` znaka
3. Proverite da li key počinje sa `sk-`
4. **Restartujte dev server** nakon izmene
5. Proverite server logove - trebalo bi da vidite: `DeepSeek API key loaded: true`

### Problem: "Unauthorized" ili "Invalid API key"

**Uzrok:** API key nije validan ili je istekao

**Rešenje:**
1. Proverite da li ste kopirali ceo key (bez razmaka)
2. Kreirajte novi API key na DeepSeek platformi
3. Zamenite stari key u `.env.local`
4. Restartujte dev server

### Problem: "API key loaded: false" u logovima

**Uzrok:** `.env.local` fajl nije pravilno učitan

**Rešenje:**
1. Proverite da li je fajl na pravom mestu (root projekta)
2. Proverite da li se fajl zove tačno `.env.local` (sa tačkom na početku)
3. Proverite da li nema grešaka u sintaksi (npr. nedostaje `=` znak)
4. Restartujte dev server

## DeepSeek Pricing

DeepSeek nudi **besplatan tier** sa ograničenjima:
- Ograničen broj zahteva po mesecu
- Ograničen broj tokena

Za produkciju, razmotrite upgrade na paid plan.

## Security Notes

⚠️ **NIKADA:**
- Ne commit-ujte `.env.local` u git (već je u `.gitignore`)
- Ne delite API key sa drugima
- Ne postavljajte key u frontend kod

✅ **UVEK:**
- Koristite environment variables za API keys
- Koristite različite keys za development i production
- Rotirajte keys redovno

## Dodatna pomoć

Ako i dalje imate probleme:
1. Proverite server logove (terminal gde je `npm run dev`)
2. Tražite logove koji počinju sa `[chatWithTutor]`, `[callDeepSeek]`
3. Proverite DeepSeek dashboard za usage i errors

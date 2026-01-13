# Debug AI Tutor Error - Korak po Korak

## ✅ API Key je Validan!

Test je pokazao da vaš API key radi. Problem je negde drugde.

## 🔍 Korak 1: Proverite da li je dev server restartovan

**KRITIČNO:** Nakon svake izmene u `.env.local`, morate restartovati server!

```bash
# 1. Zaustavite server (Ctrl+C u terminalu gde je npm run dev)
# 2. Pokrenite ponovo:
npm run dev
```

## 🔍 Korak 2: Proverite Server Logove

Kada pošaljete poruku u AI Tutor, **otvorite terminal gde je `npm run dev`** i tražite logove koji počinju sa:

- `[chatWithTutor]` - Server action logovi
- `[callDeepSeek]` - API poziv logovi
- `[generateTutorResponse]` - AI generacija logovi

### Šta tražiti:

**✅ DOBRO - Trebalo bi da vidite:**
```
[chatWithTutor] Function started
[chatWithTutor] User authenticated: ...
[callDeepSeek] API key present: true
[callDeepSeek] Response status: 200
[callDeepSeek] Extracted content: ...
```

**❌ PROBLEM - Ako vidite:**
- `API key loaded: false` → Server nije učitao key (restartujte!)
- `401 Unauthorized` → Key nije validan (ali test je prošao, čudno)
- `No content in DeepSeek response` → Problem sa parsiranjem
- `Error: ...` → Kopirajte celu grešku

## 🔍 Korak 3: Proverite Browser Console

1. Otvorite AI Tutor stranicu
2. Otvorite Developer Tools (F12 ili Cmd+Option+I)
3. Idite na **Console** tab
4. Pošaljite poruku u AI Tutor
5. Tražite logove koji počinju sa `[AITutorContent]`

### Šta tražiti:

**✅ DOBRO:**
```
[AITutorContent] Result: {success: true, data: {...}}
[AITutorContent] Extracted content: ...
```

**❌ PROBLEM:**
```
[AITutorContent] Error result: {success: false, error: "..."}
[AITutorContent] Exception caught: ...
```

## 🔍 Korak 4: Test API Key Direktno

Već smo testirali i API key radi. Ali ako želite ponovo:

```bash
node test-api-simple.js
```

Trebalo bi da vidite: `✅ Sve radi! API key je validan.`

## 🔍 Korak 5: Proverite Environment Variables

Proverite da li Next.js vidi API key:

```bash
# U terminalu gde je npm run dev, dodajte privremeno:
console.log("DEEPSEEK_API_KEY:", process.env.DEEPSEEK_API_KEY ? "SET" : "NOT SET");
```

Ili proverite u `lib/ai/client.ts` - trebalo bi da vidite log:
```
DeepSeek API key loaded: true
```

## 🐛 Najčešći Problemi

### Problem 1: Server nije restartovan
**Simptom:** API key je validan, ali i dalje error
**Rešenje:** Restartujte `npm run dev`

### Problem 2: Greška u parsiranju odgovora
**Simptom:** Server logovi pokazuju `200 OK`, ali `No content found`
**Rešenje:** Proverite server logove - trebalo bi da vidite strukturu odgovora

### Problem 3: Network error
**Simptom:** `fetch failed` ili `Network error`
**Rešenje:** Proverite internet konekciju

### Problem 4: Authentication error
**Simptom:** `Unauthorized` u server logovima
**Rešenje:** Proverite da li ste prijavljeni u aplikaciju

## 📋 Checklist

- [ ] Dev server je restartovan nakon dodavanja API key-a
- [ ] API key je u `.env.local` fajlu
- [ ] API key počinje sa `sk-`
- [ ] Test script (`node test-api-simple.js`) prolazi
- [ ] Server logovi pokazuju `[chatWithTutor] Function started`
- [ ] Server logovi pokazuju `API key present: true`
- [ ] Browser console ne pokazuje greške

## 🆘 Ako ništa ne pomaže

1. **Kopirajte SVE server logove** kada pošaljete poruku
2. **Kopirajte SVE browser console logove**
3. **Proverite da li vidite grešku u UI** - sada bi trebalo da prikaže detaljniju grešku

## 📝 Nova Error Handling

Sada frontend prikazuje detaljnije greške. Umesto generičke poruke, trebalo bi da vidite:
- Tačnu grešku sa servera
- Stack trace u browser console
- Detaljne logove u server terminalu

# Brzo rešenje za AI Tutor error

## Problem
Vidite poruku: "I'm sorry, I encountered an error. Please try again."

## Rešenje (korak po korak)

### 1. Proverite da li je dev server restartovan

**VAŽNO:** Nakon svake izmene u `.env.local`, morate restartovati server!

```bash
# Zaustavite server (Ctrl+C u terminalu gde je npm run dev)
# Zatim pokrenite ponovo:
npm run dev
```

### 2. Proverite server logove

Kada pošaljete poruku u AI Tutor, u terminalu gde je `npm run dev` trebalo bi da vidite:

```
[chatWithTutor] Function started
[chatWithTutor] User authenticated: ...
[callDeepSeek] API key present: true
[callDeepSeek] Response status: 200
```

Ako vidite:
- `API key loaded: false` → Key nije učitan
- `401 Unauthorized` → Key nije validan
- `429 Too Many Requests` → Prekoračen limit

### 3. Testirajte API key direktno

```bash
node test-deepseek.js
```

Ovaj script će proveriti da li vaš API key radi.

### 4. Ako key nije validan

1. Idite na: https://platform.deepseek.com/
2. Prijavite se
3. Idite na API Keys sekciju
4. Kreirajte novi key
5. Zamenite u `.env.local`:
   ```
   DEEPSEEK_API_KEY=sk-novi-key-ovde
   ```
6. **Restartujte dev server**

### 5. Proverite DeepSeek account status

- Da li imate aktiviran account?
- Da li imate kredite/quota?
- Da li je key aktiviran?

## Najčešći uzroci

1. **Server nije restartovan** nakon dodavanja key-a (90% slučajeva)
2. **Key nije validan** - proverite na DeepSeek dashboard
3. **Prekoračen limit** - sačekajte ili upgrade account
4. **Network problem** - proverite internet konekciju

## Ako ništa ne pomaže

1. Proverite server logove (terminal gde je `npm run dev`)
2. Tražite linije koje počinju sa `[chatWithTutor]` ili `[callDeepSeek]`
3. Kopirajte error poruke i proverite šta kažu

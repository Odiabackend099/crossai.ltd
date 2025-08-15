
# Cross AI — Website + Voice

Next.js site (Pages Router) with:
- `/api/reply` → OpenAI chat (server-side; uses `OPENAI_API_KEY`)
- `/api/tts` → HTTPS proxy to your Render TTS `/speak` endpoint (`TTS_BASE_URL`)
- `public/pronto-voice-widget.js` → mic bubble UI + STT + TTS playback
- `public/agent.config.json` → voice + endpoints
- `public/voice.html` → raw test page
- Script injected once in `pages/_document.tsx`

## Deploy (Vercel)

1. Push to GitHub
2. Import in Vercel (Next.js)
3. Add envs in Vercel:
   - `OPENAI_API_KEY=sk-...`
   - `TTS_BASE_URL=https://<your-render-tts>.onrender.com/speak`
4. Deploy. Open your domain → click the green mic bubble.



import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Cross AI — Nigerian Voice Assistant</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Cross AI — speak with your agent in natural Nigerian voices." />
      </Head>

      <main className="container">
        <section className="hero card">
          <div>
            <h1>Cross AI</h1>
            <p className="lead">
              Click the green mic bubble and talk to your agent. Replies come back in a local Nigerian voice
              via ODIA TTS. Built for the web — zero installs.
            </p>
            <div className="cta">
              <a href="/voice.html" className="btn">Raw voice test</a>
              <a href="https://github.com" className="btn primary">View source</a>
            </div>
            <ul className="kpis">
              <li className="kpi"><strong>🇳🇬 Nigerian voices</strong><div className="small">en-NG, yo-NG, ig-NG, ha-NG</div></li>
              <li className="kpi"><strong>HTTPS safe</strong><div className="small">Vercel API proxy → Render TTS</div></li>
              <li className="kpi"><strong>Zero secrets in browser</strong><div className="small">Keys only on server</div></li>
            </ul>
          </div>
          <div className="card">
            <h2>How it works</h2>
            <ol>
              <li>Speak → browser STT (Web Speech API)</li>
              <li>Text → <code>/api/reply</code> → OpenAI</li>
              <li>Reply → <code>/api/tts</code> → Render TTS → audio</li>
            </ol>
            <p className="small">
              Tip: If mic is blocked, click the bubble and type your message — hit <em>Speak</em>.
            </p>
          </div>
        </section>

        <p className="footer">© {new Date().getFullYear()} Cross AI. All rights reserved.</p>
      </main>
    </>
  );
}

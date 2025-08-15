
(() => {
  const SEL = "#pvw-btn";
  const STATE = {
    listening: false,
    cfg: null,
    recog: null
  };

  const css = `
    #pvw-btn{position:fixed;right:18px;bottom:18px;z-index:99999;border:none;border-radius:50%;
      width:56px;height:56px;background:#16a34a;color:white;display:flex;align-items:center;justify-content:center;
      box-shadow:0 8px 30px rgba(22,163,74,.35);cursor:pointer;font-size:22px}
    #pvw-panel{position:fixed;right:18px;bottom:86px;z-index:99998;width:320px;background:#0e1427;color:#e5e7eb;
      border:1px solid rgba(255,255,255,.06);border-radius:14px;padding:14px;display:none}
    #pvw-panel input, #pvw-panel textarea{width:100%;border-radius:10px;border:1px solid rgba(255,255,255,.12);
      padding:10px;background:#0b1020;color:#e5e7eb}
    #pvw-panel .row{display:flex;gap:8px;margin-top:8px}
    #pvw-panel button{flex:1;border-radius:10px;border:1px solid rgba(255,255,255,.12);padding:10px;cursor:pointer}
    #pvw-panel .primary{background:#16a34a;border-color:#16a34a;color:white}
    #pvw-mini{font-size:12px;opacity:.75;margin-top:8px}
  `;
  const style = document.createElement('style'); style.textContent = css;
  document.head.appendChild(style);

  const btn = document.createElement('button');
  btn.id = 'pvw-btn'; btn.title = 'Talk to Cross AI'; btn.innerHTML = '🎤';
  document.body.appendChild(btn);

  const panel = document.createElement('div');
  panel.id = 'pvw-panel';
  panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <strong>Cross AI</strong><button id="pvw-close" style="background:transparent;border:none;color:#9aa7bd;cursor:pointer">✕</button>
    </div>
    <textarea id="pvw-text" rows="3" placeholder="Say something or type here..."></textarea>
    <div class="row">
      <button id="pvw-talk" class="primary">🎙️ Talk</button>
      <button id="pvw-speak">🔊 Speak</button>
    </div>
    <div id="pvw-mini">Ready.</div>
  `;
  document.body.appendChild(panel);

  // Load config
  async function loadCfg(){
    try{
      const res = await fetch('/agent.config.json'); STATE.cfg = await res.json();
      if(!STATE.cfg?.tts?.voice) STATE.cfg.tts = { voice: 'en-NG-EzinneNeural', baseUrl:'/api/tts', mode:'file' };
    }catch(e){ console.warn('pvw: config load failed', e); STATE.cfg = { agent:{baseUrl:'/api/reply'}, tts:{baseUrl:'/api/tts',voice:'en-NG-EzinneNeural',mode:'file'} }; }
  }

  function setMini(text){ const el = document.getElementById('pvw-mini'); if(el) el.textContent = text; }
  function show(){ panel.style.display='block'; }
  function hide(){ panel.style.display='none'; }

  // STT
  function getRecog(){
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(!R) return null;
    const r = new R(); r.lang = 'en-NG'; r.interimResults = false; r.maxAlternatives = 1;
    return r;
  }

  function startListening(){
    if(STATE.listening) return;
    const r = getRecog();
    if(!r){ setMini('Mic not available in this browser (try Chrome).'); return; }
    STATE.recog = r; STATE.listening = true;
    setMini('Listening...');
    r.onresult = ev => {
      const text = ev.results[0][0].transcript;
      document.getElementById('pvw-text').value = text;
      STATE.listening = false; setMini('Heard: "'+text+'". Thinking...');
      callAgent(text);
    };
    r.onend = () => { STATE.listening = false; setMini('Stopped.'); }
    r.onerror = () => { STATE.listening = false; setMini('STT error.'); }
    r.start();
  }

  async function callAgent(text){
    try{
      const r = await fetch(STATE.cfg.agent?.baseUrl || '/api/reply', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ text })
      });
      const j = await r.json();
      if(!j.ok){ setMini('Agent error.'); return; }
      const reply = j.text || 'I dey here. How far?';
      setMini('Agent: '+reply);
      playTTS(reply);
    }catch(e){ setMini('Agent failed.'); }
  }

  async function playTTS(text){
    try{
      const base = STATE.cfg.tts?.baseUrl || '/api/tts';
      const voice = encodeURIComponent(STATE.cfg.tts?.voice || 'en-NG-EzinneNeural');
      const url = `${base}?mode=file&voice=${voice}&text=${encodeURIComponent(text)}`;
      const r = await fetch(url);
      if(!r.ok){ setMini('TTS error.'); return; }
      const blob = await r.blob();
      const src = URL.createObjectURL(blob);
      const a = new Audio(src);
      a.play().catch(()=>{});
      a.onended = () => URL.revokeObjectURL(src);
    }catch(e){ setMini('TTS failed.'); }
  }

  // Wire events
  btn.addEventListener('click', () => { if(panel.style.display==='block') hide(); else show(); });
  document.addEventListener('click', (e)=>{ if(e.target && (e.target.id==='pvw-close')) hide(); });
  document.addEventListener('click', (e)=>{
    if(e.target && (e.target.id==='pvw-talk')) startListening();
    if(e.target && (e.target.id==='pvw-speak')){
      const t = document.getElementById('pvw-text').value.trim();
      if(t) callAgent(t);
    }
  });

  loadCfg();
})();

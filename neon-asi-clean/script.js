
// Neon-Asi: glitch transitions, audio, CTRL+H hacker, rain, billboards, NPC voice
document.addEventListener("DOMContentLoaded", () => {
  // Glitch nav
  const overlay = document.getElementById('glitch');
  document.querySelectorAll('a[data-glitch]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if(!href || href.startsWith('#')) return;
      e.preventDefault();
      overlay.classList.add('active');
      setTimeout(()=>{ window.location.href = href; }, 300);
    });
  });

  // Sounds
  const ambient = document.getElementById('ambience');
  const glitch = document.getElementById('glitchSound');
  const audioBtn = document.getElementById('audioBtn');
  if(audioBtn){
    audioBtn.addEventListener('click', async ()=>{
      try{
        if(ambient.paused){ await ambient.play(); audioBtn.innerText='Sound: ON'; glitch.volume=0.18; glitch.play(); }
        else { ambient.pause(); glitch.pause(); glitch.currentTime=0; audioBtn.innerText='Sound: OFF'; }
      }catch(e){ console.warn('Audio policy blocked. Click page then try again.'); }
    });
  }

  // CTRL+H -> hackerspace
  document.addEventListener('keydown', e => {
    if(e.ctrlKey && e.key.toLowerCase()==='h'){
      overlay.classList.add('active');
      setTimeout(()=>{ window.location.href='hackerspace.html'; }, 300);
    }
  });

  // Rain
  const c = document.getElementById('rainFX');
  if(c){
    const ctx = c.getContext('2d'); let W,H;
    function resize(){ W=c.width=innerWidth; H=c.height=innerHeight; }
    resize(); addEventListener('resize', resize);
    let drops = Array.from({length:200},()=>({x:Math.random()*W,y:Math.random()*H,l:10+Math.random()*22,v:4+Math.random()*5}));
    (function loop(){
      ctx.clearRect(0,0,W,H);
      ctx.strokeStyle = 'rgba(0,255,255,.42)'; ctx.lineWidth=1.2;
      drops.forEach(d=>{ ctx.beginPath(); ctx.moveTo(d.x,d.y); ctx.lineTo(d.x,d.y+d.l); ctx.stroke(); d.y+=d.v; if(d.y>H) d.y=-20; });
      requestAnimationFrame(loop);
    })();
  }

  // Billboards (home only)
  const adImg = document.getElementById('adImg');
  const adText = document.getElementById('adText');
  if(adImg && adText){
    const ads=[
      {img:'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=60',text:'CyberNet Fiber — 8Gbps brain uplink.'},
      {img:'https://images.unsplash.com/photo-1512601342187-c4fa0ec40171?auto=format&fit=crop&w=1000&q=60',text:'Neon Samosa Labs — Spicy, Synthetic, Sublime.'},
      {img:'https://images.unsplash.com/photo-1533575770073-9e0f1e89f4d6?auto=format&fit=crop&w=1000&q=60',text:'Rent a Rickshaw Drone — Cheaper than emotions.'},
      {img:'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1000&q=60',text:'Kolkata Chrome Bazaar — Buy one retina, get one free.'}
    ];
    let i=0; setInterval(()=>{ i=(i+1)%ads.length; adImg.src=ads[i].img; adText.textContent=ads[i].text; }, 6000);
  }

  // NPC popup + VOICE
  const npcBtn = document.getElementById('npcButton');
  const npcPop = document.getElementById('npcPopup');
  const npcClose = document.getElementById('npcClose');
  const npcAudio = document.getElementById('npcVoice');

  function openNPC(){
    npcPop.style.display = 'flex';
    // Try to play voice; browsers need user gesture - button click counts
    if(npcAudio){
      npcAudio.currentTime = 0;
      npcAudio.volume = 0.9;
      npcAudio.play().catch(()=>{});
    }
  }
  function closeNPC(){
    npcPop.style.display = 'none';
    npcAudio && npcAudio.pause();
  }
  npcBtn && npcBtn.addEventListener('click', openNPC);
  npcClose && npcClose.addEventListener('click', closeNPC);
});

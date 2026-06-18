"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const images = ["/uugii.png", "/uugii2.png", "/uugii3.png"];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(true);
  const petalRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const iv = setInterval(() => {
      setFade(false);
      setTimeout(() => { setCurrent(p => (p + 1) % images.length); setFade(true); }, 500);
    }, 3800);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const canvas = petalRef.current!;
    const ctx = canvas.getContext("2d")!;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    type Petal = { x: number; y: number; r: number; vx: number; vy: number; rot: number; vrot: number; alpha: number; color: string };
    const colors = ["#ffb3c6","#ffc8d6","#ffd6e0","#ffcce0","#ffe0ec","#f9c6d0","#fadadd","#fbb6c4"];
    const petals: Petal[] = Array.from({ length: 55 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 7 + 4,
      vx: (Math.random() - 0.5) * 0.6,
      vy: Math.random() * 0.8 + 0.2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.03,
      alpha: Math.random() * 0.5 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    function drawPetal(ctx: CanvasRenderingContext2D, p: Petal) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 1.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    let animId: number;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      petals.forEach(p => {
        drawPetal(ctx, p);
        p.x += p.vx; p.y += p.vy; p.rot += p.vrot;
        if (p.y > canvas.height + 20) { p.y = -20; p.x = Math.random() * canvas.width; }
        if (p.x < -20) p.x = canvas.width + 20;
        if (p.x > canvas.width + 20) p.x = -20;
      });
      animId = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lato:wght@300;400&family=Dancing+Script:wght@600&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        body { background: #fff5f7; }

        @keyframes fadeUp {
          from { opacity:0; transform:translateY(24px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes softFloat {
          0%,100% { transform:translateY(0px) rotate(-1deg); }
          50%      { transform:translateY(-8px) rotate(1deg); }
        }
        @keyframes heartbeat {
          0%,100% { transform:scale(1); }
          30%      { transform:scale(1.18); }
          60%      { transform:scale(0.95); }
        }
        @keyframes shimmerText {
          0%   { background-position:0% center; }
          100% { background-position:200% center; }
        }
        .photo-wrap { animation: softFloat 6s ease-in-out infinite; }
        .heart { animation: heartbeat 1.8s ease-in-out infinite; display:inline-block; }
        .fadein { animation: fadeUp 1s ease both; }
        .fadein2 { animation: fadeUp 1s ease 0.2s both; }
        .fadein3 { animation: fadeUp 1s ease 0.4s both; }

        .card { display:flex; align-items:center; gap:52px; }
        @media (max-width: 640px) {
          .card { flex-direction:column; gap:28px; padding:32px 24px !important; }
          .card .photo-wrap { width:100%; }
          .polaroid-img { width:100% !important; height:260px !important; }
        }
      `}</style>

      {/* Background */}
      <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#fff0f3 0%,#fff5f0 40%,#fdf0ff 100%)", position:"relative", overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center", padding:"40px 20px" }}>

        {/* Soft blob accents */}
        <div style={{ position:"fixed", top:"-10%", right:"-5%", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle,rgba(255,182,193,0.25) 0%,transparent 70%)", pointerEvents:"none" }} />
        <div style={{ position:"fixed", bottom:"-8%", left:"-5%", width:360, height:360, borderRadius:"50%", background:"radial-gradient(circle,rgba(221,160,221,0.2) 0%,transparent 70%)", pointerEvents:"none" }} />
        <div style={{ position:"fixed", top:"40%", left:"2%", width:200, height:200, borderRadius:"50%", background:"radial-gradient(circle,rgba(255,218,185,0.2) 0%,transparent 70%)", pointerEvents:"none" }} />

        {/* Falling petals */}
        <canvas ref={petalRef} style={{ position:"fixed", top:0, left:0, pointerEvents:"none", zIndex:0 }} />

        {/* Card */}
        <div className="fadein card" style={{
          position:"relative", zIndex:1,
          maxWidth:820, width:"100%",
          background:"rgba(255,255,255,0.75)",
          backdropFilter:"blur(16px)",
          borderRadius:28,
          border:"1px solid rgba(255,182,193,0.35)",
          boxShadow:"0 20px 80px rgba(200,100,120,0.1), 0 4px 20px rgba(0,0,0,0.06)",
          padding:"52px 48px",
        }}>

          {/* LEFT — photo polaroid style */}
          <div className="photo-wrap" style={{ flexShrink:0, display:"flex", flexDirection:"column", alignItems:"center", gap:18 }}>
            <div style={{
              background:"#fff",
              padding:"10px 10px 36px",
              borderRadius:4,
              boxShadow:"0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)",
              position:"relative",
            }}>
              <div className="polaroid-img" style={{
                width:230, height:270, position:"relative", overflow:"hidden", borderRadius:2,
                opacity: fade ? 1 : 0,
                transform: fade ? "scale(1)" : "scale(0.98)",
                transition:"opacity 0.5s ease, transform 0.5s ease",
              }}>
                <Image src={images[current]} alt="photo" fill style={{ objectFit:"cover" }} priority />
              </div>
            </div>

            {/* dots */}
            <div style={{ display:"flex", gap:8 }}>
              {images.map((_,i) => (
                <div key={i}
                  onClick={() => { setFade(false); setTimeout(()=>{ setCurrent(i); setFade(true); },300); }}
                  style={{
                    width: i===current ? 24 : 8, height:8, borderRadius:4, cursor:"pointer",
                    background: i===current ? "linear-gradient(90deg,#f472b6,#c084fc)" : "rgba(200,130,160,0.25)",
                    transition:"all 0.35s ease",
                  }}
                />
              ))}
            </div>
          </div>

          {/* RIGHT — text */}
          <div style={{ flex:1 }}>
            {/* tag */}
            <div className="fadein" style={{ marginBottom:16 }}>
              <span style={{ fontSize:22, color:"#d4688a", fontFamily:"'Dancing Script',cursive", fontWeight:600, letterSpacing:0.5 }}>Happy birthday ✨</span>
            </div>

            <div style={{ marginBottom:24 }} />

            <p className="fadein3" style={{
              fontFamily:"'Lato',sans-serif",
              fontWeight:300,
              fontSize:"clamp(14px,1.7vw,15.5px)",
              lineHeight:1.95,
              color:"#4a4a5a",
              marginBottom:18,
            }}>
              I&apos;m so grateful that life brought us together. Thank you for being such a kind,
              funny, caring, and genuine friend. You always know how to make me smile, and I&apos;m
              so lucky to have you in my life.
            </p>

            <p className="fadein3" style={{
              fontFamily:"'Lato',sans-serif",
              fontWeight:300,
              fontSize:"clamp(14px,1.7vw,15.5px)",
              lineHeight:1.95,
              color:"#4a4a5a",
              marginBottom:28,
            }}>
              I hope this new year brings you endless happiness, good health, love, success, and
              unforgettable memories. May all your dreams come true because you truly deserve the
              very best. Wishing you the happiest birthday and an amazing year ahead!
            </p>

            <p style={{
              fontFamily:"'Dancing Script',cursive",
              fontSize:"clamp(15px,1.8vw,17px)",
              color:"#be185d",
              fontWeight:600,
            }}>
              Happy Birthday! I love you, my best friend 🤍
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

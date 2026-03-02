import { useRef, useMemo } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Hero() {
  const container = useRef<HTMLElement>(null);
  const scrollLine = useRef<HTMLDivElement>(null);
  const constellationLogo = useRef<SVGSVGElement>(null);

  const stars = useMemo(() => {
    return Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 1.5 + 0.5,
      baseOpacity: Math.random() * 0.3 + 0.1,
    }));
  }, []);

  useGSAP(() => {
    const q = gsap.utils.selector(container);
    const tl = gsap.timeline();

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const starElements = document.querySelectorAll('.star-unit');

      starElements.forEach((star, i) => {
        const rect = star.getBoundingClientRect();
        const starX = rect.left + rect.width / 2;
        const starY = rect.top + rect.height / 2;
        const dx = clientX - starX;
        const dy = clientY - starY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const radius = 180;

        if (distance < radius) {
          const strength = 1 - (distance / radius);
          gsap.to(star, {
            opacity: stars[i].baseOpacity + (strength * 0.7),
            filter: `blur(${strength * 0.5}px) drop-shadow(0 0 ${strength * 4}px rgba(255,255,255,0.8))`,
            scale: 1 + (strength * 0.3),
            duration: 0.5,
            overwrite: "auto"
          });
        } else {
          gsap.to(star, {
            opacity: stars[i].baseOpacity,
            filter: `blur(0px) drop-shadow(0 0 0px rgba(255,255,255,0))`,
            scale: 1,
            duration: 1.2,
            overwrite: "auto"
          });
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    gsap.to('.orb-1', { x: 30, y: 20, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.orb-2', { x: -20, y: -30, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    const paths = q('.constellation-path');
    if (paths.length > 0 && paths[0] instanceof SVGPathElement) {
      const path = paths[0]; 
      const pathLength = path.getTotalLength();
      gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
      tl.delay(0.5); 
      tl.fromTo('.logo-star', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.7)" });
      tl.to(path, { strokeDashoffset: 0, duration: 2.0, ease: "power2.inOut" }, "-=0.4");
      tl.to(constellationLogo.current, { filter: 'drop-shadow(0 0 10px rgba(99, 102, 241, 0.4))', duration: 0.6 }, "-=0.2");
    }

    tl.fromTo('.hero-label', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, "-=0.4");
    tl.fromTo('.hero-name-layer', { opacity: 0, filter: 'blur(10px)' }, { opacity: 1, filter: 'blur(0px)', duration: 1.5, ease: 'sine.out' }, "-=0.8");
    tl.fromTo('.hero-scroll', { opacity: 0 }, { opacity: 1, duration: 1 }, "-=0.5");
    gsap.to(scrollLine.current, { y: 60, duration: 1.5, repeat: -1, ease: "power2.in" });

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0F172A]">
      
      {/* 배경 */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {stars.map((star) => (
          <div key={star.id} className="star-unit absolute bg-white rounded-full"
            style={{ top: star.top, left: star.left, width: `${star.size}px`, height: `${star.size}px`, opacity: star.baseOpacity }}
          />
        ))}
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45vw] h-[45vw] max-w-[500px] bg-indigo-600/10 rounded-full blur-[100px] orb-1 pointer-events-none opacity-80" />
      <div className="absolute top-1/3 left-1/4 w-[35vw] h-[35vw] max-w-[400px] bg-purple-600/10 rounded-full blur-[80px] orb-2 pointer-events-none opacity-60" />
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/80 to-transparent z-10 pointer-events-none" />

      {/* 메인 콘텐츠 */}
      <div className="z-20 flex flex-col items-center justify-center text-center px-4 w-full h-full pb-20">
        
        {/* 별자리 */}
        <div className="w-full max-w-[180px] md:max-w-[260px] mb-8 md:mb-12">
          <svg ref={constellationLogo} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto drop-shadow-[0_0_8px_rgba(99,102,241,0.3)]">
            <path d="M10 40L90 10L60 70L40 50L10 40Z M90 10L60 70 M40 50" stroke="#F8FAFC" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="constellation-path" />
            <circle cx="10" cy="40" r="2" fill="white" className="logo-star" />
            <circle cx="90" cy="10" r="2.5" fill="white" className="logo-star" />
            <circle cx="60" cy="70" r="2" fill="white" className="logo-star" />
            <circle cx="40" cy="50" r="1.5" fill="white" className="logo-star" />
          </svg>
        </div>

        {/* 상단 라벨 */}
        <div className="hero-label px-4 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 backdrop-blur-sm mb-4 md:mb-6">
          <span className="text-indigo-300/80 text-xs font-semibold tracking-[0.2em] uppercase">Portfolio</span>
        </div>

        <div className="hero-name-layer relative overflow-visible">
          <h1 
            style={{ fontFamily: "'Great Vibes', cursive" }} 
            className="text-7xl md:text-9xl lg:text-[11rem] text-transparent bg-clip-text bg-gradient-to-b from-white via-[#F8FAFC] to-slate-400 relative z-10 px-4 py-8 leading-[1.2]"
          >
            Hyunjin Yoo
          </h1>
          <h1 
            style={{ fontFamily: "'Great Vibes', cursive" }} 
            className="absolute inset-0 text-7xl md:text-9xl lg:text-[11rem] text-indigo-400 blur-3xl opacity-20 pointer-events-none px-4 py-8 leading-[1.2]" 
            aria-hidden="true"
          >
            Hyunjin Yoo
          </h1>
        </div>

      </div>

      {/* 스크롤 라인 */}
      <div className="hero-scroll absolute bottom-12 flex flex-col items-center gap-4 z-20">
        <span className="text-[10px] uppercase tracking-[0.3em] text-slate-500">Scroll to explore</span>
        <div className="w-[1px] h-16 bg-slate-800 relative overflow-hidden">
          <div ref={scrollLine} className="absolute top-[-60px] left-0 w-full h-full bg-gradient-to-b from-transparent via-indigo-400 to-transparent" />
        </div>
      </div>
      
    </section>
  );
}
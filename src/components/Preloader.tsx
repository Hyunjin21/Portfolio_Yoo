import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const container = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const dots = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useGSAP(() => {
    const tl = gsap.timeline();

    // 종이비행기
    gsap.to(plane.current, {
      y: -8,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });

    // 별빛
    const dotElements = gsap.utils.selector(dots.current)(".dot");
    gsap.to(dotElements, {
      y: -10,
      scale: 1.3,
      opacity: 1, 
      duration: 0.6,
      stagger: 0.15, 
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });

    tl.to({}, {
      duration: 2.5,
      onUpdate: function() {
        setCount(Math.round(this.progress() * 100));
      }
    })
    .to(container.current, {
      yPercent: -100, 
      duration: 0.8,
      ease: "power4.inOut",
      onComplete: onComplete,
    });

  }, { scope: container });

  return (
    <div 
      ref={container} 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0F172A] text-[#F8FAFC]"
    >
      <div className="flex flex-col items-center gap-10"> 
        <div className="flex items-center gap-4">
          
          {/* 종이비행기 */}
          <div ref={plane} className="text-[#F8FAFC]">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="52" 
              height="52" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="text-indigo-300 drop-shadow-md"
            >
              <path d="M2 12L22 2l-4.5 10L22 22 2 12z" />
            </svg>
          </div>

          {/* 별빛 */}
          <div ref={dots} className="flex gap-3">
            <div className="dot w-3 h-3 bg-indigo-300 rounded-full opacity-40 shadow-[0_0_10px_rgba(165,180,252,0.8)]" />
            <div className="dot w-3 h-3 bg-indigo-300 rounded-full opacity-40 shadow-[0_0_10px_rgba(165,180,252,0.8)]" />
            <div className="dot w-3 h-3 bg-indigo-300 rounded-full opacity-40 shadow-[0_0_10px_rgba(165,180,252,0.8)]" />
          </div>

        </div>

        {/* 로딩 */}
        <div className="text-center space-y-4">
          <h1 className="text-6xl md:text-7xl font-bold tracking-tighter tabular-nums">
            {count}%
          </h1>
          
          <p className="text-sm md:text-base text-indigo-200/60 uppercase tracking-[0.3em]">
            Connecting the stars...
          </p>
        </div>

      </div>
    </div>
  );
}
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const row1Skills = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Vite", "GSAP", "Tailwind", "Three.js"];
const row2Skills = ["Figma", "Photoshop", "Illustrator", "Blender", "GitHub", "Notion"];

export default function MySkills() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(container.current, 
      { y: 50, opacity: 0 },
      {
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
        },
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out"
      }
    );
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full py-32 bg-[#0F172A] text-[#F8FAFC] overflow-hidden">
      
      <style>{`
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 35s linear infinite;
        }
        .marquee-track-reverse {
          display: flex;
          width: max-content;
          animation: marquee-reverse 40s linear infinite;
        }
        /* 마우스 호버 시 멈춤 효과 */
        .marquee-track:hover, .marquee-track-reverse:hover {
          animation-play-state: paused;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      {/* 타이틀 */}
      <div className="text-center mb-24 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 pb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-indigo-400">
          My Skills
        </h2>
        <p className="text-slate-400 tracking-widest uppercase text-sm">
          별과 별을 단단하게 잇는 빛줄기
        </p>
      </div>

      {/* 스크롤 컨테이너 */}
      <div 
        className="relative flex flex-col gap-8 md:gap-12"
        style={{ maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' }}
      >
        
        {/* 첫 번째 줄 */}
        <div className="marquee-track gap-4 md:gap-6 px-2 md:px-3">
          {[...row1Skills, ...row1Skills, ...row1Skills].map((skill, index) => (
            <div 
              key={`row1-${index}`}
              className="flex items-center justify-center px-8 md:px-12 py-4 md:py-5 bg-slate-800/40 border border-slate-700/50 rounded-full backdrop-blur-md shadow-xl transition-all duration-300 hover:bg-indigo-900/40 hover:border-indigo-400/50 hover:text-indigo-300 hover:shadow-[0_0_20px_rgba(99,102,241,0.2)] cursor-default"
            >
              <span className="text-lg md:text-2xl font-bold tracking-wider whitespace-nowrap">
                {skill}
              </span>
            </div>
          ))}
        </div>

        {/* 두 번째 줄 */}
        <div className="marquee-track-reverse gap-4 md:gap-6 px-2 md:px-3">
          {[...row2Skills, ...row2Skills, ...row2Skills].map((skill, index) => (
            <div 
              key={`row2-${index}`}
              className="flex items-center justify-center px-8 md:px-12 py-4 md:py-5 bg-slate-800/40 border border-slate-700/50 rounded-full backdrop-blur-md shadow-xl transition-all duration-300 hover:bg-indigo-900/40 hover:border-indigo-400/50 hover:text-indigo-300 hover:shadow-[0_0_20px_rgba(99,102,241,0.2)] cursor-default"
            >
              <span className="text-lg md:text-2xl font-bold tracking-wider whitespace-nowrap">
                {skill}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
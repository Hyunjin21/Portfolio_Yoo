import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Intro() {
  const container = useRef<HTMLElement>(null);
  const topLine = useRef<HTMLDivElement>(null);
  const bottomLine = useRef<HTMLDivElement>(null);
  const textContainer = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(topLine.current, 
      { scaleY: 0 },
      {
        scaleY: 1, 
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom", 
          end: "center center",
          scrub: true, 
        }
      }
    );

    gsap.fromTo(textContainer.current,
      { opacity: 0, y: 50, filter: 'blur(5px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textContainer.current,
          start: "top 75%", 
          toggleActions: "play none none reverse", 
        }
      }
    );

    gsap.fromTo(bottomLine.current, 
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "center center", 
          end: "bottom top", 
          scrub: true, 
        }
      }
    );

  }, { scope: container });

  return (
    <section ref={container} className="relative w-full min-h-[120vh] flex flex-col items-center justify-between bg-[#0F172A] overflow-hidden">
      
      {/* 라인 */}
      <div 
        ref={topLine} 
        className="w-[1px] h-full flex-1 origin-top bg-gradient-to-b from-transparent via-indigo-500/50 to-indigo-400 mt-0"
      />

      {/* 텍스트 */}
      <div ref={textContainer} className="text-center py-20 px-4 z-10 w-full max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-indigo-200 mb-6 drop-shadow-md">
          Frontend Developer
        </h2>
        <p className="text-lg md:text-xl lg:text-2xl  text-slate-400 font-light break-keep leading-relaxed">
          밤하늘의 별을 이어 별자리를 만들 듯,<br />
          코드와 디자인을 연결해 사용자 경험을 완성합니다.
        </p>
      </div>

      {/* 라인 */}
      <div 
        ref={bottomLine} 
        className="w-[1px] h-full flex-1 origin-top bg-gradient-to-b from-indigo-400 via-indigo-500/50 to-transparent mb-0"
      />

    </section>
  );
}
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const elements = gsap.utils.selector(container.current)('.contact-item');
    
    gsap.fromTo(elements, 
      { y: 30, opacity: 0 }, 
      {
        scrollTrigger: {
          trigger: container.current,
          start: "top 85%",
        },
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
      }
    );

    gsap.to('.contact-glow', {
      scale: 1.1,
      opacity: 0.6,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

  }, { scope: container });

  return (
    <section ref={container} className="relative w-full py-32 bg-[#0F172A] text-[#F8FAFC] flex flex-col items-center justify-center overflow-hidden">
      
      {/* 배경 */}
      <div className="contact-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none" />

      {/* 타이틀 */}
      <div className="contact-item text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 pb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-indigo-400">
          Contact Me
        </h2>
        <p className="text-slate-400 tracking-widest uppercase text-sm">
          종이비행기의 도착지, 새로운 여정의 시작
        </p>
      </div>

      {/* 정보 카드 */}
      <div className="contact-item relative z-10 w-full max-w-2xl px-6">
        <div className="flex flex-col gap-8 p-10 md:p-14 rounded-[2.5rem] bg-slate-800/40 backdrop-blur-md border border-slate-700/50 shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-500 hover:border-indigo-500/50 hover:shadow-[0_0_40px_rgba(99,102,241,0.15)] relative overflow-hidden group">
          
          {/* 종이비행기 */}
          <div className="absolute -top-6 -right-6 text-indigo-500/10 rotate-[15deg] transition-transform duration-700 group-hover:rotate-[5deg] group-hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 2L22 12L2 22L4 12L2 2Z" />
            </svg>
          </div>

          {/* Name */}
          <div className="contact-item flex items-center gap-6 relative z-10">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 text-indigo-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-400 mb-1">NAME</p>
              <p className="text-xl font-bold text-white tracking-wide hover:text-indigo-400 transition-colors">
                유현진 (Hyunjin Yoo)
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="contact-item flex items-center gap-6 relative z-10">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 text-indigo-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.077-7.077l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-400 mb-1">PHONE</p>
              <p className="text-xl font-bold text-white tracking-wide hover:text-indigo-400 transition-colors">
                010 - 4072 - 9942
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="contact-item flex items-center gap-6 relative z-10">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 text-indigo-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-400 mb-1">EMAIL</p>
              <p className="text-xl font-bold text-white tracking-wide hover:text-indigo-400 transition-colors">
                hjin1481@naver.com
              </p>
            </div>
          </div>

          {/* GitHub */}
          <div className="contact-item flex items-center gap-6 relative z-10">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 text-indigo-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.376.202 2.394.1 2.646.64.699 1.026 1.591 1.026 2.682 0 3.842-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-400 mb-1">GITHUB</p>
              <a href="https://github.com/hyunjin21" target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-white tracking-wide hover:text-indigo-400 transition-colors">
                https://github.com/Hyunjin21
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="contact-item mt-24 text-center text-slate-500 text-sm font-medium tracking-wide">
        © Portfolio Hyunjin Yoo.<br/>
        <span className="text-slate-600 text-xs mt-1 block">
          Connecting the stars, one line of code at a time.
        </span>
      </div>

    </section>
  );
}
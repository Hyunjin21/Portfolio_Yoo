import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const engLines = [
  "I am Hyunjin Yoo, a Junior Front-End Developer.",
  "I craft diverse user experiences through new challenges.",
  "Like a paper airplane in starlight, I draw a constellation of growth.",
  "Through continuous learning and collaboration, I will build a better web for users."
];

const korLines = [
  "안녕하세요, 신입 프론트엔드 개발자 유현진입니다.",
  "새로운 도전을 통해 다채로운 사용자 경험을 만들어갑니다.",
  "별빛을 향해 나는 종이비행기처럼, 성장의 별자리를 그려 나갑니다.",
  "끊임없는 배움과 협업으로 사용자를 위한 더 나은 웹을 만들겠습니다."
];

export default function AboutMe() {
  const container = useRef<HTMLElement>(null);

  const renderWords = (text: string) => {
    return text.split(' ').map((word, index) => (
      <span key={index} className="word text-slate-700 transition-colors inline-block mr-[0.25em]">
        {word}
      </span>
    ));
  };

  useGSAP(() => {
    const words = gsap.utils.selector(container.current)('.word');

    gsap.to(words, {
      scrollTrigger: {
        trigger: container.current,
        start: "top 65%", 
        end: "bottom 55%",
        scrub: 1, 
      },
      color: "#F8FAFC",
      stagger: 0.1, 
      ease: "none",
    });
  }, { scope: container });

  return (
    <section 
      ref={container} 
      className="w-full min-h-screen flex flex-col items-center justify-center py-32 px-6 bg-[#0F172A]"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-16 md:gap-24">
        
        {/* 영어 */}
        <div className="text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.3] md:leading-tight tracking-tight text-center">
          {engLines.map((line, index) => (
            <span key={index} className="block mb-2 md:mb-4">
              {renderWords(line)}
            </span>
          ))}
        </div>

        {/* 한글 */}
        <div className="text-lg md:text-xl lg:text-2xl font-light leading-relaxed md:leading-loose text-slate-400 break-keep text-center">
          {korLines.map((line, index) => (
            <span key={index} className="block mb-1 md:mb-2">
              {renderWords(line)}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
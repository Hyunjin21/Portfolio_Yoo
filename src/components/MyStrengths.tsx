import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const strengths = [
  {
    title: "Responsibility",
    subtitle: "위기를 기회로 만드는 책임감",
    description: "예기치 못한 팀의 위기 상황에서도 흔들리지 않고 중심을 잡습니다. 팀장의 부재나 소통 부재라는 프로젝트 중단 위기 속에서도 주도적으로 일정을 관리하고 팀원들을 이끌어내어 최종적으로 '우수상'이라는 성과를 완주해낸 끈기와 책임감이 있습니다.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-indigo-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5" />
      </svg>
    )
  },
  {
    title: "Agile Adaptability",
    subtitle: "유연한 대처와 실행력",
    description: "디자인 지연이나 기획 변경 같은 변수 앞에서도 빠르게 상황을 판단하고 대처합니다. 팀원들과의 긴밀한 합의를 통해 우선순위를 재조정하고 핵심 기능에 집중함으로써, 한정된 시간 내에 최적의 결과물을 만들어내는 실전형 애자일 대처 능력을 갖췄습니다.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-indigo-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    )
  },
  {
    title: "Creative Developer", 
    subtitle: "몰입감을 선사하는 동적 웹 구현",
    description: "단순한 코드 구현을 넘어 디자인 감각을 바탕으로 웹을 하나의 작품처럼 입체적으로 구현합니다. 스크롤 애니메이션, 마우스 반응형 이펙트, 그리고 Blender를 활용한 3D 오브젝트 렌더링까지 역동적인 인터랙션을 직접 커스텀하여 사용자에게 깊은 몰입감을 선사합니다.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-indigo-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09l2.846.813-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    )
  },
  {
    title: "UX/UI Optimizer",
    subtitle: "사용자 중심의 인터페이스 재설계",
    description: "개발자의 시선에 갇히지 않고 사용자의 입장에서 불편함을 찾아냅니다. 기존의 복잡한 레이아웃을 치밀하게 분석하고 직관적이며 다양한 디바이스에 유연하게 반응하는 사용자 친화적 UI로 성공적인 리디자인을 이끌어냅니다.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-indigo-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  },
  {
    title: "Team Player", 
    subtitle: "시너지를 만드는 협업 능력",
    description: "유연한 소통과 꼼꼼한 문서화로 팀의 윤활유 역할을 합니다. Git 충돌 같은 기술적 이슈 해결은 물론, UI/UX 디자이너 및 기획자와의 긴밀한 협업을 통해 프로젝트를 성공적으로 완주합니다.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 text-indigo-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    )
  },
];

export default function MyStrengths() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.selector(container.current)('.strength-card');
    
    gsap.fromTo(cards, 
      { 
        y: 80, 
        opacity: 0,
        rotationY: 15 
      }, 
      {
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
          toggleActions: "play none none none"
        },
        y: 0,
        opacity: 1,
        rotationY: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "back.out(1.2)" 
      }
    );
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full py-32 bg-[#0F172A] text-[#F8FAFC] overflow-hidden">
      
      {/* 배경 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* 타이틀 */}
      <div className="text-center mb-20 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 pb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-indigo-400">
          My Strengths
        </h2>
        <p className="text-slate-400 tracking-widest uppercase text-sm">
          나를 움직이는 5가지 동력
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {strengths.map((item, index) => (
            <div 
              key={index} 
              className="strength-card w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-sm relative group perspective-1000"
            >
              <div className="h-full flex flex-col p-8 rounded-3xl bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 transition-all duration-500 transform group-hover:-translate-y-3 group-hover:bg-slate-800/60 group-hover:border-indigo-400/50 group-hover:shadow-[0_20px_40px_rgba(99,102,241,0.15)]">
                {/* 상단 아이콘 영역 */}
                <div className="w-16 h-16 rounded-2xl bg-slate-900/80 flex items-center justify-center mb-6 border border-slate-700/50 group-hover:scale-110 transition-transform duration-500 group-hover:border-indigo-500/50 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                  {item.icon}
                </div>
                {/* 텍스트 영역 */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2 tracking-wide group-hover:text-indigo-300 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <h4 className="text-sm font-semibold text-indigo-400 mb-4">
                    {item.subtitle}
                  </h4>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed break-keep">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
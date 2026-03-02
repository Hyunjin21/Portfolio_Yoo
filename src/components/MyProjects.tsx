import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import project1Img from '../assets/images/project1.png';
import project2Img from '../assets/images/project2.png';
import project3Img from '../assets/images/project3.png';
import project4Img from '../assets/images/project4.png';
import project5Img from '../assets/images/project5.png';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Local Buzz (로컬버즈)",
    description: "지역 활성화를 위한 플랫폼으로 React 기반의 SPA 구조 설계 및 공공데이터 API 연동을 담당했습니다. 해커톤 과정에서 발생한 디자인 지연과 핵심 기능 집중이라는 피드백에 유연하게 대처하며 기획, 디자인 팀과 긴밀하게 소통하여 프로젝트를 완수했습니다. 변화에 맞춰 우선순위를 조정하는 애자일한 협업 능력을 인정받아 프로젝트 자유 과제 부문 '최우수상'을 수상하는 뜻깊은 성과를 거두었습니다.",
    skills: ["React", "JavaScript"],
    image: project1Img, 
    link: "https://site-navy-six-67.vercel.app/",
    device: "mobile"
  },
  {
    id: 2,
    title: "TripLog (트립로그)",
    description: "여러 여행 앱 사용의 불편함을 해결하기 위해 기획된 'AI 기반 여행 웹사이트' 입니다. UI/UX 와이어프레임 설계부터 참여해 메인 및 트립노트 UI를 개발했으며 Next.js의 SSR과 동적 메타데이터(OG 태그)를 활용해 렌더링 속도와 카카오톡 공유 SEO를 최적화했습니다. 특히 팀장의 부재로 인한 프로젝트 중단 위기 속에서 주도적으로 팀의 일정을 관리하고 소통을 이끌어내어 최종적으로 '우수상'을 수상하는 성과를 이뤘습니다.",
    skills: ["Next.js", "Tailwind CSS", "Shadcn", "Figma"],
    image: project2Img,
    link: "https://github.com/Hyunjin21/TripLog",
    device: "desktop"
  },
  {
    id: 3,
    title: "Lovely Runner (선재 업고 튀어)",
    description: "드라마 '선재 업고 튀어'의 서사를 담아낸 인터랙티브 웹사이트입니다. Blender를 활용해 드라마 속 핵심 오브제를 직접 3D 모델링하여 웹에 넣었으며 스크롤 애니메이션 기반의 스토리텔링과 마우스 반응형 3D 인터랙션을 구현하여 팬들에게 몰입감 높은 생동감을 제공하도록 개발했습니다.",
    skills: ["React", "Tailwind CSS", "GSAP", "Three.js", "Blender"],
    image: project3Img,
    link: "https://hyunjin21.github.io/LovelyRunner/",
    device: "desktop"
  },
  {
    id: 4,
    title: "Dior (디올)",
    description: "기존 디올 웹사이트의 단조로움을 개선하기 위해 코스메틱 브랜드들의 UI/UX를 분석하고 새롭게 설계한 리디자인 프로젝트입니다. 사용자의 마우스 움직임에 반응하는 연기(Smoke) 효과와 직관적인 호버 인터랙션을 커스텀 구현하여 브랜드의 고급스러운 감성과 역동적인 웹 경험을 동시에 살려냈습니다.",
    skills: ["HTML", "CSS", "JavaScript", "jQuery", "illustrator", "photoshop"],
    image: project4Img,
    link: "https://hyunjin21.github.io/Dior/",
    device: "desktop"
  },
  {
    id: 5,
    title: "iloom (일룸)",
    description: "기존 일룸 웹사이트의 복잡한 메뉴 레이아웃을 사용자 친화적으로 개선한 UI/UX 리디자인 프로젝트입니다. 직관적인 탐색을 위해 타 브랜드를 벤치마킹하여 구조를 재설계했으며 CSS와 JavaScript를 활용해 다양한 디바이스에 유연하게 반응하는 동적 Swiper 슬라이드를 구현했습니다.",
    skills: ["HTML", "CSS", "JavaScript"],
    image: project5Img,
    link: "https://hyunjin21.github.io/iloom/",
    device: "desktop"
  },
];

export default function MyProjects() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.selector(container.current)('.project-card');
    
    cards.forEach((card) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    });

    gsap.to('.constellation-line', {
      scrollTrigger: {
        trigger: container.current,
        start: "top 50%",
        end: "bottom 80%",
        scrub: 1,
      },
      height: "100%",
      ease: "none"
    });

  }, { scope: container });

  return (
    <section ref={container} className="relative w-full py-32 bg-[#0F172A] text-[#F8FAFC]">
      
      {/* 타이틀 */}
      <div className="text-center mb-24 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 pb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-indigo-400">
          My Projects
        </h2>
        <p className="text-slate-400 tracking-widest uppercase text-sm">
          하나씩 이어 만든 성장의 별자리
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative">
        
        {/* 중앙 라인 */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-800 -translate-x-1/2 rounded-full hidden md:block" />
        <div className="constellation-line absolute left-6 md:left-1/2 top-0 w-[2px] h-0 bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.8)] -translate-x-1/2 rounded-full hidden md:block z-0" />

        {/* 리스트 */}
        <div className="flex flex-col gap-24 md:gap-32">
          {projects.map((project, index) => {
            const isEven = index % 2 !== 0; 

            return (
              <div 
                key={project.id} 
                className={`project-card relative flex flex-col md:flex-row items-center gap-8 lg:gap-16 z-10 ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                
                {/* 이미지 영역 */}
                <div className="w-full md:w-1/2 group flex justify-center items-center">
                  
                  {project.device === "mobile" ? (
                    /* 모바일 */
                    <div className="relative w-[180px] md:w-[220px] lg:w-[240px] aspect-[9/19.5] bg-slate-900 rounded-[2rem] border-[6px] border-slate-800 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(99,102,241,0.2)]">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 md:w-24 h-5 bg-slate-800 rounded-b-xl z-20" />
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                      />
                    </div>
                  ) : (
                    /* 데스크탑 */
                    <div className="w-full relative rounded-xl overflow-hidden bg-slate-800 border border-slate-700 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(99,102,241,0.2)]">
                      <div className="h-8 bg-slate-900 flex items-center px-4 gap-2 border-b border-slate-700/50">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      
                      <div className="relative overflow-hidden bg-slate-900">
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-auto transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                        />
                      </div>
                    </div>
                  )}

                </div>

                {/* 텍스트 영역 */}
                <div className={`w-full md:w-1/2 flex flex-col ${isEven ? 'md:items-end md:text-right' : 'md:items-start md:text-left'}`}>
                  
                  <span className="text-indigo-400 font-semibold tracking-wider text-sm mb-2">
                    PROJECT {project.id < 10 ? `0${project.id}` : project.id}
                  </span>
                  
                  <h3 className="text-3xl md:text-4xl font-bold mb-4 text-[#F8FAFC]">
                    {project.title}
                  </h3>
                  
                  {/* 설명 박스 */}
                  <div className={`bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 p-6 rounded-xl mb-6 shadow-xl relative z-10 ${
                    isEven 
                      ? 'md:-mr-8 lg:-mr-12 md:pr-10 lg:pr-12' 
                      : 'md:-ml-8 lg:-ml-12 md:pl-10 lg:pl-12'
                  }`}>
                    
                    <div className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-[#0F172A] border-2 border-indigo-400 rounded-full hidden md:block shadow-[0_0_10px_rgba(129,140,248,0.5)] z-20 ${
                      isEven 
                        ? 'right-4 translate-x-1/2' 
                        : 'left-4 -translate-x-1/2'
                    }`} />

                    <p className="text-slate-300 leading-relaxed text-sm md:text-base break-keep relative z-10">
                      {project.description}
                    </p>
                  </div>
                  
                  {/* 기술 스택 태그 */}
                  <ul className={`flex flex-wrap gap-2 mb-8 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                    {project.skills.map((skill, i) => (
                      <li key={i} className="text-xs font-medium px-3 py-1 bg-indigo-500/10 text-indigo-300 rounded-full border border-indigo-500/20">
                        {skill}
                      </li>
                    ))}
                  </ul>

                  {/* 자세히 보기 */}
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-indigo-400 transition-colors">
                    자세히 보기 
                    <span className="text-lg">→</span>
                  </a>

                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
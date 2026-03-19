import { useState, useRef, useCallback, useEffect } from "react";

const projects = [
  {
    id: 1, title: "HCI 학회 논문", category: "Research", year: "2024",
    thumb: null, w: 520, h: 360,
    bg: "#e8e4df", textColor: "#1a1a1a",
    overview: "HCI 분야 학술대회에 게재된 연구 논문. 사용자 학습 경험을 향상시키는 인터페이스 설계 원칙을 탐구하고 실험적으로 검증합니다.",
    hci: "인지 부하 이론과 분산 인지 프레임워크를 기반으로, 인터페이스 복잡도가 학습 성과에 미치는 영향을 측정하고 디자인 가이드라인을 도출하였습니다.",
    role: "제1저자 — 연구 설계, 피험자 모집, 실험 진행, 데이터 분석, 논문 작성 전 과정 주도",
  },
  {
    id: 2, title: "테서리움", category: "Poetry", year: "2023",
    thumb: "https://raw.githubusercontent.com/q87272011-cyber/PF-pictures/main/assets/tesserium.jpeg", w: 340, h: 440,
    bg: "#dddad4", textColor: "#1a1a1a",
    overview: "언어와 공간의 경계를 탐구하는 시집 프로젝트. 존재와 비존재, 기억과 망각의 경계를 언어로 구축합니다.",
    hci: "텍스트의 시각적 레이아웃이 독자의 감성적·인지적 반응에 미치는 영향을 Visual Poetry 형식을 통해 탐구합니다.",
    role: "시인 & 편집자 — 시집 전편 창작, 레이아웃 디자인, 출판 전 과정",
  },
  {
    id: 3, title: "SNULSM 디자인", category: "Design", year: "2023",
    thumb: null, w: 400, h: 300,
    bg: "#e4e0db", textColor: "#1a1a1a",
    overview: "서울대학교 학습과학연구소(SNULSM)의 시각 아이덴티티 및 브랜딩 시스템 전반을 설계한 디자인 프로젝트입니다.",
    hci: "복잡한 학술 기관의 정보 구조를 시각적으로 명확하게 전달하기 위한 비주얼 커뮤니케이션 시스템을 UX 원칙에 기반하여 구축하였습니다.",
    role: "리드 디자이너 — 브랜딩, UI 컴포넌트, 인쇄물, 웹사이트 비주얼 전반 담당",
  },
  {
    id: 4, title: "학습과학연구소 연구", category: "Research", year: "2023",
    thumb: null, w: 380, h: 420,
    bg: "#e0dcd8", textColor: "#1a1a1a",
    overview: "학습과학연구소에서 수행한 교육 기술 관련 연구. 에듀테크 도구의 사용성과 학습 효과를 실증적으로 분석합니다.",
    hci: "학습자 중심 설계(LCD) 방법론을 적용하여 교육 도구의 사용성과 효과성을 평가하고 개선 방향을 제시하였습니다.",
    role: "연구 조교 — 문헌 검토, 연구 참여자 모집, 데이터 수집 및 분석 지원",
  },
  {
    id: 5, title: "폴투이티", category: "Game", year: "2022",
    thumb: null, w: 460, h: 340,
    bg: "#dbd7d2", textColor: "#1a1a1a",
    overview: "직관(Intuition)과 폴(Fall)의 합성어. 인간의 직관적 의사결정 메커니즘을 게임 메카닉으로 탐구하는 인터랙티브 경험입니다.",
    hci: "게임 메카닉을 통해 사용자의 인지적 편향과 의사결정 패턴을 자연스럽게 관찰할 수 있는 연구 도구로 설계하였습니다.",
    role: "게임 디자이너 & 개발자 — 기획, 메카닉 설계, Unity 프로토타이핑",
  },
  {
    id: 6, title: "창문 전시회", category: "Poetry", year: "2022",
    thumb: null, w: 360, h: 460,
    bg: "#e6e2dc", textColor: "#1a1a1a",
    overview: "창문이라는 메타포를 중심으로 기획된 사이트-스페시픽 시 전시회. 물리 공간과 텍스트의 결합을 탐구합니다.",
    hci: "물리 공간과 텍스트의 결합이 독자의 감상 경험에 미치는 영향을 탐구한 Environmental Poetry 형식의 전시입니다.",
    role: "큐레이터 & 시인 — 전시 기획, 공간 구성, 조명 디자인, 시 창작 전담",
  },
  {
    id: 7, title: "인드라의 방", category: "Game", year: "2022",
    thumb: null, w: 420, h: 380,
    bg: "#dcd8d4", textColor: "#1a1a1a",
    overview: "불교 우주론의 인드라망(Indra's Net)에서 영감받은 내러티브 어드벤처 게임. 상호 연결된 선택과 결과를 탐구합니다.",
    hci: "비선형 스토리텔링과 사용자 에이전시의 관계를 탐구하며, 플레이어 선택이 세계관에 미치는 영향력을 게임 메카닉으로 구현하였습니다.",
    role: "게임 디렉터 — 세계관 설계, 스크립트 작성, 레벨 디자인, 전반적 개발 주도",
  },
  {
    id: 8, title: "인스타그램 운영", category: "Design", year: "2021",
    thumb: null, w: 340, h: 340,
    bg: "#e2deda", textColor: "#1a1a1a",
    overview: "시각 예술 및 학습 콘텐츠 중심의 인스타그램 계정 기획·운영. 콘텐츠 전략과 시각 언어의 일관성에 집중합니다.",
    hci: "소셜 미디어 피드의 시각적 일관성과 콘텐츠 리듬이 팔로워 참여도에 미치는 영향을 분석하고 데이터 기반 최적화 전략을 수립하였습니다.",
    role: "콘텐츠 디렉터 — 기획, 촬영, 편집, 인사이트 분석, A/B 테스트 전담",
  },
  {
    id: 9, title: "개인 연구", category: "Research", year: "2024",
    thumb: null, w: 400, h: 300,
    bg: "#e0dcd8", textColor: "#1a1a1a",
    overview: "독립적으로 수행 중인 HCI 및 학습과학 분야 개인 연구. 에듀테크 환경에서의 사용자 경험 최적화를 목표로 합니다.",
    hci: "다학제적 접근을 통해 학습 환경 설계와 사용자 경험의 교차점을 탐구하며, 새로운 연구 방법론 개발을 병행합니다.",
    role: "독립 연구자 — 연구 설계, 문헌 검토, 데이터 수집 및 분석 전 과정 독립 수행",
  },
];

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const DUR = 680;
const T = p => `${p} ${DUR}ms ${EASE}`;

const CAT_COLORS = { Research: "#8b7355", Poetry: "#6b7a8b", Design: "#7a6b8b", Game: "#6b8b7a" };

export default function Portfolio() {
  const [selected, setSelected]   = useState(null);
  const [phase, setPhase]         = useState("idle");
  const [origin, setOrigin]       = useState(null);
  const cardRefs  = useRef({});
  const scrollRef = useRef(null);
  const isDragging = useRef(false);
  const startX    = useRef(0);
  const scrollL   = useRef(0);

  useEffect(() => {
    const h = e => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  /* ── drag-to-scroll ── */
  const onMD = e => {
    isDragging.current = true;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollL.current = scrollRef.current.scrollLeft;
    scrollRef.current.style.cursor = "grabbing";
  };
  const onMU = () => { isDragging.current = false; scrollRef.current.style.cursor = "grab"; };
  const onMM = e => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    scrollRef.current.scrollLeft = scrollL.current - (x - startX.current);
  };

  const open = useCallback((p, e) => {
    if (isDragging.current) return;
    const el = cardRefs.current[p.id];
    if (!el) return;
    const r = el.getBoundingClientRect();
    setOrigin({ top: r.top, left: r.left, w: r.width, h: r.height });
    setSelected(p);
    setPhase("opening");
    requestAnimationFrame(() => requestAnimationFrame(() => setPhase("open")));
    document.body.style.overflow = "hidden";
  }, []);

  const close = useCallback(() => {
    setPhase("closing");
    document.body.style.overflow = "";
    setTimeout(() => { setPhase("idle"); setSelected(null); setOrigin(null); }, DUR);
  }, []);

  const isOpen  = phase === "open";
  const hasTrans = phase === "open" || phase === "closing";

  const ovStyle = selected && origin ? {
    position: "fixed",
    top:    isOpen ? 0       : origin.top,
    left:   isOpen ? 0       : origin.left,
    width:  isOpen ? "100vw" : origin.w,
    height: isOpen ? "100vh" : origin.h,
    borderRadius: isOpen ? 0 : 10,
    zIndex: 300,
    background: selected.bg,
    transition: hasTrans ? [T("top"),T("left"),T("width"),T("height"),T("border-radius")].join(",") : "none",
    overflow: "hidden",
  } : { display: "none" };

  return (
    <div style={{ height:"100vh", background:"#f2efe9", overflow:"hidden",
      fontFamily:"'Apple SD Gothic Neo','AppleSDGothicNeo','Noto Sans KR',sans-serif" }}>

      {/* ── Fixed Header ── */}
      <header style={{
        position:"fixed", top:0, left:0, right:0, zIndex:100,
        display:"flex", justifyContent:"space-between", alignItems:"center",
        padding:"0 48px", height:64,
        background:"rgba(242,239,233,0.88)",
        backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)",
        borderBottom:"1px solid rgba(0,0,0,0.05)",
        opacity: selected ? 0 : 1,
        transition:"opacity 0.3s ease",
        pointerEvents: selected ? "none" : "auto",
      }}>
        <div>
          <span style={{ fontSize:14, fontWeight:500, letterSpacing:"-0.02em", color:"#1a1a1a" }}>
            유병성
          </span>
          <span style={{ fontSize:13, fontWeight:400, color:"#999", marginLeft:8, letterSpacing:"-0.01em" }}>
            YU BYEONGSEONG
          </span>
        </div>
        <nav style={{ display:"flex", gap:32 }}>
          {[["Portfolio","#"], ["Instagram","https://instagram.com/imvsyoo"], ["Contact","mailto:q87272011@snu.ac.kr"]].map(([n,h]) => (
            <a key={n} href={h} target={h.startsWith("http")?"_blank":undefined} rel="noreferrer"
              style={{ fontSize:12, color:"#999", textDecoration:"none", letterSpacing:"0.04em",
                transition:"color 0.2s" }}
              onMouseEnter={e=>e.target.style.color="#1a1a1a"}
              onMouseLeave={e=>e.target.style.color="#999"}>{n}</a>
          ))}
        </nav>
      </header>

      {/* ── Horizontal Scroll Stage ── */}
      <div ref={scrollRef}
        onMouseDown={onMD} onMouseUp={onMU} onMouseLeave={onMU} onMouseMove={onMM}
        style={{
          display:"flex", alignItems:"center", gap:0,
          height:"100vh", overflowX:"auto", overflowY:"hidden",
          paddingTop:64,
          cursor:"grab",
          scrollbarWidth:"none",
          msOverflowStyle:"none",
          opacity: selected ? 0 : 1,
          transition:"opacity 0.3s ease",
          userSelect:"none",
          WebkitOverflowScrolling:"touch",
        }}>
        <style>{`::-webkit-scrollbar{display:none}`}</style>

        {/* Intro text panel */}
        <div style={{ flexShrink:0, width:"min(420px,90vw)", padding:"0 56px 0 64px",
          display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <h1 style={{ fontSize:"clamp(28px,3.5vw,42px)", fontWeight:300,
            letterSpacing:"-0.04em", lineHeight:1.2, color:"#1a1a1a",
            margin:"0 0 20px", fontWeight:600 }}>
            보이지 않는 진실을,<br />만질 수 있는<br />세계로 짓습니다.
          </h1>
          <p style={{ fontSize:11, color:"#666", lineHeight:1.7, margin:"0 0 8px",
            fontWeight:400 }}>
            서울대학교 사범대학<br />
            융합학습과학전공 · 정보문화학 연합전공
          </p>
          <p style={{ fontSize:11, color:"#ccc", margin:0 }}>HCI · Learning Sciences</p>
          {/* scroll hint — animated dots */}
          <div style={{ marginTop:48, display:"flex", alignItems:"center", gap:6 }}>
            <style>{`
              @keyframes drift {
                0%   { transform: translateX(0);   opacity: 0.18; }
                50%  { transform: translateX(18px); opacity: 0.55; }
                100% { transform: translateX(0);   opacity: 0.18; }
              }
              .sd { width:6px; height:6px; borderRadius:50%; background:#4a7fcb; animation: drift 2.2s ease-in-out infinite; }
              .sd:nth-child(2) { animation-delay: 0.22s; }
              .sd:nth-child(3) { animation-delay: 0.44s; }
            `}</style>
            <div className="sd" />
            <div className="sd" />
            <div className="sd" />
          </div>
        </div>

        {/* Cards */}
        {projects.map((p, idx) => (
          <div key={p.id}
            style={{ flexShrink:0, display:"flex",
              alignItems: idx % 2 === 0 ? "flex-end" : "flex-start",
              padding:"0 10px",
              height:"100%",
            }}>
            <div
              ref={el => cardRefs.current[p.id] = el}
              onClick={() => open(p)}
              style={{
                width: p.w, height: p.h,
                background: p.bg,
                borderRadius:10,
                position:"relative",
                overflow:"hidden",
                cursor:"pointer",
                marginBottom: idx%2===0 ? "clamp(40px,8vh,100px)" : undefined,
                marginTop:    idx%2===1 ? "clamp(40px,8vh,100px)" : undefined,
                transition:"transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.5s ease",
                boxShadow:"0 4px 20px rgba(0,0,0,0.07)",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform="translateY(-6px)";
                e.currentTarget.style.boxShadow="0 20px 60px rgba(0,0,0,0.14)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform="translateY(0)";
                e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.07)";
              }}
            >
              {p.thumb && (
                <img src={p.thumb} alt={p.title}
                  style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover" }} />
              )}
              {/* subtle inner texture */}
              <div style={{ position:"absolute", inset:0,
                background:"linear-gradient(135deg,rgba(255,255,255,0.35) 0%,transparent 60%)" }} />

              {/* index number — large background */}
              <div style={{ position:"absolute", bottom:-20, right:8,
                fontSize:120, fontWeight:700, color:"rgba(0,0,0,0.04)",
                lineHeight:1, letterSpacing:"-0.05em", pointerEvents:"none",
                userSelect:"none" }}>
                {String(idx+1).padStart(2,"0")}
              </div>

              {/* info */}
              <div style={{ position:"absolute", inset:0, padding:24,
                display:"flex", flexDirection:"column", justifyContent:"space-between" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <span style={{
                    fontSize:9, fontWeight:700, letterSpacing:"0.14em",
                    textTransform:"uppercase",
                    color: CAT_COLORS[p.category] || "#888",
                    background:"rgba(255,255,255,0.6)",
                    padding:"4px 8px", borderRadius:4,
                  }}>{p.category}</span>
                  <span style={{ fontSize:10, color:"rgba(0,0,0,0.3)", fontWeight:400 }}>{p.year}</span>
                </div>
                <div>
                  <h2 style={{ margin:0, fontSize:p.id===1?22:17, fontWeight:400,
                    letterSpacing:"-0.03em", lineHeight:1.2,
                    color:"rgba(0,0,0,0.82)" }}>{p.title}</h2>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* End spacer */}
        <div style={{ flexShrink:0, width:80 }} />
      </div>

      {/* ── Expanded Overlay ── */}
      <div style={ovStyle}>
        {selected && (
          <div style={{ height:"100%", overflowY: isOpen ? "auto" : "hidden" }}>

            {/* Nav bar */}
            <div style={{
              position:"sticky", top:0, zIndex:10,
              display:"flex", justifyContent:"space-between", alignItems:"center",
              padding:"0 48px", height:64,
              background: selected.bg,
              borderBottom:"1px solid rgba(0,0,0,0.06)",
            }}>
              <span style={{ fontSize:11, color:"rgba(0,0,0,0.35)",
                letterSpacing:"0.1em", textTransform:"uppercase" }}>
                {selected.category} · {selected.year}
              </span>
              <button onClick={close} style={{
                background:"transparent",
                border:"1px solid rgba(0,0,0,0.15)",
                borderRadius:6, color:"rgba(0,0,0,0.5)",
                fontSize:11, padding:"6px 16px", cursor:"pointer",
                letterSpacing:"0.08em", transition:"all 0.2s",
              }}
                onMouseEnter={e=>{ e.target.style.background="rgba(0,0,0,0.06)"; e.target.style.color="#111"; }}
                onMouseLeave={e=>{ e.target.style.background="transparent"; e.target.style.color="rgba(0,0,0,0.5)"; }}
              >Close ✕</button>
            </div>

            {/* Content */}
            <div style={{
              maxWidth:860, margin:"0 auto",
              padding:"0 clamp(24px,6vw,80px) 120px",
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "translateY(0)" : "translateY(24px)",
              transition:`opacity 0.45s ease ${isOpen?"0.4s":"0s"}, transform 0.45s ease ${isOpen?"0.4s":"0s"}`,
            }}>

              {/* Title */}
              <h1 style={{ margin:"56px 0 12px", fontSize:"clamp(40px,6vw,72px)",
                fontWeight:300, letterSpacing:"-0.04em", lineHeight:1.05,
                color:"#1a1a1a" }}>{selected.title}</h1>
              <div style={{ width:40, height:1, background:"rgba(0,0,0,0.2)", marginBottom:52 }} />

              {/* Media slot */}
              <div style={{
                width:"100%", aspectRatio:"16/9", borderRadius:8, marginBottom:64,
                background:"rgba(0,0,0,0.04)",
                border:"1px dashed rgba(0,0,0,0.1)",
                display:"flex", flexDirection:"column",
                alignItems:"center", justifyContent:"center", gap:10,
              }}>
                <div style={{ fontSize:28, opacity:0.2 }}>⊞</div>
                <div style={{ fontSize:10, color:"rgba(0,0,0,0.25)",
                  letterSpacing:"0.12em", textTransform:"uppercase" }}>Image / Video</div>
              </div>

              {/* Sections */}
              {[
                { label:"프로젝트 개요",  body: selected.overview },
                { label:"HCI적 기여도",   body: selected.hci     },
                { label:"참여도 및 역할", body: selected.role    },
              ].map(({ label, body }, i, arr) => (
                <section key={label} style={{
                  marginBottom: i<arr.length-1 ? 52 : 0,
                  paddingBottom: i<arr.length-1 ? 52 : 0,
                  borderBottom: i<arr.length-1 ? "1px solid rgba(0,0,0,0.07)" : "none",
                }}>
                  <div style={{ fontSize:9, fontWeight:700, letterSpacing:"0.14em",
                    textTransform:"uppercase", color:"rgba(0,0,0,0.3)", marginBottom:16 }}>
                    {label}
                  </div>
                  <p style={{ margin:0, fontSize:15, lineHeight:1.85,
                    color:"rgba(0,0,0,0.7)", fontWeight:300 }}>{body}</p>
                </section>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
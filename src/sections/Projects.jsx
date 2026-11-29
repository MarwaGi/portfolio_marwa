import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { projects } from '../data/portfolio'
import { useLang } from '../i18n/LangContext'

/* ─── SVG Illustrations — one per project category ─────── */

const IllustrationMicroservices = ({ accent }) => (
  <svg viewBox="0 0 320 200" className="w-full h-full" fill="none">
    <defs>
      <pattern id="grid-ms" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M18 0L0 0 0 18" fill="none" stroke={accent} strokeWidth="0.3" opacity="0.18"/>
      </pattern>
    </defs>
    <rect width="320" height="200" fill={`url(#grid-ms)`}/>
    {/* Gateway center */}
    <rect x="122" y="74" width="76" height="44" rx="10" fill={accent} opacity="0.95"/>
    <rect x="122" y="74" width="76" height="44" rx="10" stroke={accent} strokeWidth="2"/>
    <text x="160" y="94" textAnchor="middle" fontSize="8" fill="#F5F1EB" fontFamily="Inter,sans-serif" fontWeight="700">API</text>
    <text x="160" y="106" textAnchor="middle" fontSize="8" fill="#F5F1EB" fontFamily="Inter,sans-serif" fontWeight="700">GATEWAY</text>
    {/* 4 service boxes */}
    {[{x:14,y:18,l:'Intake'},{x:14,y:140,l:'Dispatch'},{x:234,y:18,l:'Track'},{x:234,y:140,l:'Billing'}].map((s,i)=>(
      <g key={i}>
        <motion.rect initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
          transition={{delay:i*0.1}} x={s.x} y={s.y} width="68" height="38" rx="8"
          fill="#F5F1EB" stroke={accent} strokeWidth="1.4"/>
        <text x={s.x+34} y={s.y+23} textAnchor="middle" fontSize="8.5" fill={accent}
          fontFamily="Inter,sans-serif" fontWeight="700">{s.l}</text>
        <line x1={s.x+(i<2?68:0)} y1={s.y+19} x2={i<2?122:234} y2={96}
          stroke={accent} strokeWidth="1" strokeDasharray="4 3" opacity="0.35"/>
      </g>
    ))}
    {/* Docker row */}
    {['Docker','Docker','Docker','Docker'].map((d,i)=>(
      <g key={i}>
        <rect x={16+i*74} y={168} width="58" height="22" rx="5"
          fill={accent} opacity={0.08+i*0.02} stroke={accent} strokeWidth="0.8"/>
        <text x={45+i*74} y={182} textAnchor="middle" fontSize="7" fill={accent}
          fontFamily="monospace" fontWeight="600">📦 {d}</text>
      </g>
    ))}
    {/* gRPC / SOAP labels */}
    <text x="80" y="90" textAnchor="middle" fontSize="6.5" fill={accent} fontFamily="monospace" opacity="0.6">gRPC</text>
    <text x="244" y="90" textAnchor="middle" fontSize="6.5" fill={accent} fontFamily="monospace" opacity="0.6">SOAP</text>
  </svg>
)

const IllustrationBI = ({ accent }) => (
  <svg viewBox="0 0 320 200" className="w-full h-full" fill="none">
    {/* Dashboard card */}
    <rect x="8" y="8" width="304" height="140" rx="12" fill="#F5F1EB" stroke={accent} strokeWidth="1.2"/>
    <rect x="8" y="8" width="304" height="28" rx="12" fill={accent} opacity="0.85"/>
    <circle cx="24" cy="22" r="5" fill="#F5F1EB" opacity="0.4"/>
    <circle cx="38" cy="22" r="5" fill="#F5F1EB" opacity="0.3"/>
    <circle cx="52" cy="22" r="5" fill="#F5F1EB" opacity="0.2"/>
    <text x="168" y="26" textAnchor="middle" fontSize="9" fill="#F5F1EB" fontFamily="Inter,sans-serif" fontWeight="700">Power BI Dashboard</text>
    {/* Animated bars */}
    {[{h:72,x:28},{h:98,x:72},{h:52,x:116},{h:110,x:160},{h:80,x:204}].map((b,i)=>(
      <g key={i}>
        <rect x={b.x} y={44} width="30" height={112} rx="4" fill={accent} opacity="0.07"/>
        <motion.rect initial={{height:0,y:44+112}} whileInView={{height:b.h,y:44+(112-b.h)}}
          viewport={{once:true}} transition={{delay:i*0.1,duration:0.65,ease:[0.22,1,0.36,1]}}
          x={b.x} width="30" rx="4" fill={accent} opacity={0.5+i*0.08}/>
      </g>
    ))}
    {/* Line chart */}
    <polyline points="250,120 262,95 274,105 286,72 298,85"
      stroke={accent} strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
    {[{cx:250,cy:120},{cx:262,cy:95},{cx:274,cy:105},{cx:286,cy:72},{cx:298,cy:85}].map((p,i)=>(
      <circle key={i} cx={p.cx} cy={p.cy} r="4" fill={accent} opacity="0.9"/>
    ))}
    <line x1="18" y1="156" x2="302" y2="156" stroke={accent} strokeWidth="1" opacity="0.2"/>
    {/* ETL pipeline */}
    {['Sources','SSIS','DWH','SSAS','Power BI'].map((l,i)=>(
      <g key={i}>
        <rect x={8+i*62} y={163} width="55" height="20" rx="5"
          fill={i===4?accent:'#F5F1EB'} stroke={accent} strokeWidth="0.9" opacity="0.9"/>
        <text x={35+i*62} y={176} textAnchor="middle" fontSize="6.5"
          fill={i===4?'#F5F1EB':accent} fontFamily="Inter,sans-serif" fontWeight="700">{l}</text>
        {i<4&&<text x={66+i*62} y={176} textAnchor="middle" fontSize="10" fill={accent} opacity="0.4">›</text>}
      </g>
    ))}
  </svg>
)

const IllustrationFullstack = ({ accent }) => (
  <svg viewBox="0 0 320 200" className="w-full h-full" fill="none">
    {/* Browser window */}
    <rect x="10" y="10" width="175" height="135" rx="10" fill="#F5F1EB" stroke={accent} strokeWidth="1.3"/>
    <rect x="10" y="10" width="175" height="26" rx="10" fill={accent} opacity="0.88"/>
    {[26,40,54].map((cx,i)=><circle key={i} cx={cx} cy={23} r="4.5" fill="#F5F1EB" opacity="0.4"/>)}
    <rect x="68" y="17" width="90" height="12" rx="4" fill="#F5F1EB" opacity="0.18"/>
    {/* Chat bubbles */}
    {[{x:22,y:48,w:95,op:0.18},{x:62,y:72,w:105,op:0.28},{x:22,y:96,w:80,op:0.18},{x:62,y:118,w:95,op:0.22}].map((b,i)=>(
      <g key={i}>
        <rect x={b.x} y={b.y} width={b.w} height="18" rx="9" fill={accent} opacity={b.op}/>
        {/* text lines inside bubble */}
        <rect x={b.x+8} y={b.y+6} width={b.w*0.65} height="6" rx="3" fill={accent} opacity="0.3"/>
      </g>
    ))}
    {/* REST API box */}
    <rect x="202" y="38" width="108" height="42" rx="10" fill={accent} opacity="0.92"/>
    <text x="256" y="56" textAnchor="middle" fontSize="9" fill="#F5F1EB" fontFamily="Inter,sans-serif" fontWeight="700">REST API</text>
    <text x="256" y="69" textAnchor="middle" fontSize="7" fill="#F5F1EB" fontFamily="monospace" opacity="0.7">Node.js</text>
    <line x1="185" y1="85" x2="202" y2="65" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5"/>
    {/* MongoDB cylinder */}
    <ellipse cx="256" cy="134" rx="38" ry="11" fill={accent} opacity="0.14" stroke={accent} strokeWidth="1"/>
    <rect x="218" y="118" width="76" height="22" fill={accent} opacity="0.07"/>
    <ellipse cx="256" cy="118" rx="38" ry="11" fill={accent} opacity="0.22" stroke={accent} strokeWidth="1"/>
    <text x="256" y="122" textAnchor="middle" fontSize="8" fill={accent} fontFamily="Inter,sans-serif" fontWeight="700">MongoDB</text>
    <line x1="256" y1="80" x2="256" y2="107" stroke={accent} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.4"/>
    {/* LLM badge */}
    <rect x="202" y="150" width="52" height="22" rx="7" fill={accent} opacity="0.88"/>
    <text x="228" y="164" textAnchor="middle" fontSize="8.5" fill="#F5F1EB" fontFamily="Inter,sans-serif" fontWeight="700">LLM ✦</text>
    {/* Angular badge */}
    <rect x="10" y="155" width="62" height="22" rx="7" fill={accent} opacity="0.14" stroke={accent} strokeWidth="0.8"/>
    <text x="41" y="169" textAnchor="middle" fontSize="8" fill={accent} fontFamily="Inter,sans-serif" fontWeight="700">Angular</text>
  </svg>
)

const IllustrationMobile = ({ accent }) => (
  <svg viewBox="0 0 320 200" className="w-full h-full" fill="none">
    {/* Phone body */}
    <rect x="102" y="8" width="116" height="184" rx="20" fill="#F5F1EB" stroke={accent} strokeWidth="2"/>
    <rect x="108" y="24" width="104" height="152" rx="10" fill={accent} opacity="0.06"/>
    {/* Dynamic island */}
    <rect x="142" y="13" width="36" height="10" rx="5" fill={accent} opacity="0.3"/>
    {/* Screen content */}
    {/* Star rating */}
    {[0,1,2,3,4].map(i=>(
      <text key={i} x={118+i*18} y={62} fontSize="13" fill={i<4?accent:'#D9D0C5'} opacity={i<4?0.8:0.4}>★</text>
    ))}
    {/* Progress bars with labels */}
    {[{w:0.88,l:'Math'},{w:0.72,l:'Science'},{w:0.95,l:'English'},{w:0.60,l:'Arts'}].map((b,i)=>(
      <g key={i}>
        <text x="113" y={82+i*22} fontSize="6.5" fill={accent} fontFamily="Inter,sans-serif" fontWeight="600">{b.l}</text>
        <rect x="140" y={75+i*22} width="72" height="9" rx="4.5" fill={accent} opacity="0.1"/>
        <motion.rect initial={{width:0}} whileInView={{width:72*b.w}} viewport={{once:true}}
          transition={{delay:i*0.12,duration:0.7}} x="140" y={75+i*22} height="9" rx="4.5" fill={accent} opacity="0.65"/>
      </g>
    ))}
    {/* Bottom nav */}
    <rect x="112" y="162" width="96" height="10" rx="5" fill={accent} opacity="0.12"/>
    {[0,1,2,3].map(i=><circle key={i} cx={128+i*22} cy={167} r="3.5" fill={accent} opacity={i===1?0.8:0.3}/>)}
    {/* Firebase badge */}
    <rect x="12" y="72" width="74" height="28" rx="9" fill={accent} opacity="0.92"/>
    <text x="49" y="88" textAnchor="middle" fontSize="9" fill="#F5F1EB" fontFamily="Inter,sans-serif" fontWeight="700">🔥 Firebase</text>
    <line x1="86" y1="86" x2="102" y2="92" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5"/>
    {/* Flutter badge */}
    <rect x="234" y="72" width="74" height="28" rx="9" fill={accent} opacity="0.92"/>
    <text x="271" y="88" textAnchor="middle" fontSize="9" fill="#F5F1EB" fontFamily="Inter,sans-serif" fontWeight="700">Flutter</text>
    <line x1="218" y1="86" x2="234" y2="92" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5"/>
    {/* Dart badge */}
    <rect x="12" y="112" width="74" height="22" rx="7" fill={accent} opacity="0.12" stroke={accent} strokeWidth="0.8"/>
    <text x="49" y="126" textAnchor="middle" fontSize="8" fill={accent} fontFamily="Inter,sans-serif" fontWeight="700">Dart</text>
    <rect x="234" y="112" width="74" height="22" rx="7" fill={accent} opacity="0.12" stroke={accent} strokeWidth="0.8"/>
    <text x="271" y="126" textAnchor="middle" fontSize="8" fill={accent} fontFamily="Inter,sans-serif" fontWeight="700">Firestore</text>
  </svg>
)

const IllustrationML = ({ accent }) => (
  <svg viewBox="0 0 320 200" className="w-full h-full" fill="none">
    {/* connections first (behind nodes) */}
    {[[44,100,118,52],[44,100,118,100],[44,100,118,148],[118,52,196,72],[118,52,196,128],
      [118,100,196,72],[118,100,196,128],[118,148,196,72],[118,148,196,128],
      [196,72,274,100],[196,128,274,100]].map(([x1,y1,x2,y2],i)=>(
      <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeWidth="1.1" opacity="0.18"/>
    ))}
    {/* Input node */}
    <motion.circle initial={{scale:0}} whileInView={{scale:1}} viewport={{once:true}}
      transition={{delay:0}} cx="44" cy="100" r="18" fill="#F5F1EB" stroke={accent} strokeWidth="1.8"/>
    <text x="44" y="104" textAnchor="middle" fontSize="6.5" fill={accent} fontFamily="monospace" fontWeight="700">IN</text>
    {/* Hidden layer */}
    {[52,100,148].map((cy,i)=>(
      <motion.circle key={i} initial={{scale:0}} whileInView={{scale:1}} viewport={{once:true}}
        transition={{delay:0.08+i*0.08}} cx="118" cy={cy} r="14"
        fill={accent} opacity="0.15" stroke={accent} strokeWidth="1.5"/>
    ))}
    {/* Hidden layer 2 */}
    {[72,128].map((cy,i)=>(
      <motion.circle key={i} initial={{scale:0}} whileInView={{scale:1}} viewport={{once:true}}
        transition={{delay:0.28+i*0.08}} cx="196" cy={cy} r="14"
        fill={accent} opacity="0.3" stroke={accent} strokeWidth="1.5"/>
    ))}
    {/* Output node */}
    <motion.circle initial={{scale:0}} whileInView={{scale:1}} viewport={{once:true}}
      transition={{delay:0.48}} cx="274" cy="100" r="18" fill={accent} opacity="0.95"/>
    <text x="274" y="104" textAnchor="middle" fontSize="6.5" fill="#F5F1EB" fontFamily="monospace" fontWeight="700">OUT</text>
    {/* Layer labels */}
    <text x="44" y="128" textAnchor="middle" fontSize="6.5" fill={accent} fontFamily="Inter,sans-serif" opacity="0.6">Input</text>
    <text x="118" y="172" textAnchor="middle" fontSize="6.5" fill={accent} fontFamily="Inter,sans-serif" opacity="0.6">Hidden L1</text>
    <text x="196" y="152" textAnchor="middle" fontSize="6.5" fill={accent} fontFamily="Inter,sans-serif" opacity="0.6">Hidden L2</text>
    <text x="274" y="128" textAnchor="middle" fontSize="6.5" fill={accent} fontFamily="Inter,sans-serif" opacity="0.6">Output</text>
    {/* Top badges */}
    <rect x="6" y="8" width="66" height="22" rx="7" fill={accent} opacity="0.12" stroke={accent} strokeWidth="0.8"/>
    <text x="39" y="22" textAnchor="middle" fontSize="7.5" fill={accent} fontFamily="Inter,sans-serif" fontWeight="700">Python</text>
    <rect x="80" y="8" width="90" height="22" rx="7" fill={accent} opacity="0.9"/>
    <text x="125" y="22" textAnchor="middle" fontSize="7.5" fill="#F5F1EB" fontFamily="Inter,sans-serif" fontWeight="700">Scikit-learn</text>
    <rect x="178" y="8" width="66" height="22" rx="7" fill={accent} opacity="0.12" stroke={accent} strokeWidth="0.8"/>
    <text x="211" y="22" textAnchor="middle" fontSize="7.5" fill={accent} fontFamily="Inter,sans-serif" fontWeight="700">Pandas</text>
    <rect x="252" y="8" width="62" height="22" rx="7" fill={accent} opacity="0.12" stroke={accent} strokeWidth="0.8"/>
    <text x="283" y="22" textAnchor="middle" fontSize="7.5" fill={accent} fontFamily="Inter,sans-serif" fontWeight="700">NumPy</text>
  </svg>
)

const IllustrationSports = ({ accent }) => (
  <svg viewBox="0 0 320 200" className="w-full h-full" fill="none">
    {/* .NET app window */}
    <rect x="8" y="8" width="195" height="140" rx="12" fill="#F5F1EB" stroke={accent} strokeWidth="1.3"/>
    <rect x="8" y="8" width="195" height="30" rx="12" fill={accent} opacity="0.88"/>
    <circle cx="24" cy="23" r="4.5" fill="#F5F1EB" opacity="0.4"/>
    <circle cx="38" cy="23" r="4.5" fill="#F5F1EB" opacity="0.3"/>
    <circle cx="52" cy="23" r="4.5" fill="#F5F1EB" opacity="0.2"/>
    <text x="110" y="27" textAnchor="middle" fontSize="9" fill="#F5F1EB" fontFamily="Inter,sans-serif" fontWeight="700">RaceConnect</text>
    {/* Race list rows */}
    {[
      { label: 'Marathon 42K', status: 'Active', w: 80 },
      { label: '10K City Run',  status: 'Open',   w: 60 },
      { label: 'Trail 25K',     status: 'Draft',  w: 45 },
      { label: 'Kids 2K',       status: 'Active', w: 70 },
    ].map((r, i) => (
      <g key={i}>
        <rect x="16" y={48 + i * 22} width="178" height="17" rx="4"
          fill={accent} opacity={i % 2 === 0 ? 0.07 : 0.04}/>
        <text x="22" y={60 + i * 22} fontSize="8" fill={accent}
          fontFamily="Inter,sans-serif" fontWeight="600">{r.label}</text>
        <rect x={150} y={50 + i * 22} width={r.w * 0.5} height="13" rx="3"
          fill={accent} opacity={r.status === 'Active' ? 0.7 : 0.25}/>
        <text x={175} y={60 + i * 22} textAnchor="middle" fontSize="6.5"
          fill="#F5F1EB" fontFamily="Inter,sans-serif" fontWeight="700"
          opacity={r.status === 'Active' ? 1 : 0.6}>{r.status}</text>
      </g>
    ))}
    {/* Participant count card */}
    <rect x="215" y="8" width="97" height="60" rx="12" fill={accent} opacity="0.9"/>
    <text x="263" y="34" textAnchor="middle" fontSize="22" fill="#F5F1EB"
      fontFamily="Inter,sans-serif" fontWeight="800">248</text>
    <text x="263" y="52" textAnchor="middle" fontSize="8" fill="#F5F1EB"
      fontFamily="Inter,sans-serif" opacity="0.7">Participants</text>
    {/* Results podium */}
    <rect x="215" y="80" width="97" height="68" rx="12" fill="#F5F1EB" stroke={accent} strokeWidth="1.2"/>
    <text x="263" y="98" textAnchor="middle" fontSize="8" fill={accent}
      fontFamily="Inter,sans-serif" fontWeight="700">RANKING</text>
    {['#1  Racer A  2:58', '#2  Racer B  3:04', '#3  Racer C  3:11'].map((t, i) => (
      <text key={i} x="223" y={112 + i * 13} fontSize="7.5" fill={accent}
        fontFamily="monospace" opacity={1 - i * 0.2}>{t}</text>
    ))}
    {/* Tech badges */}
    <rect x="8" y="158" width="46" height="22" rx="7" fill={accent} opacity="0.9"/>
    <text x="31" y="172" textAnchor="middle" fontSize="8" fill="#F5F1EB"
      fontFamily="Inter,sans-serif" fontWeight="700">C#</text>
    <rect x="62" y="158" width="52" height="22" rx="7" fill={accent} opacity="0.6"/>
    <text x="88" y="172" textAnchor="middle" fontSize="8" fill="#F5F1EB"
      fontFamily="Inter,sans-serif" fontWeight="700">.NET</text>
    <rect x="122" y="158" width="80" height="22" rx="7" fill={accent} opacity="0.14"
      stroke={accent} strokeWidth="0.8"/>
    <text x="162" y="172" textAnchor="middle" fontSize="7.5" fill={accent}
      fontFamily="Inter,sans-serif" fontWeight="600">OOP Architecture</text>
  </svg>
)

const illustrations = {
  1: IllustrationMicroservices,
  2: IllustrationBI,
  3: IllustrationFullstack,
  4: IllustrationMobile,
  5: IllustrationML,
  6: IllustrationSports,
}

/* ─── data enrichment ─────────────────────────────────────── */
const enriched = [
  {
    ...projects[0],
    number: '01',
    category: 'SOFTWARE ENGINEERING',
    challenge: 'Managing repair requests across multiple service centres was fragmented — no unified view of technician workload, service status or inter-service communication.',
    solution: 'A microservices platform where each service (intake, dispatch, tracking, billing) runs independently and communicates via SOAP and gRPC, all orchestrated in Docker containers.',
    highlights: [
      'Independent microservices with gRPC inter-service calls',
      'SOAP endpoints for legacy system integration',
      'Dockerised deployment for portability and scaling',
      'Centralised repair lifecycle tracking dashboard',
    ],
    flow: ['Client', 'API Gateway', 'gRPC/SOAP', 'Microservices', 'Docker', 'DB'],
  },
  {
    ...projects[1],
    number: '02',
    category: 'BUSINESS INTELLIGENCE',
    challenge: 'IT employment data was scattered across multiple sources with no structured way to analyse trends, demand patterns or skill gaps for decision-makers.',
    solution: 'A complete BI pipeline — SSIS ETL to extract and clean raw data, a star-schema data warehouse, SSAS OLAP cubes for multidimensional analysis, and Power BI dashboards.',
    highlights: [
      'Star-schema data warehouse designed for OLAP queries',
      'Automated ETL pipeline with SSIS transformations',
      'SSAS cube for slicing by region, role and time period',
      'Interactive Power BI dashboard with drill-through',
    ],
    flow: ['Sources', 'SSIS ETL', 'Data Warehouse', 'SSAS OLAP', 'Power BI'],
  },
  {
    ...projects[2],
    number: '03',
    category: 'FULL STACK · AI',
    challenge: 'Well-being support platforms often feel generic. Users need personalized guidance and a space that adapts to their emotional state through natural conversation.',
    solution: 'A full-stack Angular + Node.js platform with an LLM-powered conversational layer, backed by MongoDB for flexible document storage and a REST API architecture.',
    highlights: [
      'LLM-powered chat for personalized well-being guidance',
      'Angular frontend with reactive state management',
      'Node.js REST API with MongoDB document store',
      'Role-based access for users and care professionals',
    ],
    flow: ['User', 'Angular UI', 'REST API', 'Node.js', 'LLM', 'MongoDB'],
  },
  {
    ...projects[3],
    number: '04',
    category: 'MOBILE',
    challenge: 'Children need learning experiences that feel like play. Existing apps lacked real-time progress sync and meaningful gamification that keeps kids engaged.',
    solution: 'A Flutter cross-platform app with Firebase real-time sync, gamified lesson modules, and progress analytics accessible to both children and parents.',
    highlights: [
      'Cross-platform Flutter app for iOS and Android',
      'Firebase real-time database for instant progress sync',
      'Gamified lessons with points, levels, and rewards',
      'Parent dashboard for monitoring learning progress',
    ],
    flow: ['Child', 'Flutter App', 'Firebase Auth', 'Firestore', 'Analytics'],
  },
  {
    ...projects[4],
    number: '05',
    category: 'MACHINE LEARNING',
    challenge: 'Insurance companies rely on manual risk assessment. Predicting which home insurance contracts are likely to generate claims improves underwriting decisions significantly.',
    solution: 'A supervised ML pipeline — data cleaning with Pandas, exploratory analysis, feature engineering, training and comparing multiple classifiers, then evaluating with appropriate metrics.',
    highlights: [
      'Exploratory data analysis and feature engineering',
      'Comparison of multiple classification algorithms',
      'Evaluation with precision, recall, F1 and ROC-AUC',
      'Feature importance analysis for interpretability',
    ],
    flow: ['Raw Data', 'Cleaning', 'Features', 'Models', 'Evaluation'],
  },
  {
    ...projects[5],
    number: '06',
    category: 'FULL STACK',
    challenge: 'Organising marathons manually leads to registration errors, scheduling conflicts and no central view of participants, routes or race results.',
    solution: 'A .NET desktop application handling event creation, participant registration, race scheduling and results tracking, built entirely in C# with a clean layered architecture.',
    highlights: [
      'Marathon event creation and participant registration',
      'Race scheduling and route management',
      'Results tracking and ranking system',
      'Clean C# layered architecture with .NET',
    ],
    flow: ['Organiser', '.NET App', 'C# Logic', 'Data Layer', 'Reports'],
  },
]

const ACCENTS = ['#183B2E', '#345747', '#183B2E', '#345747', '#183B2E', '#345747']

/* ─── Flow strip ──────────────────────────────────────────── */
function FlowStrip({ flow, accent }) {
  return (
    <div className="flex items-center flex-wrap gap-1 mt-4">
      {flow.map((step, i) => (
        <div key={step} className="flex items-center gap-1">
          <span
            className="px-2.5 py-1 rounded-full text-[11px] font-medium border"
            style={{ color: accent, borderColor: accent + '35', backgroundColor: accent + '0F' }}
          >
            {step}
          </span>
          {i < flow.length - 1 && (
            <ChevronRight size={11} style={{ color: '#AAB6A5' }} className="opacity-70" />
          )}
        </div>
      ))}
    </div>
  )
}

/* ─── Inline expand project row ──────────────────────────── */
function ProjectRow({ project, index }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const accent = ACCENTS[index % ACCENTS.length]
  const Illustration = illustrations[project.id]
  const { t } = useLang()
  const p = t.projects

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="border-b"
      style={{ borderColor: '#D9D0C5' }}
    >
      {/* ── Collapsed row ── */}
      <motion.button
        onClick={() => setOpen(v => !v)}
        className="w-full text-left group py-7 focus:outline-none"
        whileHover="hovered"
      >
        <div className="flex items-center gap-6 md:gap-10">
          {/* Number */}
          <motion.span
            className="font-serif font-bold leading-none select-none flex-shrink-0"
            style={{ color: accent, fontSize: 'clamp(3rem,6vw,5rem)' }}
            initial={{ opacity: 0.14 }}
            variants={{ hovered: { opacity: 0.85 } }}
            animate={{ opacity: open ? 0.85 : 0.14 }}
            transition={{ duration: 0.25 }}
          >
            {project.number}
          </motion.span>

          <div className="flex-1">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.22em] uppercase mb-1.5"
                  style={{ color: '#AAB6A5' }}>
                  {project.category}
                </p>
                <h3 className="font-serif text-xl md:text-2xl font-bold text-[#183B2E] leading-tight group-hover:text-[#345747] transition-colors">
                  {project.title}
                  <span className="ml-2 font-sans text-sm font-normal text-[#AAB6A5]">
                    — {project.subtitle}
                  </span>
                </h3>
              </div>
              <motion.div
                className="flex-shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center"
                style={{ borderColor: accent + '50' }}
                animate={{
                  rotate: open ? 90 : 0,
                  backgroundColor: open ? accent : 'transparent',
                  borderColor: open ? accent : accent + '50',
                }}
                transition={{ duration: 0.3 }}
              >
                <ArrowRight size={15} style={{ color: open ? '#F5F1EB' : accent }} />
              </motion.div>
            </div>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 mt-3">
              {project.technologies.map((tech, i) => (
                <motion.span key={tech}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.06 + i * 0.04 + 0.2 }}
                  whileHover={{ scale: 1.08, backgroundColor: accent, color: '#F5F1EB' }}
                  className="px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-default"
                  style={{ color: accent, backgroundColor: accent + '12', border: `1px solid ${accent}28` }}>
                  {tech}
                </motion.span>
              ))}
              <span className="ml-auto text-xs self-center font-mono" style={{ color: '#AAB6A5' }}>
                {project.year}
              </span>
            </div>
          </div>
        </div>
      </motion.button>

      {/* ── Expanded detail ── */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="detail"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-10 pl-0 md:pl-24">
              <div className="grid md:grid-cols-[1fr_1.1fr] gap-8 items-start">

                {/* Text */}
                <div className="space-y-5">
                  {[
                    { label: p.challenge, text: project.challenge },
                    { label: p.solution,  text: project.solution },
                  ].map((item, i) => (
                    <motion.div key={i}
                      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}>
                      <p className="text-[10px] font-bold tracking-[0.25em] uppercase mb-2"
                        style={{ color: accent }}>{item.label}</p>
                      <p className="text-sm leading-relaxed text-[#242824]/68">{item.text}</p>
                    </motion.div>
                  ))}

                  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16 }}>
                    <p className="text-[10px] font-bold tracking-[0.25em] uppercase mb-3"
                      style={{ color: accent }}>{p.features}</p>
                    <ul className="space-y-2">
                      {project.highlights.map((h, i) => (
                        <motion.li key={i}
                          initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + i * 0.07 }}
                          className="flex items-start gap-2 text-sm text-[#242824]/68">
                          <span className="w-1.5 h-1.5 rounded-full mt-[5px] flex-shrink-0"
                            style={{ backgroundColor: accent }}/>
                          {h}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>

                  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.24 }}>
                    <p className="text-[10px] font-bold tracking-[0.25em] uppercase mb-2"
                      style={{ color: accent }}>{p.flow}</p>
                    <FlowStrip flow={project.flow} accent={accent} />
                  </motion.div>
                </div>

                {/* Illustration */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="rounded-2xl overflow-hidden border p-6 flex items-center justify-center min-h-[200px]"
                  style={{ borderColor: accent + '20', backgroundColor: accent + '05' }}>
                  {Illustration && <Illustration accent={accent} />}
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}

/* ─── Section ─────────────────────────────────────────────── */
export default function Projects() {
  const { t } = useLang()
  const p = t.projects
  return (
    <section id="projects" className="bg-[#F5F1EB]" style={{ paddingTop: '6rem', paddingBottom: '6rem' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#183B2E]" />
              <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#183B2E]">
                {p.label}
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#183B2E] leading-tight">
              {p.title.split('\n').map((l, i) => <span key={i}>{l}{i === 0 && <br />}</span>)}
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[#242824]/50 max-w-sm text-sm leading-relaxed md:text-right"
          >
            {p.subtitle}
          </motion.p>
        </div>

        {/* Project rows */}
        <div>
          {enriched.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

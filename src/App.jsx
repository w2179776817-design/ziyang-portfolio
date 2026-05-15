import React, { useCallback, useEffect, useRef, useState, useMemo } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import * as THREE from 'three';
import { ArrowUpRight, Upload, X } from 'lucide-react';

const AUTHOR_INFO = {
  name: '魏子杨',
  firstName: 'ZIYANG',
  lastName: 'WEI',
  title: '视觉导演 & 光影诗人',
  location: '中国 · 福建',
  tagline: '全栈视觉与商业架构师。精通光影摄影、非线性剪辑与 Vibe 创意编程；深谙视频投流、直播场控与企管 SOP 搭建，实现从极致美学到商业变现的全链路闭环。',
  philosophy: '我不记录现实。我用光影重新雕刻它。每一帧画面都是对复古美学的偏执追求与情绪的精准控局。',
};

const WORKS = [
  { id: '01', title: 'TOKYO_STROLL', category: '人像写真', year: '1999', image: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=1600' },
  { id: '02', title: 'HARAJUKU_GIRL', category: '时尚街拍', year: '2000', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=1600' },
  { id: '03', title: 'CITY_LIGHTS', category: '胶片记录', year: '2001', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=1600' },
  { id: '04', title: 'RETRO_YOUTH', category: '偶像纪实', year: '2002', image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=1600' },
];

const CORE_INSIGHTS = [
  { id: 'SYS_CAM', name: '摄影把控 / 光影雕刻', desc: '光影解构专家。无论是高奢商业大片还是千禧胶片情绪写真，皆能精准拿捏每一帧画面的绝对质感。' },
  { id: 'SYS_CUT', name: '视听剪辑 / 非线性叙事', desc: '视听律动把控者。精通非线性叙事，将碎片化素材重塑为极具呼吸感与情绪张力的视觉引擎。' },
  { id: 'SYS_WEB', name: 'VIBE_CODING / 创意前端', desc: '代码美学工程师。利用前沿 AI 编程工具，将复古灵感转化为兼具丝滑交互与沉浸感的数字网页。' },
  { id: 'SYS_ROI', name: '视频号投流 / 流量转化', desc: '全域流量操盘手。精准洞察公域流量密码，具备从素材起量测试到全链路 ROI 爆发的实战经验。' },
  { id: 'SYS_LIV', name: '直播中控 / 场控引擎', desc: '高压场控中枢。深刻理解直播间宏观节奏流、场景搭建、机位排布与后台实时数据博弈。' },
  { id: 'SYS_SOP', name: '企业管理 / SOP 搭建', desc: '混乱终结者。擅长将非标的创意工作流提炼并固化，转化为高效、稳定、可复制的企业级流水线。' },
  { id: 'SYS_IDEA', name: '创意脑暴 / 原生发电机', desc: '天赋型点子输出机。极其擅长打破定式，将天马行空的灵感精准降维，落地为极具商业价值的方案。' }
];

const SKILL_MODULES = [
  { id: 'sk_cam', type: 'camera', name: '光影摄影.EXE', title: '光影解构专家', desc: '无论是高奢商业大片还是千禧胶片情绪写真，皆能精准拿捏每一帧画面的绝对质感。' },
  { id: 'sk_film', type: 'film', name: '非线剪辑.SYS', title: '视听律动把控者', desc: '精通非线性叙事，将碎片化素材重塑为极具呼吸感与情绪张力的视觉引擎。' },
  { id: 'sk_pal', type: 'palette', name: '电影调色.DAT', title: '色彩科学重塑', desc: '达芬奇节点级工业调色，精准控制复古胶片颗粒与高奢品牌视觉基调。' },
  { id: 'sk_wand', type: 'wand', name: 'AIGC架构.CMD', title: '提示词架构师', desc: '深度驾驭大模型，将其作为突破创意边界的第二大脑，极致精准控制生成结果。' },
  { id: 'sk_comp', type: 'computer', name: '创意前端.HTML', title: '代码美学工程', desc: '全栈落地，利用前沿 Vibe Coding 工具，将复古灵感转化为丝滑交互的数字网页。' },
  { id: 'sk_cube', type: 'cube', name: '空间演算.DLL', title: 'WebGL 空间叙事', desc: '在二维网页中构筑打破物理规则的三维视觉画廊与高审美交互式空间。' },
  { id: 'sk_disk', type: 'disk', name: '流量转化.BAT', title: '全域流量操盘', desc: '精准洞察公域流量密码，深谙视频号投流与直播中控策略，实现美学到变现的闭环。' },
  { id: 'sk_dir', type: 'folder', name: '全案统筹.DIR', title: '企业 SOP 搭建', desc: '混乱终结者。极具创意脑暴能力，并能将创意策划降维落地为稳定可复制的流水线。' }
];

// 深度重构的虚拟文件系统数据
const EXPERIENCE = [
  {
    period: '2024.12 - 至今', title: '摄影作品', role: '视觉主理人',
    description: '创立个人独立视觉厂牌。承接商业摄影、复古视觉全案包装。将千禧美学与现代技术结合，重塑数字时代的品牌质感。',
    tags: ['商业摄影', '胶片色彩科学', '光影雕刻'],
    files: [
      { id: 'p1', title: 'TOKYO_VIBE.JPG', type: 'image', src: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=800', desc: '千禧年代原宿街头纪实' },
      { id: 'p2', title: 'NEON_LIGHTS.JPG', type: 'image', src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800', desc: '赛博朋克夜景光影解构' },
      { id: 'p3', title: 'PORTRAIT_01.JPG', type: 'image', src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=800', desc: '高奢感棚拍人物写真' }
    ]
  },
  {
    period: '2023.05 - 2023.12', title: '剪辑作品', role: 'TVC 视觉总监',
    description: '掌机顶级品牌季度大片并负责全流程后期剪辑。精通非线性叙事，将碎片化素材重塑为极具呼吸感与情绪张力的视觉引擎。',
    tags: ['非线剪辑', '视听律动', '情绪张力'],
    files: [
      { id: 'v1', title: 'COMMERCIAL_TVC.MP4', type: 'video', src: 'https://www.w3schools.com/html/mov_bbb.mp4', desc: '年度品牌视觉宣传片' },
      { id: 'v2', title: 'MOOD_FILM.MP4', type: 'video', src: 'https://www.w3schools.com/html/mov_bbb.mp4', desc: '独立音乐MV剪辑' }
    ]
  },
  {
    period: '2021.05 - 2022.08', title: '编程案例', role: '创意前端开发',
    description: '探索代码与审美的完美交集。将枯燥的前端语言转化为浪漫的光影魔法，通过 DOM-to-WebGL 技术打破网页的二维平面桎梏，注入灵魂动效。',
    tags: ['Creative Coding', 'Three.js / WebGL', '前端架构'],
    files: [
      { id: 'c1', title: 'WEBGL_ENGINE.JS', type: 'code', content: `import * as THREE from 'three';\n\n// 初始化粒子液态透镜引擎\nconst initLiquidLens = () => {\n  const scene = new THREE.Scene();\n  const camera = new THREE.PerspectiveCamera(35, w/h, 0.1, 100);\n  \n  const glassMaterial = new THREE.MeshPhysicalMaterial({\n    transmission: 0.9, \n    roughness: 0.2, \n    ior: 1.2\n  });\n  \n  // TODO: 注入法线贴图扰动\n};\ninitLiquidLens();` },
      { id: 'c2', title: 'MOTION_SYS.CSS', type: 'code', content: `/* 阻尼动画系统 */\n.win95-window {\n  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n@keyframes glitch {\n  0% { transform: translate(0) }\n  20% { transform: translate(-2px, 2px) }\n  40% { transform: translate(-2px, -2px) }\n}` }
    ]
  },
  {
    period: '2023.05 - 至今', title: '投流案例', role: '全域流量操盘手',
    description: '主导公域流量投放与转化链路。精准洞察公域流量密码，具备从素材起量测试到全链路 ROI 爆发的实战经验，重新定义复古营销。',
    tags: ['视频号投流', '流量转化', '全链路操盘'],
    files: [
      { id: 'r1', title: 'Q3_ROI_REPORT.XLS', type: 'doc', content: `DATE       | SPEND (¥) | IMPRESSIONS | ROI  | STATUS\n------------------------------------------------------\n2023-08-01 | 5,000.00  | 120,500     | 2.5  | NORMAL\n2023-08-05 | 12,000.00 | 450,200     | 4.2  | SCALING\n2023-08-10 | 25,000.00 | 1,100,000   | 5.8  | PEAK\n------------------------------------------------------\n>> 总结：核心定向人群包跑量极其稳定，建议次月扩大 30% 预算。` },
      { id: 'r2', title: 'TARGET_MODEL.BAT', type: 'code', content: `> INITIALIZING TRAFFIC MODEL...\n> LOADING AUDIENCE_A (18-25, Y2K_LOVERS)\n> RUNNING A/B TEST FOR CREATIVE_SET_1...\n\n[SUCCESS] CTR: 4.8% -> EXCEEDS INDUSTRY STANDARD\n[SUCCESS] CVR: 2.1% -> PROFITABLE` }
    ]
  },
  {
    period: '2022.09 - 2023.04', title: '管理案例', role: '企业 SOP 架构师',
    description: '主导全流程内容策划与团队管理架构重构。擅长将非标的创意工作流提炼并固化，转化为高效、稳定、可复制的企业级流水线。',
    tags: ['企业管理', 'SOP 搭建', '团队协作'],
    files: [
      { id: 's1', title: 'VISUAL_DEPT_SOP.DOC', type: 'doc', content: `【视觉部标准工作流 V2.0】\n\n阶段 1：需求对齐 (Day 1)\n- 核心动作：明确商业目标、预算红线与对标参考。\n\n阶段 2：情绪板输出 (Day 2)\n- 核心动作：输出 Moodboard，锁定色彩科学与运镜节奏。\n\n阶段 3：现场执行 (Day 3-4)\n- 核心动作：灯光场控、演员调度、DIT 数据安全备份。\n\n阶段 4：非线剪辑 (Day 5-6)\n- 核心动作：粗剪结构 -> 精剪卡点 -> 达芬奇套件调色。\n\n阶段 5：Review & 交付 (Day 7)\n- 核心动作：内审导出，生成多尺寸投放素材。` }
    ]
  },
  {
    period: '2024.01 - 2024.11', title: 'AI实操案例', role: '全栈视觉架构师',
    description: '将 AI 视为第二生产系统。构建「文本-图像-视频」的工业级跨模态生成链路，深度理解提示词与大模型差异，实现降维打击的内容产出效率。',
    tags: ['AIGC 工作流', '提示词架构', '跨模态叙事'],
    files: [
      { id: 'a1', title: 'PROMPT_MATRIX.TXT', type: 'doc', content: `[MASTER PROMPT SETUP]\n\nSUBJECT: 1990s anime style, tokyo street at night, lone wanderer.\nLIGHTING: neon lights, glowing, rim lighting, cinematic.\nAESTHETIC: lo-fi, vaporwave, highly detailed, 8k.\nPARAMS: --ar 16:9 --v 6.0 --style raw --c 5\n\n>> INJECTING TO MIDJOURNEY ENGINE...` },
      { id: 'a2', title: 'GENERATED_OUT.PNG', type: 'image', src: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800', desc: '基于提示词生成的复古概念图' },
      { id: 'a3', title: 'COMFY_NODES.JSON', type: 'code', content: `{\n  "node_1": "KSampler",\n  "seed": 84729104,\n  "steps": 30,\n  "cfg": 7.5,\n  "sampler_name": "euler_a",\n  "scheduler": "karras",\n  "latent_image": "Latent_Input_01",\n  "status": "RENDER_COMPLETE"\n}` }
    ]
  }
];

const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@200;300;400;500;600&family=DotGothic16&display=swap');
  
  :root { 
    --bg: #fdfbfd; 
    --fg: #1a1a1a; 
    --accent: #ff69b4; 
    --cyan: #87ceeb; 
  }
  
  html, body { 
    margin: 0; padding: 0; 
    overflow-x: hidden; 
    cursor: none; 
    color: var(--fg); 
    background-color: var(--bg); 
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif; 
    -webkit-font-smoothing: antialiased; 
    -moz-osx-font-smoothing: grayscale; 
  }
  
  * { box-sizing: border-box; }
  ::-webkit-scrollbar { display: none; }
  
  .font-serif { font-family: 'Cormorant Garamond', serif; }
  .pixel-font { font-family: 'DotGothic16', monospace, 'SimSun'; letter-spacing: 0.1em; }
  
  button, a { -webkit-tap-highlight-color: transparent; }
  @media (hover: none), (pointer: coarse) { html, body, * { cursor: auto !important; } }
  
  .y2k-bg {
    background-color: var(--bg);
    background-image: 
      linear-gradient(rgba(255, 105, 180, 0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 105, 180, 0.08) 1px, transparent 1px);
    background-size: 32px 32px;
    background-position: center center;
  }

  /* Pure Windows 95 UI Styles */
  .win95-outset {
    background: #dfdfdf;
    border-top: 2px solid #ffffff;
    border-left: 2px solid #ffffff;
    border-right: 2px solid #000000;
    border-bottom: 2px solid #000000;
    box-shadow: inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf;
  }
  .win95-inset {
    background: #ffffff;
    border-top: 2px solid #808080;
    border-left: 2px solid #808080;
    border-right: 2px solid #ffffff;
    border-bottom: 2px solid #ffffff;
    box-shadow: inset 1px 1px 0 #000000, inset -1px -1px 0 #dfdfdf;
  }
  .win95-button {
    background: #dfdfdf;
    border-top: 2px solid #ffffff;
    border-left: 2px solid #ffffff;
    border-right: 2px solid #000000;
    border-bottom: 2px solid #000000;
    cursor: none;
    box-shadow: inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf;
  }
  .win95-button:active, .win95-button.active {
    border-top: 2px solid #000000;
    border-left: 2px solid #000000;
    border-right: 2px solid #ffffff;
    border-bottom: 2px solid #ffffff;
    box-shadow: inset 1px 1px 0 #808080, inset -1px -1px 0 #dfdfdf;
    padding-top: 2px;
    padding-left: 2px;
  }
  .win95-titlebar {
    background: linear-gradient(90deg, #000080, #1084d0);
    color: white;
  }

  @keyframes auraFlow { 0% { transform: translate(0, 0) scale(1); opacity: 0.3; } 33% { transform: translate(5%, -5%) scale(1.1); opacity: 0.5; } 66% { transform: translate(-5%, 5%) scale(0.9); opacity: 0.4; } 100% { transform: translate(0, 0) scale(1); opacity: 0.3; } }
  .ambient-aura { position: absolute; border-radius: 9999px; filter: blur(120px); pointer-events: none; z-index: 0; animation: auraFlow 15s ease-in-out infinite; mix-blend-mode: multiply; }
  
  @keyframes fakeProgress { 0% { width: 0%; } 100% { width: 100%; } }
  .fake-progress { animation: fakeProgress 15s linear infinite; }
`;

const GlobalStyles = () => <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />;
const isBrowser = () => typeof window !== 'undefined' && typeof document !== 'undefined';

const loadScriptOnce = (id, src, isReady, timeout = 15000) => new Promise((resolve, reject) => {
  if (!isBrowser()) return resolve();
  try { if (isReady?.()) return resolve(); } catch {}
  let script = document.getElementById(id);
  if (!script) { script = document.createElement('script'); script.id = id; script.src = src; script.async = true; script.defer = true; document.body.appendChild(script); }
  if (script.dataset.loaded === 'true') return resolve();
  let settled = false; let timeoutId;
  const done = () => { if (settled) return; settled = true; script.dataset.loaded = 'true'; clearTimeout(timeoutId); resolve(); };
  const fail = () => { if (settled) return; settled = true; clearTimeout(timeoutId); reject(new Error(`Failed to load script: ${src}`)); };
  script.addEventListener('load', done, { once: true }); script.addEventListener('error', fail, { once: true });
  timeoutId = window.setTimeout(fail, timeout);
});

// --- Retro Pixel Elements ---
const PixelComputer = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <path d="M6 6h36v26H6z" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M8 8h32v22H8z" fill="#fdfbfd" />
    <path d="M10 10h28v16H10z" fill="#e5e7eb" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M12 12h24v12H12z" fill="#87ceeb" opacity="0.4" />
    <path d="M18 16h2v2h-2zM28 16h2v2h-2z" fill="#1a1a1a" />
    <path d="M22 20h4v2h-4z" fill="#ff69b4" />
    <path d="M30 34h8v2h-8z" fill="#1a1a1a" />
    <path d="M26 34h2v2h-2z" fill="#ff69b4" />
    <path d="M20 32h8v4h-8z" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M10 36h28v4H10z" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M12 38h24v2H12z" fill="#ffb6c1" />
  </svg>
);

const PixelDisk = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <path d="M4 4h20v4h4v20H4z" fill="#ffb6c1" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M24 4h4v4h-4z" fill="#1a1a1a" />
    <path d="M10 4h12v8H10z" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M18 6h2v4h-2z" fill="#1a1a1a" />
    <path d="M8 20h16v8H8z" fill="#e5e7eb" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M12 22h4v4h-4z" fill="#1a1a1a" />
  </svg>
);

const PixelFolder = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <path d="M2 6h10v4h16v16H2z" fill="#ffb6c1" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M4 14h26v10H4z" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M8 18h18v2H8z" fill="#87ceeb" />
  </svg>
);

const PixelCamera = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <path d="M6 10h20v16H6z" fill="#dfdfdf" stroke="#1a1a1a" strokeWidth="2"/>
    <path d="M10 6h12v4H10z" fill="#1a1a1a" />
    <path d="M16 22a4 4 0 100-8 4 4 0 000 8z" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2"/>
    <path d="M16 20a2 2 0 100-4 2 2 0 000 4z" fill="#87ceeb" />
    <path d="M8 12h4v2H8z" fill="#ff69b4" />
  </svg>
);

const PixelFilm = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <path d="M6 6h20v20H6z" fill="#1a1a1a" />
    <path d="M10 6h12v20H10z" fill="#ffb6c1" />
    <path d="M6 8h2v2H6zM6 14h2v2H6zM6 20h2v2H6zM24 8h2v2h-2zM24 14h2v2h-2zM24 20h2v2h-2z" fill="#ffffff" />
    <path d="M12 10h8v12h-8z" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2"/>
  </svg>
);

const PixelPalette = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <path d="M6 6h20v20H6z" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M10 10h4v4h-4z" fill="#ff1493" />
    <path d="M18 10h4v4h-4z" fill="#00ffff" />
    <path d="M10 18h4v4h-4z" fill="#ffb6c1" />
    <path d="M18 18h4v4h-4z" fill="#1a1a1a" />
  </svg>
);

const PixelCube = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <path d="M16 6L6 12v8l10 6 10-6v-8L16 6z" fill="#dfdfdf" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M16 16L6 12m10 4l10-4m-10 4v10" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M16 6l-10 6 10 4 10-4-10-6z" fill="#ffffff" />
    <path d="M6 12v8l10 6V16L6 12z" fill="#ffb6c1" />
    <path d="M26 12v8l-10 6V16l10-4z" fill="#87ceeb" />
  </svg>
);

const PixelMagicWand = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <path d="M8 24l12-12 4 4-12 12-4-4z" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M20 10h2v2h-2zM24 6h2v2h-2zM28 10h2v2h-2z" fill="#ff69b4" />
    <path d="M24 14h2v2h-2z" fill="#87ceeb" />
    <path d="M22 8h4v4h-4z" fill="#ffb6c1" />
  </svg>
);

const PixelTerminal = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <path d="M4 6h24v20H4z" fill="#1a1a1a" stroke="#dfdfdf" strokeWidth="2" />
    <path d="M4 6h24v6H4z" fill="#87ceeb" stroke="#1a1a1a" strokeWidth="2" />
    <path d="M8 16h2v2H8zM12 18h2v2h-2zM8 20h2v2H8z" fill="#ffffff" />
    <path d="M16 20h4v2h-4z" fill="#ff69b4" />
  </svg>
);

const Win95Logo = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <path d="M4 16l10-2v14H4V16z" fill="#ff69b4" />
    <path d="M16 14l12-2v16H16V14z" fill="#87ceeb" />
    <path d="M4 4l10-2v12H4V4z" fill="#dfdfdf" />
    <path d="M16 2l12-2v12H16V2z" fill="#1a1a1a" />
  </svg>
);

// 新增：文件格式图标
const FileIconDoc = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <path d="M6 4h14l6 6v18H6V4z" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2"/>
    <path d="M20 4v6h6" stroke="#1a1a1a" strokeWidth="2"/>
    <path d="M10 14h12M10 18h12M10 22h8" stroke="#1a1a1a" strokeWidth="2"/>
  </svg>
);

const FileIconImage = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <path d="M6 6h20v20H6z" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2"/>
    <path d="M6 26l8-8 4 4 8-10v14H6z" fill="#87ceeb"/>
    <path d="M12 14a2 2 0 100-4 2 2 0 000 4z" fill="#ff69b4"/>
  </svg>
);

// --- Windows 95 Pure UI Components ---
const Win95Window = ({ title, children, className = '', onMouseDown, onClose }) => (
  <div onMouseDown={onMouseDown} className={`win95-outset p-[2px] flex flex-col pointer-events-auto shadow-[4px_4px_0px_rgba(0,0,0,0.15)] ${className}`}>
    <div className="win95-titlebar p-1 px-2 flex justify-between items-center h-7 cursor-grab active:cursor-grabbing drag-handle">
      <div className="flex items-center gap-2 pointer-events-none">
        <span className="pixel-font font-bold tracking-widest text-sm text-white drop-shadow-[1px_1px_0px_#1a1a1a]">{title}</span>
      </div>
      <div className="flex gap-1 h-full pointer-events-auto">
        <button className="win95-button w-5 h-full flex items-center justify-center text-gray-900 pb-1">_</button>
        <button className="win95-button w-5 h-full flex items-center justify-center text-gray-900 pb-1">□</button>
        <button 
          onClick={(e) => { if(onClose) { e.stopPropagation(); onClose(); } }} 
          className="win95-button w-5 h-full flex items-center justify-center text-gray-900 font-bold pb-1 hover:bg-[#dfdfdf] hover-target cursor-none"
        >
          ×
        </button>
      </div>
    </div>
    <div className="bg-[#dfdfdf] flex-1 flex flex-col">
      {children}
    </div>
  </div>
);

// --- Taskbar Component ---
const Taskbar = () => {
  const [time, setTime] = useState('');
  const [startMenuOpen, setStartOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (event, target) => { 
    event.preventDefault(); 
    setStartOpen(false);
    if (!isBrowser()) return; 
    if (window.lenis?.scrollTo) { window.lenis.scrollTo(target); return; } 
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' }); 
  };

  const navLinks = [
    { label: '视觉哲学.TXT', target: '#about' },
    { label: '关于与技能.SYS', target: '#profile' },
    { label: '3D灵感画廊.EXE', target: '#engine' },
    { label: '我的作品集.LOG', target: '#resume' },
    { label: '联系方式.BAT', target: '#contact' },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full h-11 bg-[#dfdfdf] win95-outset border-b-0 border-r-0 border-l-0 flex items-center justify-between p-1 z-[200000] pointer-events-auto">
      <div className="relative h-full">
        <button 
          onClick={() => setStartOpen(!startMenuOpen)}
          className={`h-full px-2 flex items-center gap-2 win95-button hover-target ${startMenuOpen ? 'active' : ''}`}
        >
          <Win95Logo className="w-5 h-5" />
          <span className="pixel-font font-bold text-sm text-gray-900 tracking-widest mt-0.5">开始</span>
        </button>
        
        <AnimatePresence>
          {startMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.1 }}
              className="absolute bottom-full left-0 mb-1 w-56 win95-outset flex bg-[#dfdfdf] p-[2px] shadow-[4px_4px_0px_rgba(0,0,0,0.2)]"
            >
              <div className="w-8 bg-gradient-to-t from-[#000080] to-[#1084d0] flex items-end justify-center pb-2">
                <span className="text-white pixel-font text-sm -rotate-90 origin-bottom whitespace-nowrap font-bold tracking-widest">
                  Windows 95
                </span>
              </div>
              <div className="flex-1 flex flex-col p-1">
                <div className="pixel-font text-xs font-bold text-gray-500 mb-2 border-b border-gray-400 pb-1 px-2">系统目录</div>
                {navLinks.map(link => (
                  <button key={link.target} onClick={(e) => scrollTo(e, link.target)} className="w-full text-left px-3 py-2 pixel-font text-sm text-gray-900 hover:bg-[#000080] hover:text-white cursor-none hover-target">
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="hidden md:flex gap-1 h-full mx-2 flex-1 items-center px-2 overflow-hidden">
         <div className="win95-button active h-full px-4 flex items-center pixel-font text-xs font-bold text-gray-800 shrink-0 min-w-[120px]">
            C:\PORTFOLIO
         </div>
      </div>

      <div className="win95-inset h-full flex items-center px-3 bg-[#dfdfdf] gap-4 shrink-0">
        <span className="w-3 h-3 bg-[#ff69b4] block border border-gray-900" title="System Health" />
        <span className="pixel-font font-bold text-xs text-gray-900 tracking-widest">{time}</span>
      </div>
    </div>
  );
};


const ClickSparkles = () => {
  const [sparkles, setSparkles] = useState([]);
  useEffect(() => {
    if (!isBrowser()) return;
    const handle = (e) => {
      const id = Date.now();
      const count = 6;
      const newSparkles = Array.from({ length: count }).map((_, i) => ({
        id: `${id}-${i}`,
        x: e.clientX, y: e.clientY,
        angle: (Math.PI * 2 * i) / count,
        speed: Math.random() * 40 + 20
      }));
      setSparkles(prev => [...prev, ...newSparkles]);
      setTimeout(() => { setSparkles(prev => prev.filter(p => !p.id.startsWith(id.toString()))); }, 800);
    };
    window.addEventListener('click', handle);
    return () => window.removeEventListener('click', handle);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100000]">
      <AnimatePresence>
        {sparkles.map(sp => (
          <motion.div
            key={sp.id}
            initial={{ x: sp.x, y: sp.y, opacity: 1, scale: 1, rotate: 0 }}
            animate={{ x: sp.x + Math.cos(sp.angle) * sp.speed, y: sp.y + Math.sin(sp.angle) * sp.speed, opacity: 0, scale: 0.2, rotate: 45 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute h-2 w-2 bg-pink-300 border border-white"
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

const useFinePointer = () => {
  const [isFinePointer, setIsFinePointer] = useState(() => isBrowser() && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  useEffect(() => {
    if (!isBrowser()) return;
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setIsFinePointer(mediaQuery.matches);
    mediaQuery.addEventListener?.change?.(update) || mediaQuery.addListener?.(update);
    return () => mediaQuery.removeEventListener?.change?.(update) || mediaQuery.removeListener?.(update);
  }, []);
  return isFinePointer;
};

const CustomCursor = () => {
  const isFinePointer = useFinePointer();
  const cursorX = useMotionValue(-100); const cursorY = useMotionValue(-100);
  const [isHovered, setIsHovered] = useState(false); const [isDrag, setIsDrag] = useState(false);
  const [isPinkAccent, setIsPinkAccent] = useState(false);
  const smoothX = useSpring(cursorX, { damping: 40, stiffness: 400, mass: 0.5 });
  const smoothY = useSpring(cursorY, { damping: 40, stiffness: 400, mass: 0.5 });

  useEffect(() => {
    if (!isFinePointer || !isBrowser()) return;
    const handleMove = (e) => {
      cursorX.set(e.clientX); cursorY.set(e.clientY);
      const el = e.target instanceof Element ? e.target : null;
      setIsHovered(Boolean(el?.closest('a, button, .hover-target, .ledger-item, .gl-image-placeholder, .lumina-card, .win95-button, .drag-handle, .os-icon-btn')));
      setIsDrag(Boolean(el?.closest('.drag-target, .drag-handle')));
      setIsPinkAccent(Boolean(el?.closest('.lumina-card, .win95-button, .os-icon-btn')));
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [cursorX, cursorY, isFinePointer]);

  if (!isFinePointer) return null;
  return (
    <motion.div
      style={{ x: smoothX, y: smoothY }} transformTemplate={({ x, y }) => `translate(${x}, ${y}) translate(-50%, -50%)`}
      animate={{ 
        width: isDrag ? 80 : isHovered ? 60 : 16, 
        height: isDrag ? 80 : isHovered ? 60 : 16,
        backgroundColor: isPinkAccent ? 'rgba(255, 105, 180, 0.15)' : 'rgba(255, 255, 255, 0.8)',
        borderColor: isPinkAccent ? '#ff69b4' : '#1a1a1a'
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="fixed left-0 top-0 z-[200005] flex items-center justify-center rounded-full border-2 backdrop-blur-[2px] pointer-events-none"
    >
      {isDrag && <span className="absolute text-[10px] font-bold tracking-widest text-[#1a1a1a] mix-blend-normal pixel-font">拖拽</span>}
      {isHovered && isPinkAccent && !isDrag && <div className="w-2 h-2 bg-[#ff69b4] border border-white" />}
    </motion.div>
  );
};

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let current = 0; let completeTimeout;
    const timer = window.setInterval(() => {
      current = Math.min(100, current + Math.floor(Math.random() * 10) + 2); setProgress(current);
      if (current === 100) { window.clearInterval(timer); completeTimeout = window.setTimeout(onComplete, 800); }
    }, 40);
    return () => { window.clearInterval(timer); window.clearTimeout(completeTimeout); };
  }, [onComplete]);
  
  const totalBlocks = 15;
  const filledBlocks = Math.round((progress / 100) * totalBlocks);

  return (
    <motion.div exit={{ y: '-100%', transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }} className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#008080] text-white y2k-bg">
      <div className="w-full max-w-md">
        <Win95Window title="SYSTEM_BOOT.EXE">
          <div className="p-6">
            <div className="mb-4 pixel-font text-sm text-gray-900 font-bold">正在加载视觉档案...</div>
            <div className="flex flex-col gap-1 w-full">
              <div className="flex justify-between text-[11px] pixel-font font-bold text-gray-800">
                <span>加载进度</span>
                <span>{progress}%</span>
              </div>
              <div className="win95-inset h-5 p-[2px] flex gap-[2px]">
                {Array.from({ length: totalBlocks }).map((_, i) => (
                  <div key={i} className={`h-full flex-1 ${i < filledBlocks ? 'bg-[#000080]' : 'bg-transparent'}`} />
                ))}
              </div>
            </div>
          </div>
        </Win95Window>
      </div>
    </motion.div>
  );
};

const WebGLLiquidLens = () => {
  const mountRef = useRef(null);
  useEffect(() => {
    if (!isBrowser()) return; const mount = mountRef.current; if (!mount) return;
    let rafId = 0; let mouseX = 0; let mouseY = 0;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 100); camera.position.z = 12;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0xfdfbfd, 0); 
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);
    
    const glassMaterial = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, roughness: 0.2, thickness: 3.0, ior: 1.2, clearcoat: 1.0 });
    const geometry = new THREE.IcosahedronGeometry(3.6, 64);
    const liquidBlob = new THREE.Mesh(geometry, glassMaterial);
    
    const light1 = new THREE.PointLight(0xffb6c1, 2.0, 20); 
    const light2 = new THREE.PointLight(0x87ceeb, 1.5, 20); 
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    const clock = new THREE.Clock(); scene.add(liquidBlob, light1, light2, ambientLight);
    
    const handleMouseMove = (e) => { mouseX = (e.clientX / window.innerWidth) * 2 - 1; mouseY = -(e.clientY / window.innerHeight) * 2 + 1; };
    const handleResize = () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); renderer.setSize(window.innerWidth, window.innerHeight); };
    window.addEventListener('mousemove', handleMouseMove); window.addEventListener('resize', handleResize);
    
    const animate = () => {
      const time = clock.getElapsedTime(); liquidBlob.rotation.y = time * 0.15; liquidBlob.rotation.z = time * 0.05;
      liquidBlob.position.x += (mouseX * 1.8 - liquidBlob.position.x) * 0.04; liquidBlob.position.y += (mouseY * 1.8 - liquidBlob.position.y) * 0.04;
      light1.position.set(Math.sin(time * 0.8) * 5, Math.cos(time * 0.6) * 3, Math.cos(time * 0.8) * 5); light2.position.set(Math.cos(time * 0.5) * -5, Math.sin(time * 0.7) * -3, 3);
      renderer.render(scene, camera); rafId = window.requestAnimationFrame(animate);
    };
    animate();
    return () => { window.removeEventListener('mousemove', handleMouseMove); window.removeEventListener('resize', handleResize); window.cancelAnimationFrame(rafId); if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement); geometry.dispose(); glassMaterial.dispose(); renderer.dispose(); renderer.forceContextLoss?.(); };
  }, []);
  return <div ref={mountRef} className="pointer-events-none absolute inset-0 z-10 h-full w-full mix-blend-multiply opacity-50" />;
};

const HeroSection = () => (
  <section id="hero" className="relative z-20 flex h-[100vh] w-full flex-col items-center justify-center overflow-hidden y2k-bg text-gray-900">
    <WebGLLiquidLens />
    
    <motion.div animate={{ y: [-15, 15, -15], x: [-5, 5, -5] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="absolute left-[8%] top-[20%] pointer-events-none z-30 hidden lg:block">
      <PixelComputer className="w-40 h-40 drop-shadow-[8px_8px_0px_#ffb6c1]" />
    </motion.div>

    <motion.div animate={{ y: [15, -15, 15], rotate: [-10, 10, -10] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="absolute right-[12%] top-[15%] pointer-events-none z-30 hidden lg:block">
      <PixelFolder className="w-24 h-24 drop-shadow-[6px_6px_0px_#87ceeb]" />
    </motion.div>

    <motion.div animate={{ y: [-10, 10, -10], rotate: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="absolute right-[18%] bottom-[25%] pointer-events-none z-30 hidden lg:block">
      <PixelDisk className="w-20 h-20 drop-shadow-[6px_6px_0px_#ff69b4]" />
    </motion.div>

    <div className="relative z-30 w-full max-w-2xl px-6">
      <motion.div initial={{ y: 50, opacity: 0, scale: 0.95 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}>
        <Win95Window title={String.raw`C:\USERS\ZIYANG\PORTFOLIO.EXE`} className="w-full">
           <div className="text-center py-10 flex flex-col items-center p-6 bg-white win95-inset">
              <div className="mb-4 font-bold pixel-font text-gray-900 text-sm">
                作品集在线运行中 // {new Date().getFullYear()}
              </div>
              <h1 className="text-5xl md:text-7xl font-black font-serif text-gray-900 drop-shadow-[4px_4px_0px_#ffb6c1] my-4">
                {AUTHOR_INFO.name}
              </h1>
              <div className="bg-[#000080] text-white px-4 py-1 pixel-font font-bold text-sm tracking-widest mt-2">
                {AUTHOR_INFO.title}
              </div>
           </div>
        </Win95Window>
      </motion.div>
    </div>

    <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center z-30">
      <div className="h-16 w-[2px] bg-gray-300 overflow-hidden win95-inset">
        <motion.div className="h-1/2 w-full bg-[#ff69b4]" animate={{ y: ['-100%', '200%'] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }} />
      </div>
      <span className="mt-2 text-[10px] font-bold pixel-font tracking-widest text-gray-900 win95-outset px-2 py-1">向下滚动</span>
    </div>
  </section>
);

const TypewriterText = ({ text }) => {
  const chars = text.split("");
  return (
    <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={{ visible: { transition: { staggerChildren: 0.03 } } }}>
      {chars.map((char, index) => (
        <motion.span key={index} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
          {char}
        </motion.span>
      ))}
      <motion.span animate={{ opacity: [0, 1] }} transition={{ repeat: Infinity, duration: 0.8 }} className="font-bold ml-1">_</motion.span>
    </motion.span>
  );
};

const PhilosophySection = () => {
  return (
    <section id="about" className="relative z-20 w-full py-24 y2k-bg px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-3xl">
        <Win95Window title="记事本 - 视觉哲学.txt">
          <div className="flex gap-4 px-3 py-1 bg-[#dfdfdf] border-b border-gray-400 text-xs pixel-font text-gray-900 font-bold">
            <span className="hover-target cursor-none hover:underline">文件(F)</span>
            <span className="hover-target cursor-none hover:underline">编辑(E)</span>
            <span className="hover-target cursor-none hover:underline">搜索(S)</span>
            <span className="hover-target cursor-none hover:underline">帮助(H)</span>
          </div>
          <div className="bg-white win95-inset m-1 p-6 md:p-10 min-h-[300px]">
             <h3 className="font-serif text-3xl md:text-5xl leading-[1.5] font-bold text-gray-900">
               <TypewriterText text={AUTHOR_INFO.philosophy} />
             </h3>
          </div>
        </Win95Window>
      </div>
    </section>
  );
};

const ProfileSection = () => {
  const [activeSkill, setActiveSkill] = useState(null);

  const getIcon = (type) => {
    switch(type) {
      case 'camera': return <PixelCamera className="w-12 h-12 md:w-16 md:h-16 mb-2" />;
      case 'film': return <PixelFilm className="w-12 h-12 md:w-16 md:h-16 mb-2" />;
      case 'palette': return <PixelPalette className="w-12 h-12 md:w-16 md:h-16 mb-2" />;
      case 'computer': return <PixelComputer className="w-12 h-12 md:w-16 md:h-16 mb-2" />;
      case 'cube': return <PixelCube className="w-12 h-12 md:w-16 md:h-16 mb-2" />;
      case 'wand': return <PixelMagicWand className="w-12 h-12 md:w-16 md:h-16 mb-2" />;
      case 'terminal': return <PixelTerminal className="w-12 h-12 md:w-16 md:h-16 mb-2" />;
      case 'folder': return <PixelFolder className="w-12 h-12 md:w-16 md:h-16 mb-2" />;
      default: return <PixelDisk className="w-12 h-12 md:w-16 md:h-16 mb-2" />;
    }
  };

  return (
    <section id="profile" className="relative z-20 w-full py-24 y2k-bg px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-4xl">
        <div className="mb-8 inline-flex items-center gap-4">
          <span className="h-6 w-6 md:h-8 md:w-8 bg-[#87ceeb] win95-outset block" />
          <span className="text-xl md:text-2xl font-bold pixel-font tracking-widest text-gray-900">板块一：关于我与核心技能</span>
        </div>
        
        <Win95Window title="PROFILE_AND_SKILLS.SYS">
          <div className="p-4 flex flex-col gap-6">
            
            {/* 上半部分：头像与基本信息 */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-[35%] flex flex-col gap-3">
                <div className="win95-inset p-1 bg-white h-56 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://i.ibb.co/v6StMGLb/image.jpg')] bg-cover bg-center transition-all duration-500" />
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:4px_4px] mix-blend-overlay pointer-events-none" />
                  <div className="absolute bottom-2 left-2 bg-[#ff69b4] text-white pixel-font text-[10px] px-2 py-0.5 font-bold">LV.99</div>
                </div>
                <button className="win95-button py-2 w-full font-bold pixel-font text-sm active:translate-y-px">下载名片.VCF</button>
              </div>
              
              <div className="w-full md:w-[65%] flex flex-col gap-3">
                <div className="win95-inset bg-white p-4 flex flex-col gap-2">
                  <div className="flex justify-between border-b-2 border-gray-200 pb-2 mb-2">
                    <span className="pixel-font font-bold text-gray-500">姓名:</span>
                    <span className="pixel-font font-bold text-gray-900">{AUTHOR_INFO.name}</span>
                  </div>
                  <div className="flex justify-between border-b-2 border-gray-200 pb-2 mb-2">
                    <span className="pixel-font font-bold text-gray-500">职业:</span>
                    <span className="pixel-font font-bold text-[#000080]">视觉导演</span>
                  </div>
                  <div className="flex justify-between border-b-2 border-gray-200 pb-2 mb-2">
                    <span className="pixel-font font-bold text-gray-500">坐标:</span>
                    <span className="pixel-font font-bold text-gray-900">中国, 福建</span>
                  </div>
                  <div className="flex flex-col gap-1 mt-1">
                    <span className="pixel-font font-bold text-gray-500 mb-1">标签.TXT:</span>
                    <span className="font-sans text-sm font-medium text-gray-800 leading-relaxed bg-gray-100 p-2 win95-inset">
                      {AUTHOR_INFO.tagline}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 下半部分：高密度能力网格合体版 */}
            <div className="win95-outset p-2 bg-[#dfdfdf] flex flex-col w-full border-t border-gray-50 mt-2">
               
               <div className="pixel-font font-bold text-gray-900 mb-3 border-b-2 border-gray-400 pb-2 flex justify-between items-end">
                 <span className="text-xl md:text-2xl text-[#000080] drop-shadow-[1px_1px_0px_#ffb6c1]">核心能力：我能为你带来什么？</span>
                 <span className="text-[#ff69b4] text-xs pb-1 hidden md:block">08_MODULES</span>
               </div>
               
               <div className="win95-inset bg-white p-1">
                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-[2px] bg-gray-300 p-[2px]">
                   {SKILL_MODULES.map((item) => (
                     <div 
                       key={item.id} 
                       onMouseEnter={() => setActiveSkill(item)}
                       onMouseLeave={() => setActiveSkill(null)}
                       className="win95-outset flex flex-col items-center justify-center p-4 hover:bg-[#000080] group cursor-none hover-target min-h-[110px] md:min-h-[140px]"
                     >
                       {getIcon(item.type)}
                       <span className="pixel-font font-bold text-xs md:text-sm text-gray-900 mt-2 group-hover:text-white text-center break-words px-1">{item.name}</span>
                     </div>
                   ))}
                 </div>
               </div>

               {/* 悬停解析状态栏 */}
               <div className="mt-2 win95-inset bg-[#fdfbfd] p-4 min-h-[85px] border-l-4 border-l-[#ff69b4] flex flex-col justify-center shadow-inner">
                 {activeSkill ? (
                   <>
                     <span className="font-serif font-black text-xl text-[#000080] leading-none mb-2">{activeSkill.title}</span>
                     <span className="font-sans font-medium text-gray-700 text-sm leading-relaxed">{activeSkill.desc}</span>
                   </>
                 ) : (
                   <span className="pixel-font font-bold text-gray-400 text-sm">光标悬停读取模块解析... (全链路能力在线)</span>
                 )}
               </div>

            </div>

          </div>
        </Win95Window>
      </div>
    </section>
  );
};

// --- 重构后的 ResumeGallery 操作系统界面 ---
const ResumeGallery = () => {
  const [openWindows, setOpenWindows] = useState([]);
  const [highestZ, setHighestZ] = useState(100);
  const [activeMedia, setActiveMedia] = useState(null);
  const containerRef = useRef(null);

  const getIconForExp = (title) => {
    if (title.includes('摄影')) return <PixelCamera className="w-10 h-10 mb-1" />;
    if (title.includes('剪辑')) return <PixelFilm className="w-10 h-10 mb-1" />;
    if (title.includes('编程')) return <PixelTerminal className="w-10 h-10 mb-1" />;
    if (title.includes('投流')) return <PixelDisk className="w-10 h-10 mb-1" />;
    if (title.includes('AI')) return <PixelMagicWand className="w-10 h-10 mb-1" />;
    return <PixelFolder className="w-10 h-10 mb-1" />;
  };

  const getIconForFile = (type) => {
    if (type === 'image') return <FileIconImage className="w-8 h-8 mb-1" />;
    if (type === 'video') return <PixelFilm className="w-8 h-8 mb-1" />;
    if (type === 'code') return <PixelTerminal className="w-8 h-8 mb-1" />;
    return <FileIconDoc className="w-8 h-8 mb-1" />;
  };

  const openFolder = (exp) => {
    if (openWindows.find(w => w.id === exp.title)) {
      bringToFront(exp.title);
      return;
    }
    const newWindow = {
      id: exp.title,
      type: 'folder',
      title: exp.title,
      content: exp,
      zIndex: highestZ + 1,
      x: Math.random() * 40 - 20, 
      y: Math.random() * 40 - 20,
    };
    setHighestZ(prev => prev + 1);
    setOpenWindows([...openWindows, newWindow]);
  };

  const openFile = (file) => {
    if (file.type === 'image' || file.type === 'video') {
      setActiveMedia(file);
    } else {
      // 打开记事本/代码查看器
      if (openWindows.find(w => w.id === file.id)) {
        bringToFront(file.id);
        return;
      }
      const newWindow = {
        id: file.id,
        type: 'doc',
        title: file.title,
        content: file,
        zIndex: highestZ + 1,
        x: Math.random() * 60 - 30, 
        y: Math.random() * 60 - 30,
      };
      setHighestZ(prev => prev + 1);
      setOpenWindows([...openWindows, newWindow]);
    }
  };

  const closeWindow = (id) => {
    setOpenWindows(prev => prev.filter(w => w.id !== id));
  };

  const bringToFront = (id) => {
    setHighestZ(prev => prev + 1);
    setOpenWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: highestZ + 1 } : w));
  };

  // 渲染二级文件夹内容
  const renderFolderContent = (w) => {
    const exp = w.content;
    return (
      <div className="flex flex-col h-full bg-[#dfdfdf] pointer-events-none">
        <div className="flex items-center gap-2 p-2 border-b border-gray-400 shrink-0 pointer-events-auto">
          <span className="pixel-font text-xs font-bold text-gray-600">地址(D):</span>
          <div className="flex-1 win95-inset bg-white px-2 py-1 pixel-font text-xs text-gray-900 flex items-center">
            C:\\PORTFOLIO\\{exp.title}
          </div>
        </div>
        
        {/* 顶部描述区域 */}
        <div className="p-3 border-b border-gray-400 bg-[#dfdfdf] flex gap-3 shrink-0">
           <div className="w-16 h-16 win95-inset bg-white shrink-0">
             <img src={exp.image} className="w-full h-full object-cover filter grayscale-[20%]" alt="folder cover" />
           </div>
           <div className="flex flex-col justify-center">
             <div className="pixel-font font-bold text-sm text-[#000080]">{exp.role}</div>
             <div className="text-xs font-sans text-gray-700 mt-1 leading-tight line-clamp-2">{exp.description}</div>
           </div>
        </div>

        {/* 文件列表区域 */}
        <div className="flex-1 bg-white win95-inset m-2 overflow-y-auto p-4 relative pointer-events-auto">
           <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
           <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 content-start relative z-10">
              {exp.files.map((file) => (
                 <div 
                   key={file.id} 
                   onClick={() => openFile(file)} 
                   className="os-icon-btn flex flex-col items-center gap-1 cursor-none hover-target p-2 rounded-sm border border-transparent hover:bg-blue-100/50 hover:border-blue-300 active:bg-[#000080] active:text-white group transition-colors"
                 >
                    <div className="group-active:brightness-200 transition-all drop-shadow-sm">
                      {getIconForFile(file.type)}
                    </div>
                    <span className="pixel-font text-[10px] font-bold text-center break-words w-full line-clamp-2 px-1 group-active:bg-[#000080]">
                       {file.title}
                    </span>
                 </div>
              ))}
           </div>
        </div>
      </div>
    );
  };

  // 渲染记事本/代码查看器内容
  const renderDocContent = (w) => {
    const file = w.content;
    return (
      <div className="flex flex-col h-full bg-[#dfdfdf] pointer-events-none">
        <div className="flex gap-4 px-3 py-1 bg-[#dfdfdf] border-b border-gray-400 text-xs pixel-font text-gray-900 font-bold shrink-0 pointer-events-auto">
          <span className="hover-target cursor-none hover:underline">文件(F)</span>
          <span className="hover-target cursor-none hover:underline">编辑(E)</span>
          <span className="hover-target cursor-none hover:underline">格式(O)</span>
          <span className="hover-target cursor-none hover:underline">查看(V)</span>
          <span className="hover-target cursor-none hover:underline">帮助(H)</span>
        </div>
        <div className="flex-1 bg-white win95-inset m-1 p-2 overflow-y-auto pointer-events-auto">
           <textarea 
             readOnly 
             value={file.content} 
             className="w-full h-full resize-none outline-none font-mono text-sm leading-relaxed text-gray-800 bg-transparent cursor-none hover-target"
             style={{ whiteSpace: 'pre-wrap' }}
           />
        </div>
      </div>
    );
  };

  return (
    <section id="resume" ref={containerRef} className="relative z-20 min-h-[120vh] w-full overflow-hidden border-t-2 border-gray-900 y2k-bg flex flex-col items-center justify-center py-24 px-4">
      <div className="absolute inset-0 pointer-events-none opacity-20 y2k-bg" />
      
      <div className="absolute top-10 left-6 z-30 inline-flex items-center gap-4 pointer-events-none md:left-12">
        <span className="h-6 w-6 md:h-8 md:w-8 bg-[#ff69b4] win95-outset block" />
        <span className="text-xl md:text-2xl font-bold pixel-font tracking-widest text-gray-900">板块三：我的作品集 (资源管理器)</span>
      </div>

      {/* 主文件管理器视窗 */}
      <div className="relative w-full max-w-5xl h-[80vh] mx-auto perspective-[1000px] z-10 flex items-center justify-center">
        <Win95Window title={String.raw`C:\USERS\ZIYANG\MY_PORTFOLIO`} className="w-full h-full max-h-[700px] shadow-[8px_8px_0px_rgba(0,0,0,0.2)] flex flex-col">
          {/* 菜单栏 */}
          <div className="flex gap-4 px-3 py-1 bg-[#dfdfdf] border-b border-gray-400 text-xs pixel-font text-gray-900 font-bold shrink-0">
            <span className="hover-target cursor-none hover:underline">文件(F)</span>
            <span className="hover-target cursor-none hover:underline">编辑(E)</span>
            <span className="hover-target cursor-none hover:underline">查看(V)</span>
            <span className="hover-target cursor-none hover:underline">帮助(H)</span>
          </div>
          {/* 地址栏 */}
          <div className="flex items-center gap-2 p-2 bg-[#dfdfdf] border-b border-gray-400 shrink-0">
            <span className="pixel-font text-xs font-bold text-gray-600">地址(D):</span>
            <div className="flex-1 win95-inset bg-white px-2 py-1 pixel-font text-xs text-gray-900 flex items-center">
              <img src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='%23FFB6C1' d='M1 3h5l2 2h7v8H1z'/%3E%3C/svg%3E" className="w-4 h-4 mr-2" alt="folder" />
              C:\USERS\ZIYANG\MY_PORTFOLIO
            </div>
          </div>

          {/* 文件网格区域 */}
          <div className="flex-1 bg-white win95-inset m-2 overflow-y-auto p-4 relative">
             <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
             
             <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-6 content-start relative z-10">
                {EXPERIENCE.map((exp) => (
                   <div 
                     key={exp.title} 
                     onClick={() => openFolder(exp)} 
                     className="os-icon-btn flex flex-col items-center gap-2 cursor-none hover-target p-2 rounded-sm border border-transparent hover:bg-blue-100/50 hover:border-blue-300 active:bg-[#000080] active:text-white group transition-colors"
                   >
                      <div className="group-active:brightness-200 transition-all drop-shadow-md">
                        {getIconForExp(exp.title)}
                      </div>
                      <span className="pixel-font text-xs font-bold text-center break-words w-full line-clamp-2 px-1 group-active:bg-[#000080]">
                         {exp.title}.EXE
                      </span>
                   </div>
                ))}
             </div>
          </div>

          {/* 状态栏 */}
          <div className="flex px-3 py-1 bg-[#dfdfdf] text-xs pixel-font text-gray-600 font-bold shrink-0 border-t border-gray-400 gap-4">
            <span className="win95-inset px-2 py-0.5 bg-gray-200">{EXPERIENCE.length} 个对象</span>
            <span className="win95-inset px-2 py-0.5 bg-gray-200 flex-1">双击图标查看作品详情</span>
          </div>
        </Win95Window>

        {/* 浮动打开的文件夹 / 记事本视窗 */}
        {openWindows.map((w) => (
          <motion.div 
            key={w.id}
            drag
            dragMomentum={false}
            dragConstraints={containerRef}
            onMouseDown={() => bringToFront(w.id)}
            initial={{ y: w.y, x: w.x, opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            style={{ zIndex: w.zIndex }}
            className={`absolute cursor-grab active:cursor-grabbing drag-target ${w.type === 'folder' ? 'w-[90%] sm:w-[500px] h-[400px]' : 'w-[85%] sm:w-[450px] h-[350px]'}`}
          >
            <Win95Window 
              title={w.type === 'folder' ? `C:\\...\\${w.title}` : `记事本 - ${w.title}`} 
              onClose={() => closeWindow(w.id)}
              className="shadow-[12px_12px_0px_rgba(0,0,0,0.3)] h-full"
            >
               {w.type === 'folder' ? renderFolderContent(w) : renderDocContent(w)}
            </Win95Window>
          </motion.div>
        ))}
      </div>

      {/* 媒体播放器浮层 */}
      <AnimatePresence>
         {activeMedia && <RetroMediaPlayer media={activeMedia} onClose={() => setActiveMedia(null)} />}
      </AnimatePresence>
    </section>
  );
};

const RetroMediaPlayer = ({ media, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    if (window.lenis && window.lenis.stop) window.lenis.stop();
    return () => { if (window.lenis && window.lenis.start) window.lenis.start(); };
  }, []);

  const togglePlay = () => {
    if (media.type === 'video' && videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 0.95 }} 
      className="fixed inset-0 z-[70000] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 md:p-10 pointer-events-auto"
    >
      <div className="w-full max-w-4xl shadow-2xl">
         <Win95Window title={`Windows Media Player - ${media.title}`} onClose={onClose}>
            <div className="flex gap-4 px-3 py-1 bg-[#dfdfdf] text-xs pixel-font text-gray-900 border-b border-gray-400 font-bold">
              <span className="hover:bg-[#000080] hover:text-white px-1 cursor-none hover-target">文件(F)</span>
              <span className="hover:bg-[#000080] hover:text-white px-1 cursor-none hover-target">视图(V)</span>
              <span className="hover:bg-[#000080] hover:text-white px-1 cursor-none hover-target">播放(P)</span>
              <span className="hover:bg-[#000080] hover:text-white px-1 cursor-none hover-target">导航(N)</span>
              <span className="hover:bg-[#000080] hover:text-white px-1 cursor-none hover-target">帮助(H)</span>
            </div>
            
            <div className="p-3 bg-[#dfdfdf]">
              <div className="w-full aspect-video bg-black win95-inset flex items-center justify-center overflow-hidden relative group">
                {media.type === 'video' ? (
                  <video ref={videoRef} src={media.src} autoPlay loop muted className="w-full h-full object-contain" />
                ) : (
                  <img src={media.src} alt={media.title} className="w-full h-full object-contain" />
                )}
                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_4px]" />
              </div>
            </div>
            
            <div className="px-3 pb-3 bg-[#dfdfdf] flex flex-col gap-2">
              <div className="win95-inset h-4 bg-white flex items-center px-[1px]">
                <div className="h-[14px] bg-[#000080] fake-progress" />
              </div>
              
              <div className="flex justify-between items-center mt-1">
                <div className="flex gap-1">
                  <button onClick={togglePlay} className="win95-button w-10 h-8 flex items-center justify-center text-xs cursor-none hover-target">
                    {isPlaying ? '⏸' : '▶'}
                  </button>
                  <button className="win95-button w-10 h-8 flex items-center justify-center text-xs cursor-none hover-target">■</button>
                  <button className="win95-button w-10 h-8 flex items-center justify-center text-xs cursor-none hover-target">⏮</button>
                  <button className="win95-button w-10 h-8 flex items-center justify-center text-xs cursor-none hover-target">⏭</button>
                </div>
                <div className="pixel-font font-bold text-xs text-gray-600 win95-inset bg-white px-2 py-1">
                  {media.desc || '正在播放...'}
                </div>
              </div>
            </div>
         </Win95Window>
      </div>
    </motion.div>
  );
};

const LuminaArtworkCard = ({ card, index, total, onDoubleClick }) => {
  const getLayout = () => {
    const i = index - (total - 1) / 2;
    return { 
      x: i * 250, // 缩小卡片间距
      y: Math.sin(i * 1.2) * 40, // 降低起伏弧度
      z: -Math.abs(i) * 100, // 缩短景深
      rotateY: -i * 8, 
      rotateX: 0, 
      rotateZ: i * 2 
    };
  };

  const target = getLayout();
  const cardX = useMotionValue(0); const cardY = useMotionValue(0);
  const cardRotateX = useTransform(cardY, [-180, 180], [15, -15]);
  const cardRotateY = useTransform(cardX, [-140, 140], [-15, 15]);

  const lastClickTime = useRef(0);
  const handleClick = (e) => {
    const now = Date.now();
    if (now - lastClickTime.current < 500) {
      if (onDoubleClick) onDoubleClick(card);
      lastClickTime.current = 0; 
    } else {
      lastClickTime.current = now;
    }
  };

  return (
    <motion.div animate={target} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} className="absolute drag-target pointer-events-auto" style={{ transformStyle: 'preserve-3d' }}>
      <motion.div
        onMouseMove={(e) => { const rect = e.currentTarget.getBoundingClientRect(); cardX.set(e.clientX - rect.left - rect.width/2); cardY.set(e.clientY - rect.top - rect.height/2); }}
        onMouseLeave={() => { cardX.set(0); cardY.set(0); }}
        onClick={handleClick}
        onDoubleClick={(e) => { e.stopPropagation(); if (onDoubleClick) onDoubleClick(card); }} 
        style={{ rotateX: cardRotateX, rotateY: cardRotateY, transformStyle: 'preserve-3d' }}
        className="w-[220px] h-[320px] win95-outset cursor-none hover-target flex flex-col group transition-all duration-500 overflow-hidden shadow-[12px_12px_0px_rgba(0,0,0,0.25)]"
      >
        <div className="win95-titlebar p-1 flex justify-between items-center shrink-0">
          <div className="flex gap-2 items-center px-1">
            <span className="w-2 h-2 bg-white block" />
            <span className="pixel-font font-bold text-[10px] text-white tracking-widest leading-none mt-0.5">{card.title}</span>
          </div>
          <div className="flex gap-[2px]">
            <div className="w-3 h-3 win95-button bg-[#dfdfdf]" />
            <div className="w-3 h-3 win95-button bg-[#dfdfdf]" />
          </div>
        </div>

        <div className="flex-1 relative overflow-hidden bg-[#dfdfdf] p-2 flex flex-col">
          <div className="win95-inset w-full h-full relative overflow-hidden bg-white">
            <div className="absolute inset-1 z-10 bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:3px_3px] pointer-events-none mix-blend-overlay" />
            {card.type === 'video' 
              ? <video src={card.src} autoPlay loop muted className="w-full h-full object-cover scale-[1.05] group-hover:scale-100 transition-transform duration-700 ease-out filter contrast-110 saturate-120 grayscale-[10%]" /> 
              : <img src={card.src} className="w-full h-full object-cover scale-[1.05] group-hover:scale-100 transition-transform duration-700 ease-out filter contrast-110 saturate-120 grayscale-[10%]" />
            }
          </div>
        </div>
        
        <motion.div className="absolute inset-[26px] border border-dashed border-white mix-blend-difference opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-100 z-40" />

        <div className="w-full p-2 bg-[#dfdfdf] shrink-0 border-t-2 border-white" style={{ transform: 'translateZ(20px)' }}>
          <div className="win95-inset bg-white px-2 py-1">
            <h3 className="text-[#000080] font-bold pixel-font text-xs truncate">{card.desc}</h3>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const LuminaScene3D = ({ cards, onCardDoubleClick }) => {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0); const mouseY = useMotionValue(0);
  const dragX = useMotionValue(0); 
  const rotateX = useTransform(mouseY, [-window.innerHeight/2, window.innerHeight/2], [8, -8]);
  const rotateY = useTransform(mouseX, [-window.innerWidth/2, window.innerWidth/2], [-8, 8]);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none" 
      style={{ perspective: '1200px' }}
      onMouseMove={(e) => { mouseX.set(e.clientX - window.innerWidth/2); mouseY.set(e.clientY - window.innerHeight/2); }}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
    >
      <motion.div 
        drag="x"
        dragThreshold={20} 
        dragConstraints={{ left: -1000, right: 1000 }}
        style={{ x: dragX, rotateX, rotateY, transformStyle: 'preserve-3d' }} 
        className="w-full h-full flex items-center justify-center absolute active:cursor-grabbing cursor-grab pointer-events-auto"
      >
        {cards.map((card, i) => (
          <LuminaArtworkCard key={card.id} card={card} index={i} total={cards.length} onDoubleClick={onCardDoubleClick} />
        ))}
      </motion.div>
    </div>
  );
};

const LuminaEngineSection = () => {
  const containerRef = useRef(null);
  const [activeMedia, setActiveMedia] = useState(null);
  
  const initialCards = useMemo(() => {
    const images = [
      'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800'
    ];
    return images.map((src, i) => ({
      id: `IMG_${i}`, 
      title: `视觉大片_0${i+1}.DAT`, 
      desc: '双击唤醒高画质播放器', 
      type: 'image', 
      src: src
    }));
  }, []);

  const [cards] = useState(initialCards);

  // 【已移除此处的 GSAP ScrollTrigger 强制锁定逻辑，修复滚动卡顿 Bug】

  return (
    <section id="engine" ref={containerRef} className="relative z-20 h-screen w-full overflow-hidden border-t-2 border-gray-900 y2k-bg">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden mix-blend-multiply opacity-50">
        <div className="ambient-aura bg-pink-200/40 top-[20%] right-[10%] h-[40vw] w-[40vw]" />
        <div className="ambient-aura bg-cyan-200/40 bottom-[20%] left-[20%] h-[50vw] w-[50vw] animation-delay-2000" />
      </div>

      <div className="absolute top-10 left-6 z-30 inline-flex items-center gap-4 mix-blend-multiply md:left-12 pointer-events-none">
        <span className="h-6 w-6 md:h-8 md:w-8 bg-[#87ceeb] win95-outset block" />
        <span className="text-xl md:text-2xl pixel-font font-bold tracking-widest text-gray-900">板块二：精选灵感切片 (3D画廊)</span>
      </div>
      
      <div className="absolute top-[12%] md:top-[8%] left-1/2 -translate-x-1/2 z-10 pointer-events-none w-full text-center flex flex-col items-center justify-center opacity-30 mix-blend-multiply">
        <h2 className="pixel-font font-black text-xl md:text-3xl text-[#000080] tracking-[0.2em] md:tracking-[0.4em] drop-shadow-md">
          双击卡片即可预览我的作品
        </h2>
      </div>

      <LuminaScene3D cards={cards} onCardDoubleClick={setActiveMedia} />

      <AnimatePresence>
         {activeMedia && <RetroMediaPlayer media={activeMedia} onClose={() => setActiveMedia(null)} />}
      </AnimatePresence>
    </section>
  );
};

const webglVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const webglFragmentShader = `
  uniform sampler2D uTexture;
  uniform float uHoverState;
  varying vec2 vUv;

  float ditherBayer(vec2 uv) {
      vec2 p = floor(uv);
      float f = mod(p.x + p.y * 2.0, 4.0) / 4.0;
      return (f - 0.5) * 0.15; 
  }

  void main() {
    vec4 color = texture2D(uTexture, vUv);
    
    float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    vec3 pink = vec3(1.0, 0.6, 0.8);
    vec3 cyan = vec3(0.6, 0.9, 1.0);
    vec3 retroColor = mix(pink, cyan, smoothstep(0.2, 0.8, gray));

    retroColor += ditherBayer(gl_FragCoord.xy);

    color.rgb = mix(retroColor, color.rgb, uHoverState);

    gl_FragColor = color;
  }
`;

const WorksGallery = () => {
  const containerRef = useRef(null);
  const scrollWrapRef = useRef(null);
  const webglCanvasRef = useRef(null);

  useEffect(() => {
    if (!isBrowser() || !window.gsap || !window.ScrollTrigger) return;
    const gsap = window.gsap;
    
    const panels = gsap.utils.toArray('.gallery-panel');
    let scrollTween;
    if (panels.length) {
      const getScrollDistance = () => {
        if (!scrollWrapRef.current) return 0;
        return Math.max(1, scrollWrapRef.current.scrollWidth - window.innerWidth);
      };
      
      scrollTween = gsap.to(panels, {
        xPercent: -100 * (panels.length - 1), ease: 'none',
        scrollTrigger: { trigger: containerRef.current, pin: true, scrub: 1, end: () => `+=${getScrollDistance()}` },
      });
    }

    const canvas = webglCanvasRef.current;
    if (!canvas) return;

    let rafId;
    const scene = new THREE.Scene();
    
    const perspective = 800;
    const fov = (180 * (2 * Math.atan(window.innerHeight / 2 / perspective))) / Math.PI;
    const camera = new THREE.PerspectiveCamera(fov, window.innerWidth / window.innerHeight, 1, 2000);
    camera.position.set(0, 0, perspective);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin('anonymous');
    
    const planes = [];
    const geometry = new THREE.PlaneGeometry(1, 1, 32, 32); 
    const domImages = document.querySelectorAll('.gl-image-placeholder');

    domImages.forEach((domEl) => {
      const src = domEl.getAttribute('data-src');
      textureLoader.load(src, (texture) => {
        texture.generateMipmaps = false;
        texture.minFilter = THREE.LinearFilter;
        texture.needsUpdate = true;

        const material = new THREE.ShaderMaterial({
          vertexShader: webglVertexShader,
          fragmentShader: webglFragmentShader,
          uniforms: {
            uTexture: { value: texture },
            uHoverState: { value: 0.0 }
          }
        });

        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);
        planes.push({ mesh, domEl });
      });
    });

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-1000, -1000);
    const normalizedMouse = new THREE.Vector2(-1, -1);

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const renderLoop = () => {
      normalizedMouse.x = (mouse.x / window.innerWidth) * 2 - 1;
      normalizedMouse.y = -(mouse.y / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(normalizedMouse, camera);

      planes.forEach(({ mesh, domEl }) => {
        const rect = domEl.getBoundingClientRect();
        mesh.scale.set(rect.width, rect.height, 1);
        mesh.position.x = rect.left - window.innerWidth / 2 + rect.width / 2;
        mesh.position.y = -rect.top + window.innerHeight / 2 - rect.height / 2;

        const intersects = raycaster.intersectObject(mesh);
        if (intersects.length > 0) {
          gsap.to(mesh.material.uniforms.uHoverState, { value: 1.0, duration: 0.6, ease: 'power2.out' });
        } else {
          gsap.to(mesh.material.uniforms.uHoverState, { value: 0.0, duration: 0.8, ease: 'power2.out' });
        }
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.fov = (180 * (2 * Math.atan(window.innerHeight / 2 / perspective))) / Math.PI;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafId);
      geometry.dispose();
      planes.forEach(p => p.mesh.material.dispose());
      renderer.dispose();
      renderer.forceContextLoss?.();
    };
  }, []);

  return (
    <section id="cases" ref={containerRef} className="relative z-20 flex h-screen w-full items-center overflow-hidden border-t-2 border-gray-900 y2k-bg">
      <canvas ref={webglCanvasRef} className="pointer-events-none fixed left-0 top-0 z-[1] h-full w-full" />
      
      <div className="absolute left-6 top-10 z-30 inline-flex items-center gap-4 md:left-12 pointer-events-none">
        <span className="h-6 w-6 md:h-8 md:w-8 bg-[#87ceeb] win95-outset block" />
        <span className="text-xl md:text-2xl pixel-font font-bold tracking-widest text-gray-900">板块四：沉浸式视觉案例 (向右滑动)</span>
      </div>
      
      <div ref={scrollWrapRef} className="relative z-10 flex h-full w-max will-change-transform">
        {WORKS.map((work) => (
          <div key={work.id} className="gallery-panel drag-target relative flex h-full w-screen shrink-0 items-center justify-center p-6 md:p-20">
            <div className="gl-image-placeholder hover-target relative h-[60vh] w-full overflow-hidden rounded-md md:h-[75vh] md:w-[65vw]" data-src={work.image} />
            <div className="pointer-events-none absolute left-8 top-1/2 z-20 -translate-y-1/2 md:left-32">
              <Win95Window title={`VOL_${work.id}.DAT`}>
                <div className="bg-white win95-inset p-4">
                  <h3 className="font-serif text-5xl text-gray-900 md:text-7xl leading-[0.9] font-bold tracking-tight">{work.title}</h3>
                  <div className="mt-4 flex items-center gap-4 text-xs font-bold pixel-font text-gray-600">
                    <span>类型: {work.category}</span>
                  </div>
                </div>
              </Win95Window>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


const FooterSection = () => (
  <footer id="contact" className="relative z-20 flex h-screen w-full flex-col justify-between y2k-bg px-6 py-12 md:px-12 border-t-2 border-gray-900 pb-20">
    <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-pink-100/50 to-transparent" />
    
    <div className="relative z-10 flex flex-1 flex-col items-center justify-center text-center">
      <div className="w-full max-w-xl">
        <Win95Window title="CONTACT_MAIL.BAT">
           <div className="p-6 flex flex-col items-center gap-6">
             <div className="text-[11px] font-bold pixel-font tracking-widest text-gray-500">开启新篇章</div>
             <a href="mailto:2179776817@qq.com" className="hover-target group relative inline-block cursor-none">
               <h1 className="font-serif font-bold text-5xl md:text-7xl leading-none text-gray-900 transition-all duration-700 group-hover:scale-[0.98] group-hover:text-[#ff69b4] drop-shadow-[4px_4px_0px_#87ceeb]">共同创作</h1>
             </a>
             <a href="mailto:2179776817@qq.com" className="mt-4 text-lg font-bold pixel-font text-gray-900 win95-button px-8 py-3 hover-target cursor-none">发送邮件</a>
           </div>
        </Win95Window>
      </div>
    </div>

    <div className="relative z-10 grid grid-cols-1 gap-8 border-t-2 border-gray-900 pt-10 text-xs font-bold pixel-font tracking-widest text-gray-600 md:grid-cols-3">
      <div><span className="mb-3 block text-gray-900">独立工作室</span>视觉广场 1450 号 <br /> 中国 · 福建</div>
      <div className="flex gap-8 md:justify-center items-end">{['Instagram', 'Weibo', 'Zcool'].map((social) => (<a href="#contact" key={social} onClick={(e) => e.preventDefault()} className="hover-target hover:text-[#ff69b4] transition-colors">{social}</a>))}</div>
      <div className="md:text-right items-end flex md:flex-col justify-end text-gray-400">&copy; {new Date().getFullYear()} ZIYANG WEI. <br /> 复古美学.</div>
    </div>
  </footer>
);

const PortfolioApp = () => {
  const [loading, setLoading] = useState(true);
  const handleComplete = useCallback(() => setLoading(false), []);

  useEffect(() => {
    if (loading || !isBrowser() || !window.Lenis || !window.gsap || !window.ScrollTrigger) return;
    const lenis = new window.Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    window.lenis = lenis;
    const updateScrollTrigger = () => window.ScrollTrigger.update();
    lenis.on?.('scroll', updateScrollTrigger);
    const raf = (time) => lenis.raf(time * 1000);
    window.gsap.ticker.add(raf); window.gsap.ticker.lagSmoothing(0);
    const refreshId = window.setTimeout(() => window.ScrollTrigger.refresh(), 120);
    return () => { window.clearTimeout(refreshId); lenis.off?.('scroll', updateScrollTrigger); window.gsap.ticker.remove(raf); lenis.destroy(); window.lenis = null; };
  }, [loading]);

  return (
    <>
      <ClickSparkles />
      <CustomCursor />
      
      <Taskbar />

      <AnimatePresence>
        {loading ? <Preloader key="preloader" onComplete={handleComplete} /> : null}
      </AnimatePresence>

      {!loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}>
          <HeroSection />
          <PhilosophySection />
          <ProfileSection />
          <LuminaEngineSection />
          <ResumeGallery />
          <WorksGallery />
          <FooterSection />
        </motion.div>
      )}
    </>
  );
};

export default function App() {
  const [libsReady, setLibsReady] = useState(false);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        await loadScriptOnce('lenis', 'https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js', () => Boolean(window.Lenis));
        await loadScriptOnce('gsap', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js', () => Boolean(window.gsap));
        await loadScriptOnce('scroll-trigger', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js', () => Boolean(window.ScrollTrigger));
        if (!active) return;
        window.gsap.registerPlugin(window.ScrollTrigger);
        setLibsReady(true);
      } catch (error) {
        console.error('Libraries failed to load', error);
        if (active) setLoadError(error);
      }
    };
    load(); return () => { active = false; };
  }, []);

  return (
    <>
      <GlobalStyles />
      {libsReady ? (<PortfolioApp />) : (
        <div className="fixed inset-0 bg-[#008080] flex items-center justify-center text-gray-900 px-6 text-center y2k-bg">
          {loadError ? (
            <div className="w-full max-w-md">
              <Win95Window title="错误.SYS">
                <div className="p-4 flex flex-col items-center">
                  <div className="mb-4 pixel-font text-sm font-bold text-gray-800">核心引擎加载失败。</div>
                  <button type="button" onClick={() => window.location.reload()} className="win95-button w-full py-2 font-bold pixel-font">重新加载</button>
                </div>
              </Win95Window>
            </div>
          ) : null}
        </div>
      )}
    </>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  ArrowUpRight, 
  Terminal, 
  Cpu, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Eye, 
  EyeOff, 
  Send, 
  HelpCircle, 
  Check, 
  Monitor, 
  Wifi, 
  ExternalLink, 
  Calendar, 
  Code, 
  ChevronRight, 
  RefreshCw, 
  Layers,
  Award
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Types
interface Skill {
  name: string;
  category: "frontend" | "backend" | "language" | "database" | "tools";
  level: number;
}

interface Project {
  name: string;
  desc: string;
  stack: string;
  details: string;
  githubUrl?: string;
  liveUrl?: string;
}

interface Experience {
  range: string;
  role: string;
  company: string;
  note: string;
  points: string[];
}

interface HistoryItem {
  id: string;
  command?: string;
  type: "input" | "output";
  text?: string;
  component?: React.ReactNode;
}

// Custom Data (adapted and personalized to user email domain and developer profile)
const DEV_NAME = "Nur Alam";
const DEV_HANDLE = "nur_alam";
const DEV_ROLE = "Full Stack Engineer & Cyberdeck Enthusiast";
const DEV_EMAIL = "nooralamb012@gmail.com";

const skillsList: Skill[] = [
  { name: "React / Next.js", category: "frontend", level: 95 },
  { name: "TypeScript / JavaScript", category: "language", level: 92 },
  { name: "Node.js / Express", category: "backend", level: 88 },
  { name: "Python / Fast-API", category: "language", level: 82 },
  { name: "PHP / Laravel", category: "backend", level: 78 },
  { name: "PostgreSQL / MySQL", category: "database", level: 85 },
  { name: "MongoDB / Redis", category: "database", level: 80 },
  { name: "Tailwind CSS / CSS3", category: "frontend", level: 95 },
  { name: "Docker / Cloud Run", category: "tools", level: 75 },
  { name: "Git / CI/CD", category: "tools", level: 88 },
];

const projectsList: Project[] = [
  { 
    name: "cyber-vault-db", 
    desc: "A secure, encrypted cloud persistence gateway", 
    stack: "React, Node, Redis",
    details: "Built a fully-featured mock security manager demonstrating hardware security keys, OAuth authentication proxying, and realtime encrypted streams.",
    githubUrl: "#",
    liveUrl: "#"
  },
  { 
    name: "neural-chat-deck", 
    desc: "Vibrant serverless workspace for Gemini LLM control", 
    stack: "TypeScript, Tailwind, Express",
    details: "An immersive interface utilizing model streaming capabilities, function calling pipelines, and secure serverside API proxy nodes.",
    githubUrl: "#",
    liveUrl: "#"
  },
  { 
    name: "quantum-task-grid", 
    desc: "Productivity terminal for distributed engineering teams", 
    stack: "React, PostgreSQL, Docker",
    details: "Designed custom drag-and-drop workflow layers, complex queries with indexing optimization, and realtime state broadcast sockets.",
    githubUrl: "#",
    liveUrl: "#"
  },
];

const experienceList: Experience[] = [
  { 
    range: "2023 – Present", 
    role: "Freelance Full Stack Engineer", 
    company: "Global Cyberdeck Labs",
    note: "Shipping clean React components, robust Node.js backend pipelines, and interactive user interfaces.",
    points: [
      "Architected responsive Next.js storefronts with 95+ performance scores",
      "Created secure server-side API endpoints proxying sensitive service keys",
      "Pioneered responsive UI design with customized motion physics and micro-interactions"
    ]
  },
  { 
    range: "2022 – 2023", 
    role: "Frontend Developer", 
    company: "Pixel Craft Technologies",
    note: "Specializing in high-performance component systems, animation controllers, and atomic styling.",
    points: [
      "Maintained a modular component library utilized across 4 enterprise web products",
      "Refactored state management architectures, cutting bundle load speeds by 24%",
      "Collaborated with UX leads to craft interactive dashboard visuals and animations"
    ]
  },
  { 
    range: "2021 – 2022", 
    role: "Web Engineering Intern", 
    company: "Byte Modernization Inc.",
    note: "Legacy modernization, database optimization, and PHP system maintenance.",
    points: [
      "Migrated tabular dashboard views to flexible flexbox/grid responsive layouts",
      "Optimized slow SQL queries via composite indices, reducing API latency by 15%",
      "Created test coverage nodes for mission-critical client checkout workflows"
    ]
  },
];

// Sound Synthesizer Controller using Web Audio API
const playMechanicalClick = () => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Create random variation for natural feel
    const pitch = 800 + Math.random() * 400;
    const duration = 0.04 + Math.random() * 0.02;
    
    // Synthesizing a mechanical typewriter 'click'
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const bandpass = audioCtx.createBiquadFilter();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + duration);
    
    bandpass.type = "bandpass";
    bandpass.frequency.value = 1500;
    bandpass.Q.value = 5;
    
    gain.gain.setValueAtTime(0.012, audioCtx.currentTime); // Keep it subtle and comfortable
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    
    osc.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Ignore audio failures if browser blocks or doesn't support Web Audio
  }
};

export default function App() {
  // Config & State
  const [theme, setTheme] = useState<"green" | "amber" | "cyan">("green");
  const [matrixActive, setMatrixActive] = useState<boolean>(true);
  const [scanlinesActive, setScanlinesActive] = useState<boolean>(true);
  const [flickerActive, setFlickerActive] = useState<boolean>(true);
  const [gridActive, setGridActive] = useState<boolean>(true);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(false);
  
  const [inputValue, setInputValue] = useState<string>("");
  const [commandHistory, setCommandHistory] = useState<HistoryItem[]>([]);
  const [bootCompleted, setBootCompleted] = useState<boolean>(false);
  const [uptimeSeconds, setUptimeSeconds] = useState<number>(0);
  const [cpuSimLoad, setCpuSimLoad] = useState<number>(12);
  const [pingSim, setPingSim] = useState<number>(24);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus terminal input
  const focusInput = () => {
    if (inputRef.current) inputRef.current.focus();
  };

  // Sound play wrapper
  const triggerAudioClick = () => {
    if (audioEnabled) {
      playMechanicalClick();
    }
  };

  // Simulated live uptime & resources
  useEffect(() => {
    const timer = setInterval(() => {
      setUptimeSeconds(prev => prev + 1);
      // Randomize simulator stats
      if (Math.random() > 0.7) {
        setCpuSimLoad(Math.floor(8 + Math.random() * 18));
      }
      if (Math.random() > 0.85) {
        setPingSim(Math.floor(21 + Math.random() * 8));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format uptime (HH:MM:SS)
  const formatUptime = (totalSecs: number) => {
    const h = Math.floor(totalSecs / 3600).toString().padStart(2, "0");
    const m = Math.floor((totalSecs % 3600) / 60).toString().padStart(2, "0");
    const s = (totalSecs % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  // Scroll to bottom on history change
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [commandHistory, bootCompleted]);

  // Command Execution Handler
  const executeCommand = (cmdStr: string) => {
    const cleanCmd = cmdStr.trim().toLowerCase();
    if (!cleanCmd) return;

    triggerAudioClick();

    // 1. Log input command
    const inputItem: HistoryItem = {
      id: Math.random().toString(),
      command: cmdStr,
      type: "input"
    };

    let outputComponent: React.ReactNode = null;

    const parts = cleanCmd.split(" ");
    const primaryCmd = parts[0];
    const arg = parts.slice(1).join(" ");

    // 2. Compute Output Component based on command
    switch (primaryCmd) {
      case "help":
      case "?":
        outputComponent = <HelpOutput themeColor={theme} />;
        break;
      case "clear":
      case "cls":
        setCommandHistory([]);
        setInputValue("");
        return;
      case "about":
        outputComponent = <AboutOutput themeColor={theme} />;
        break;
      case "skills":
        outputComponent = <SkillsOutput themeColor={theme} filterArg={arg} />;
        break;
      case "projects":
        outputComponent = <ProjectsOutput themeColor={theme} filterArg={arg} />;
        break;
      case "experience":
        outputComponent = <ExperienceOutput themeColor={theme} />;
        break;
      case "sysinfo":
        outputComponent = (
          <SysInfoOutput 
            themeColor={theme} 
            uptime={formatUptime(uptimeSeconds)} 
            cpu={cpuSimLoad} 
            ping={pingSim} 
          />
        );
        break;
      case "contact":
        outputComponent = <ContactOutput themeColor={theme} triggerAudioClick={triggerAudioClick} />;
        break;
      case "matrix":
        if (arg === "off" || arg === "0") {
          setMatrixActive(false);
          outputComponent = <div className="text-gray-500 mt-1">Matrix backdrop deactivated.</div>;
        } else if (arg === "on" || arg === "1") {
          setMatrixActive(true);
          outputComponent = <div className="text-terminal-green mt-1">Matrix backdrop activated.</div>;
        } else {
          setMatrixActive(prev => !prev);
          outputComponent = (
            <div className="mt-1">
              Matrix background toggled: <span className={matrixActive ? "text-red-500" : "text-terminal-green font-bold"}>{!matrixActive ? "ON" : "OFF"}</span>. Type <code className="text-gray-400">"matrix on"</code> or <code className="text-gray-400">"matrix off"</code>.
            </div>
          );
        }
        break;
      case "audio":
        if (arg === "off" || arg === "0") {
          setAudioEnabled(false);
          outputComponent = <div className="text-gray-500 mt-1">Mechanical keystroke sound deactivated.</div>;
        } else if (arg === "on" || arg === "1") {
          setAudioEnabled(true);
          outputComponent = <div className="text-terminal-green mt-1">Mechanical keystroke sound activated! Type anything to test.</div>;
        } else {
          const next = !audioEnabled;
          setAudioEnabled(next);
          outputComponent = (
            <div className="mt-1">
              Audio feedback toggled: <span className={next ? "text-terminal-green font-bold" : "text-red-500"}>{next ? "ENABLED" : "DISABLED"}</span>.
            </div>
          );
        }
        break;
      case "secret":
        outputComponent = <SecretGameOutput themeColor={theme} triggerAudioClick={triggerAudioClick} />;
        break;
      case "theme":
        if (arg === "green") {
          setTheme("green");
          outputComponent = <div className="text-terminal-green mt-1">Theme updated to toxic green terminal environment.</div>;
        } else if (arg === "amber") {
          setTheme("amber");
          outputComponent = <div className="text-terminal-amber mt-1">Theme updated to vintage amber phosphor deck.</div>;
        } else if (arg === "cyan") {
          setTheme("cyan");
          outputComponent = <div className="text-terminal-cyan mt-1">Theme updated to sleek cyberpunk cyan terminal.</div>;
        } else {
          outputComponent = (
            <div className="mt-1 text-gray-400">
              Please specify a valid theme: <code className="text-terminal-green">theme green</code>, <code className="text-terminal-amber">theme amber</code>, or <code className="text-terminal-cyan">theme cyan</code>.
            </div>
          );
        }
        break;
      default:
        outputComponent = (
          <div className="text-red-400 mt-1 font-mono">
            Command not found: <span className="underline">{primaryCmd}</span>. Type <span className="text-white bg-red-950 px-1 rounded font-bold cursor-pointer" onClick={() => executeCommand("help")}>"help"</span> or click terminal guide buttons.
          </div>
        );
        break;
    }

    const outputItem: HistoryItem = {
      id: (Math.random() + 1).toString(),
      type: "output",
      component: outputComponent
    };

    setCommandHistory(prev => [...prev, inputItem, outputItem]);
    setInputValue("");
  };

  // Keyboard Enter handler
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(inputValue);
    } else {
      triggerAudioClick();
    }
  };

  // Handle auto boot sequence
  const [bootLines, setBootLines] = useState<string[]>([]);
  const bootMessages = [
    "LOADING DECK OS Core v4.12...",
    "ESTABLISHING SECURE CONNECTION PROXIES...",
    "SYNCHRONIZING SECURE KEYSTORE NETWORKS...",
    "RESOLVING AGENT SHELL HOSTNAME: " + DEV_HANDLE,
    "UPTIME STABILIZED. COLD START SEQUENCE SCRIPT COMPLETED.",
    "READY. TYPE 'help' FOR THE COMMAND CONSOLE SYSTEM MAN."
  ];

  useEffect(() => {
    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < bootMessages.length) {
        setBootLines(prev => [...prev, bootMessages[currentIdx]]);
        currentIdx++;
      } else {
        clearInterval(interval);
        setBootCompleted(true);
        // Pre-populate console with help to guide the visitor
        setCommandHistory([
          {
            id: "initial-welcome",
            type: "output",
            component: (
              <div className="space-y-4 font-mono">
                <div className="text-center md:text-left mb-2 text-xs md:text-sm text-gray-500 border-b border-zinc-800 pb-2">
                  [ DECK OS SHIFT-SHELL SECURE PROTOCOL v4.12 - PORT 3000 ]
                </div>
                
                {/* ASCII Art */}
                <pre className="hidden sm:block text-[10px] md:text-xs leading-none text-terminal-green filter drop-shadow-[0_0_2px_rgba(57,255,20,0.4)] overflow-x-auto whitespace-pre font-bold select-none">
{`   _  _  _____  _____  ____      _    _        _     _      __  __ 
  | \\| |/ _ \\ \\/ / _ \\|  _ \\    / \\  | |      / \\   | |    |  \\/  |
  | .\` | | | \\  / | | | |_) |  / _ \\ | |     / _ \\  | |    | |\\/| |
  | |\\  | |_| /  \\ |_| |  _ <  / ___ \\| |___ / ___ \\ | |___ | |  | |
  |_| \\_|\\___/_/\\_\\___/|_| \\_\\/_/   \\_\\_____/_/   \\_\\_____||_|  |_|`}
                </pre>

                <div className="sm:hidden block text-center font-display font-black text-xl tracking-wider text-terminal-green">
                  *** NOOR_ALAM ***
                </div>

                <p className="text-sm leading-relaxed max-w-2xl text-zinc-300">
                  Welcome to my interactive cyberdeck terminal portfolio. I am a <strong className="text-white">Full Stack Engineer</strong> crafting high-performance interfaces, dynamic server applications, and persistent storage networks.
                </p>

                <div className="p-3 border border-dashed border-zinc-800 rounded bg-black/60 max-w-xl text-xs space-y-1">
                  <div className="text-zinc-400 font-semibold uppercase tracking-wider text-[10px] mb-1">Available shell interaction protocols:</div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-zinc-300">
                    <div>• <span className="font-bold text-white hover:underline cursor-pointer" onClick={() => executeCommand("about")}>about</span>: read developer bio</div>
                    <div>• <span className="font-bold text-white hover:underline cursor-pointer" onClick={() => executeCommand("skills")}>skills</span>: view technical array</div>
                    <div>• <span className="font-bold text-white hover:underline cursor-pointer" onClick={() => executeCommand("projects")}>projects</span>: inspect catalog</div>
                    <div>• <span className="font-bold text-white hover:underline cursor-pointer" onClick={() => executeCommand("experience")}>experience</span>: view career logs</div>
                    <div>• <span className="font-bold text-white hover:underline cursor-pointer" onClick={() => executeCommand("sysinfo")}>sysinfo</span>: hardware logs</div>
                    <div>• <span className="font-bold text-white hover:underline cursor-pointer" onClick={() => executeCommand("contact")}>contact</span>: drop a secure mail</div>
                    <div>• <span className="font-bold text-white hover:underline cursor-pointer" onClick={() => executeCommand("secret")}>secret</span>: retro hacker mini-game</div>
                  </div>
                </div>

                <div className="text-xs text-zinc-500 italic">
                  Tip: Click any highlighted command above, click terminal navigation tags below, or type commands freely in the terminal input field!
                </div>
              </div>
            )
          }
        ]);
      }
    }, 180);
    return () => clearInterval(interval);
  }, []);

  // Set visual theme variables
  const getThemeClass = (target: "text" | "border" | "bg" | "bg-op" | "text-dim" | "accent" | "terminal-glow" | "glow-text") => {
    switch (theme) {
      case "green":
        if (target === "text") return "text-terminal-green";
        if (target === "border") return "border-terminal-green/30 hover:border-terminal-green/80 focus:border-terminal-green";
        if (target === "bg") return "bg-terminal-green";
        if (target === "bg-op") return "bg-terminal-green/10";
        if (target === "text-dim") return "text-terminal-green-dim";
        if (target === "accent") return "text-green-400";
        if (target === "terminal-glow") return "terminal-glow-green";
        if (target === "glow-text") return "glow-text-green";
        return "";
      case "amber":
        if (target === "text") return "text-terminal-amber";
        if (target === "border") return "border-terminal-amber/30 hover:border-terminal-amber/80 focus:border-terminal-amber";
        if (target === "bg") return "bg-terminal-amber";
        if (target === "bg-op") return "bg-terminal-amber/10";
        if (target === "text-dim") return "text-amber-700";
        if (target === "accent") return "text-amber-500";
        if (target === "terminal-glow") return "terminal-glow-amber";
        if (target === "glow-text") return "glow-text-amber";
        return "";
      case "cyan":
        if (target === "text") return "text-terminal-cyan";
        if (target === "border") return "border-terminal-cyan/30 hover:border-terminal-cyan/80 focus:border-terminal-cyan";
        if (target === "bg") return "bg-terminal-cyan";
        if (target === "bg-op") return "bg-terminal-cyan/10";
        if (target === "text-dim") return "text-cyan-700";
        if (target === "accent") return "text-cyan-400";
        if (target === "terminal-glow") return "terminal-glow-cyan";
        if (target === "glow-text") return "glow-text-cyan";
        return "";
    }
  };

  return (
    <div className={`min-h-screen bg-terminal-bg text-zinc-300 font-sans relative overflow-hidden flex flex-col ${scanlinesActive ? "crt-overlay" : ""}`}>
      {/* Background Matrix Rain */}
      {matrixActive && <MatrixRain activeTheme={theme} />}

      {/* Cyberpunk Grid Grid Overlay */}
      {gridActive && <div className="absolute inset-0 cyber-grid pointer-events-none z-[1]" />}

      {/* CRT flicker effect overlay */}
      {flickerActive && <div className="absolute inset-0 pointer-events-none crt-flicker bg-white/[0.005] z-50" />}

      {/* Header HUD: Fixed visual bar at top of workspace */}
      <header className="border-b border-zinc-900 bg-black/90 backdrop-blur-md px-4 py-3 relative z-30 flex flex-wrap items-center justify-between gap-4 text-xs select-none">
        <div className="flex items-center gap-3">
          <Terminal className={`h-4.5 w-4.5 ${getThemeClass("text")} animate-pulse`} />
          <span className="font-display font-bold tracking-wider text-white text-sm">CYBERDECK v4.12</span>
          <span className="px-1.5 py-0.5 bg-zinc-900 text-zinc-400 font-mono rounded text-[10px] uppercase border border-zinc-800">Localhost:3000</span>
        </div>
        
        {/* Dynamic Status Badges */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 font-mono text-zinc-400">
            <Monitor className="h-3.5 w-3.5 text-zinc-500" />
            <span>DISP: <span className={`${getThemeClass("text")} font-bold uppercase`}>{theme} phosphor</span></span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-zinc-400">
            <Wifi className="h-3.5 w-3.5 text-green-500" />
            <span>PING: <span className="text-zinc-200 font-bold">{pingSim} ms</span></span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-zinc-400">
            <Cpu className="h-3.5 w-3.5 text-indigo-400" />
            <span>CPU: <span className="text-zinc-200 font-bold">{cpuSimLoad}%</span></span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-zinc-400">
            <Calendar className="h-3.5 w-3.5 text-yellow-500" />
            <span>UPTIME: <span className="text-white font-bold font-mono">{formatUptime(uptimeSeconds)}</span></span>
          </div>
        </div>
      </header>

      {/* Main Workspace Frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 overflow-hidden">
        
        {/* LEFT PANEL: Control HUD & Realtime Hardware status (Desktop sidebar, mobile collapsable) */}
        <section className="lg:col-span-4 xl:col-span-3 flex flex-col gap-6">
          
          {/* Quick Info Terminal card */}
          <div className="p-4 border border-zinc-900 bg-black/85 backdrop-blur-sm rounded-lg flex flex-col gap-4 select-none">
            <div className="flex items-center gap-2 border-b border-zinc-900 pb-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <h2 className="font-display font-semibold text-white tracking-wide text-xs uppercase">Hacker Node Status</h2>
            </div>

            {/* Simulated Pixel-Art Avatar or Terminal Portrait */}
            <div className="relative border border-zinc-800 rounded bg-zinc-950 p-3 flex flex-col items-center justify-center overflow-hidden group">
              <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-[2]`} />
              
              {/* ASCII Portrait placeholder */}
              <pre className={`text-[6px] leading-[1.1] font-mono select-none ${getThemeClass("text")} opacity-70 group-hover:opacity-100 transition-opacity duration-300 z-[1]`}>
{`     _______________________
    /  __________________   \\
   /  /                  \\   \\
  |  |    ░░░░░  ░░░░░    |  |
  |  |   ░░▒▒▒▒░░▒▒▒▒░░   |  |
  |  |   ░▒████▒▒████▒░   |  |
  |  |   ░▒██████████▒░   |  |
  |  |    ░▒████████▒░    |  |
  |  |      ░▒████▒░      |  |
  |  |        ░▒░         |  |
   \\  \\__________________/   /
    \\_______________________/`}
              </pre>

              <div className="text-center mt-2 z-10">
                <div className="font-bold text-white text-sm font-display tracking-wider">{DEV_NAME}</div>
                <div className="text-[10px] text-zinc-500 font-mono font-medium mt-0.5 uppercase tracking-widest">{DEV_ROLE}</div>
              </div>
            </div>

            {/* Direct Social Links HUD */}
            <div className="grid grid-cols-4 gap-2 text-center">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 rounded text-zinc-400 hover:text-white transition-all flex justify-center" title="GitHub Proxy">
                <Github className="h-4 w-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 rounded text-zinc-400 hover:text-white transition-all flex justify-center" title="LinkedIn Connection">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 rounded text-zinc-400 hover:text-white transition-all flex justify-center" title="Twitter Channel">
                <Twitter className="h-4 w-4" />
              </a>
              <a href={`mailto:${DEV_EMAIL}`} className="p-2 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 rounded text-zinc-400 hover:text-white transition-all flex justify-center" title="Mail Pipeline">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* FX Settings & Cyberdeck Control Center */}
          <div className="p-4 border border-zinc-900 bg-black/85 backdrop-blur-sm rounded-lg flex flex-col gap-4 select-none">
            <div className="flex items-center gap-2 border-b border-zinc-900 pb-2">
              <Layers className={`h-4 w-4 ${getThemeClass("text")}`} />
              <h2 className="font-display font-semibold text-white tracking-wide text-xs uppercase">Device Configuration</h2>
            </div>

            <div className="space-y-3.5 text-xs font-mono">
              {/* Theme Selector */}
              <div className="flex flex-col gap-1.5">
                <span className="text-zinc-500">Phosphor Tone:</span>
                <div className="grid grid-cols-3 gap-2">
                  <button 
                    onClick={() => { setTheme("green"); triggerAudioClick(); }}
                    className={`px-2 py-1.5 rounded text-[10px] uppercase font-bold border transition-all ${theme === "green" ? "bg-green-950/40 text-terminal-green border-terminal-green" : "bg-zinc-950 text-zinc-500 border-zinc-900 hover:border-zinc-800"}`}
                  >
                    Toxic Green
                  </button>
                  <button 
                    onClick={() => { setTheme("amber"); triggerAudioClick(); }}
                    className={`px-2 py-1.5 rounded text-[10px] uppercase font-bold border transition-all ${theme === "amber" ? "bg-amber-950/40 text-terminal-amber border-terminal-amber" : "bg-zinc-950 text-zinc-500 border-zinc-900 hover:border-zinc-800"}`}
                  >
                    Amber Gold
                  </button>
                  <button 
                    onClick={() => { setTheme("cyan"); triggerAudioClick(); }}
                    className={`px-2 py-1.5 rounded text-[10px] uppercase font-bold border transition-all ${theme === "cyan" ? "bg-cyan-950/40 text-terminal-cyan border-terminal-cyan" : "bg-zinc-950 text-zinc-500 border-zinc-900 hover:border-zinc-800"}`}
                  >
                    Cyber Cyan
                  </button>
                </div>
              </div>

              <hr className="border-zinc-900" />

              {/* Toggles */}
              <div className="space-y-2">
                {/* Audio click */}
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    {audioEnabled ? <Volume2 className="h-3.5 w-3.5 text-zinc-300" /> : <VolumeX className="h-3.5 w-3.5 text-zinc-600" />}
                    Mechanical Sounds
                  </span>
                  <button 
                    onClick={() => setAudioEnabled(!audioEnabled)}
                    className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold border ${audioEnabled ? "bg-green-950/30 text-green-400 border-green-800" : "bg-zinc-950 text-zinc-500 border-zinc-900"}`}
                  >
                    {audioEnabled ? "ON" : "OFF"}
                  </button>
                </div>

                {/* Matrix Toggle */}
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-zinc-500" />
                    Matrix Rain
                  </span>
                  <button 
                    onClick={() => setMatrixActive(!matrixActive)}
                    className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold border ${matrixActive ? "bg-green-950/30 text-green-400 border-green-800" : "bg-zinc-950 text-zinc-500 border-zinc-900"}`}
                  >
                    {matrixActive ? "ON" : "OFF"}
                  </button>
                </div>

                {/* Scanline Toggle */}
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-zinc-500" />
                    CRT Scanlines
                  </span>
                  <button 
                    onClick={() => setScanlinesActive(!scanlinesActive)}
                    className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold border ${scanlinesActive ? "bg-green-950/30 text-green-400 border-green-800" : "bg-zinc-950 text-zinc-500 border-zinc-900"}`}
                  >
                    {scanlinesActive ? "ON" : "OFF"}
                  </button>
                </div>

                {/* Flicker Toggle */}
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5 text-zinc-500" />
                    CRT Flicker
                  </span>
                  <button 
                    onClick={() => setFlickerActive(!flickerActive)}
                    className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold border ${flickerActive ? "bg-green-950/30 text-green-400 border-green-800" : "bg-zinc-950 text-zinc-500 border-zinc-900"}`}
                  >
                    {flickerActive ? "ON" : "OFF"}
                  </button>
                </div>

                {/* Grid Overlay Toggle */}
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <Code className="h-3.5 w-3.5 text-zinc-500" />
                    Cyber Grid
                  </span>
                  <button 
                    onClick={() => setGridActive(!gridActive)}
                    className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold border ${gridActive ? "bg-green-950/30 text-green-400 border-green-800" : "bg-zinc-950 text-zinc-500 border-zinc-900"}`}
                  >
                    {gridActive ? "ON" : "OFF"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT PANEL: Interactive Terminal & Console (occupies remaining space) */}
        <section className="lg:col-span-8 xl:col-span-9 flex flex-col h-[700px] lg:h-[780px] border border-zinc-900 rounded-lg overflow-hidden bg-black/90 backdrop-blur-md relative z-10 flex-1 shadow-2xl">
          
          {/* Terminal Title Chrome bar */}
          <div className="bg-zinc-950/95 border-b border-zinc-900 px-4 py-2 flex items-center justify-between select-none shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors cursor-pointer" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors cursor-pointer" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 hover:bg-green-500 transition-colors cursor-pointer" />
            </div>
            <div className="font-mono text-[11px] text-zinc-500 flex items-center gap-1.5">
              <span className={getThemeClass("text-dim")}>ssh</span>
              <span>{DEV_HANDLE}@cyberdeck: ~</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-1.5 py-0.5 bg-black text-[9px] font-mono border ${getThemeClass("border")} rounded font-semibold tracking-wider text-zinc-300`}>
                BASH
              </span>
            </div>
          </div>

          {/* Terminal Console output streams */}
          <div 
            onClick={focusInput} 
            className="flex-1 overflow-y-auto p-4 md:p-6 font-mono text-xs md:text-sm space-y-4 scrollbar-terminal bg-black/40"
          >
            {/* Realtime Boot loading logs */}
            <div className="space-y-1">
              {bootLines.map((line, idx) => (
                <div key={idx} className="flex items-center gap-2 text-zinc-500">
                  <span className={`${getThemeClass("text")} text-[10px]`}>[OK]</span>
                  <span>{line}</span>
                </div>
              ))}
              {!bootCompleted && (
                <div className="flex items-center gap-2 text-zinc-400 mt-2">
                  <span className="animate-spin text-zinc-600">⚡</span>
                  <span>Booting main operational node...</span>
                  <Cursor themeColor={theme} />
                </div>
              )}
            </div>

            {/* Interactivity Console Stream */}
            {bootCompleted && (
              <div className="space-y-4">
                {commandHistory.map((item) => (
                  <div key={item.id} className="space-y-2">
                    {/* User typed line */}
                    {item.type === "input" && (
                      <div className="flex items-center gap-2 text-zinc-400 mt-4 border-t border-zinc-950 pt-2">
                        <span className="text-zinc-500 font-bold">$</span>
                        <span className={`${getThemeClass("text")} font-bold font-mono`}>{item.command}</span>
                      </div>
                    )}
                    
                    {/* Output component */}
                    {item.type === "output" && (
                      <motion.div 
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-zinc-300"
                      >
                        {item.component}
                      </motion.div>
                    )}
                  </div>
                ))}
                
                {/* Scroll Anchor */}
                <div ref={terminalEndRef} />
              </div>
            )}
          </div>

          {/* Preset Commands Suggestions Bar (Extremely convenient visual triggers) */}
          {bootCompleted && (
            <div className="px-4 py-2 border-t border-zinc-950 bg-zinc-950/60 overflow-x-auto flex items-center gap-2 select-none shrink-0 whitespace-nowrap scrollbar-terminal">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold pr-1">Fast Commands:</span>
              {[
                { name: "about", desc: "Bio" },
                { name: "skills", desc: "Tech Grid" },
                { name: "projects", desc: "My Work" },
                { name: "experience", desc: "Career Log" },
                { name: "sysinfo", desc: "System HUD" },
                { name: "contact", desc: "Mail" },
                { name: "secret", desc: "Mini-Game" },
                { name: "clear", desc: "Clear SCR" }
              ].map(cmd => (
                <button
                  key={cmd.name}
                  onClick={() => executeCommand(cmd.name)}
                  className={`px-2.5 py-1 text-[10px] font-mono border rounded transition-all cursor-pointer flex items-center gap-1 ${getThemeClass("border")} hover:bg-black text-zinc-300 hover:text-white`}
                >
                  <span className={`${getThemeClass("text")} font-bold`}>./</span>
                  {cmd.name}
                </button>
              ))}
            </div>
          )}

          {/* Terminal Input Line footer */}
          {bootCompleted && (
            <div className="border-t border-zinc-900 bg-zinc-950/90 px-4 py-3 flex items-center gap-2 shrink-0">
              <span className={`font-bold ${getThemeClass("text")} select-none font-mono text-sm`}>
                {DEV_HANDLE}@cyberdeck:~$
              </span>
              <div className="flex-1 flex items-center relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-transparent border-none outline-none ring-0 text-white font-mono text-xs md:text-sm placeholder-zinc-700 caret-transparent"
                  placeholder="Type a command (e.g. 'help', 'skills', 'about')..."
                  autoFocus
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                />
                
                {/* Custom glowing blinking cursor that adapts to the caret position */}
                <div 
                  className={`absolute pointer-events-none blink-cursor w-1.5 h-4 ${getThemeClass("bg")} shadow-lg`}
                  style={{
                    left: `${inputValue.length * 7.4}px`,
                    maxWidth: "100%",
                    display: inputRef.current === document.activeElement ? "block" : "none"
                  }}
                />
              </div>
              <button 
                onClick={() => executeCommand(inputValue)}
                className={`p-1.5 rounded-md hover:bg-zinc-900 text-zinc-500 hover:text-white transition-all cursor-pointer border border-transparent ${inputValue.trim() ? "hover:border-zinc-800" : ""}`}
                title="Execute Command"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </div>
          )}
        </section>
      </main>

      <footer className="py-4 border-t border-zinc-950 bg-black/95 text-center text-[10px] text-zinc-600 font-mono relative z-20 select-none">
        <p>© 2026 {DEV_NAME} — Crafting fast, robust, high-fidelity developer environments end-to-end.</p>
        <p className="mt-1 text-zinc-700">Type <span className="text-zinc-500">"audio on"</span> for tactile retro-mechanical click feedback.</p>
      </footer>
    </div>
  );
}

// ==========================================
// CUSTOM RENDERING COMPONENTS FOR TERMINAL OUTPUTS
// ==========================================

// 1. Help Output Manual
function HelpOutput({ themeColor }: { themeColor: string }) {
  return (
    <div className="p-4 border border-zinc-900 rounded bg-zinc-950/90 space-y-3 font-mono">
      <div className="flex items-center gap-2 border-b border-zinc-900 pb-1.5 text-xs text-white">
        <HelpCircle className="h-4 w-4 text-emerald-400" />
        <span className="font-bold tracking-wider">DECK OS SHELL USER MANUAL</span>
      </div>
      <p className="text-zinc-400 text-xs">
        Welcome! You can interact with this portfolio deck by typing commands or clicking custom presets. Here is the operational system schema:
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-1.5">
          <div className="text-white font-bold tracking-wide uppercase text-[10px] text-zinc-400">Core Directory Nodes:</div>
          <div>• <code className="text-white font-semibold">about</code>: Developer bio, values, and core software stack</div>
          <div>• <code className="text-white font-semibold">skills</code>: Technical metrics grid & specialized utilities</div>
          <div>• <code className="text-white font-semibold">projects</code>: Direct repository catalog and interactive specs</div>
          <div>• <code className="text-white font-semibold">experience</code>: Historic employment log and developer milestones</div>
        </div>
        <div className="space-y-1.5">
          <div className="text-white font-bold tracking-wide uppercase text-[10px] text-zinc-400">System Modifiers:</div>
          <div>• <code className="text-white font-semibold">sysinfo</code>: Live simulated server metrics, load, and ping</div>
          <div>• <code className="text-white font-semibold">contact</code>: Interactive mailing route node</div>
          <div>• <code className="text-white font-semibold">audio on/off</code>: Toggle simulated physical key feedback</div>
          <div>• <code className="text-white font-semibold">theme [color]</code>: Change skin (e.g. green, amber, cyan)</div>
          <div>• <code className="text-white font-semibold">matrix on/off</code>: Toggle digital rain canopy</div>
          <div>• <code className="text-white font-semibold">secret</code>: Launch operational digital cracking game</div>
          <div>• <code className="text-white font-semibold">clear</code>: Clear shell history</div>
        </div>
      </div>
    </div>
  );
}

// 2. About Bio Output
function AboutOutput({ themeColor }: { themeColor: string }) {
  const accentText = themeColor === "green" ? "text-terminal-green" : themeColor === "amber" ? "text-terminal-amber" : "text-terminal-cyan";
  return (
    <div className="p-4 border border-zinc-900 rounded bg-zinc-950/90 space-y-3">
      <div className="flex items-center gap-2 border-b border-zinc-900 pb-1.5 text-xs text-white">
        <Cpu className={`h-4 w-4 ${accentText}`} />
        <span className="font-bold tracking-wider">CORE BIOGRAPHY DIRECTORY</span>
      </div>
      <div className="space-y-3 text-xs md:text-sm leading-relaxed text-zinc-300">
        <p>
          I am a software generalist specializing in full stack engineering. My professional goal is to construct applications that marry elegant, fast interface structures with secure, scalable databases and server pipelines.
        </p>
        <p>
          I am comfortable across the web ecosystem, having spent years developing modular architectures using <strong className="text-white">React, Next.js, Node.js, Express, and PostgreSQL</strong>. I hold a firm belief in clear typing, atomic organization, and semantic code patterns.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs">
          <div className="p-2 border border-zinc-900 rounded bg-black/60">
            <div className={`font-bold ${accentText} uppercase text-[9px] mb-1`}>Front-End Logic</div>
            <p className="text-zinc-400 text-[11px]">Crafting high-contrast layouts, pixel-perfect responsiveness, and smooth fluid animations with Motion.</p>
          </div>
          <div className="p-2 border border-zinc-900 rounded bg-black/60">
            <div className={`font-bold ${accentText} uppercase text-[9px] mb-1`}>Server & API Nodes</div>
            <p className="text-zinc-400 text-[11px]">Developing ultra-fast RESTful nodes, lazy-loaded database schemas, and robust key-security proxies.</p>
          </div>
          <div className="p-2 border border-zinc-900 rounded bg-black/60">
            <div className={`font-bold ${accentText} uppercase text-[9px] mb-1`}>Database Security</div>
            <p className="text-zinc-400 text-[11px]">Executing composite keys, advanced index queries, and transactional safety layers for business logic.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. Technical Skills Output
function SkillsOutput({ themeColor, filterArg }: { themeColor: string; filterArg?: string }) {
  const accentText = themeColor === "green" ? "text-terminal-green" : themeColor === "amber" ? "text-terminal-amber" : "text-terminal-cyan";
  const accentBg = themeColor === "green" ? "bg-terminal-green" : themeColor === "amber" ? "bg-terminal-amber" : "bg-terminal-cyan";
  
  const filtered = filterArg 
    ? skillsList.filter(s => s.category === filterArg.toLowerCase() || s.name.toLowerCase().includes(filterArg.toLowerCase()))
    : skillsList;

  return (
    <div className="p-4 border border-zinc-900 rounded bg-zinc-950/90 space-y-3">
      <div className="flex items-center justify-between border-b border-zinc-900 pb-1.5 text-xs text-white">
        <div className="flex items-center gap-2">
          <Code className={`h-4 w-4 ${accentText}`} />
          <span className="font-bold tracking-wider">TECHNICAL SKILLS MATRIX</span>
        </div>
        <span className="text-[10px] text-zinc-500 uppercase font-mono">Count: {filtered.length} nodes</span>
      </div>

      <p className="text-zinc-400 text-xs">
        My technical competencies parsed across languages, frameworks, and storage schemas:
      </p>

      {/* Skills list render */}
      <div className="space-y-2 pt-1">
        {filtered.map(s => {
          // Bar blocks calculations
          const blocksCount = 20;
          const filled = Math.round((s.level / 100) * blocksCount);
          const empty = blocksCount - filled;
          return (
            <div key={s.name} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center text-xs">
              <span className="md:col-span-4 text-zinc-300 font-bold flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${accentBg}`} />
                {s.name}
              </span>
              <div className="md:col-span-8 flex items-center gap-2 font-mono">
                <span className={`${accentText} tracking-none leading-none select-none text-[11px]`}>
                  {"█".repeat(filled)}
                  <span className="text-zinc-900">{"░".repeat(empty)}</span>
                </span>
                <span className="text-zinc-500 text-[10px]">{s.level}%</span>
                <span className="px-1 py-0.2 bg-zinc-900 text-zinc-500 rounded text-[9px] uppercase font-semibold scale-90">
                  {s.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-yellow-500 text-xs italic">No matching skill nodes found for "{filterArg}". Try typing 'skills frontend' or 'skills language'.</p>
      )}

      <div className="text-[10px] text-zinc-500 border-t border-zinc-900/50 pt-2 flex justify-between">
        <span>Syntax: skills [category]</span>
        <span>Categories: language, frontend, backend, database, tools</span>
      </div>
    </div>
  );
}

// 4. Projects Directory Output
function ProjectsOutput({ themeColor, filterArg }: { themeColor: string; filterArg?: string }) {
  const accentText = themeColor === "green" ? "text-terminal-green" : themeColor === "amber" ? "text-terminal-amber" : "text-terminal-cyan";
  const accentBorder = themeColor === "green" ? "border-terminal-green/25" : themeColor === "amber" ? "border-terminal-amber/25" : "border-terminal-cyan/25";
  const hoverAccentBorder = themeColor === "green" ? "group-hover:border-terminal-green/60" : themeColor === "amber" ? "group-hover:border-terminal-amber/60" : "group-hover:border-terminal-cyan/60";

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const filtered = filterArg
    ? projectsList.filter(p => p.stack.toLowerCase().includes(filterArg.toLowerCase()) || p.name.toLowerCase().includes(filterArg.toLowerCase()))
    : projectsList;

  return (
    <div className="p-4 border border-zinc-900 rounded bg-zinc-950/90 space-y-3">
      <div className="flex items-center justify-between border-b border-zinc-900 pb-1.5 text-xs text-white">
        <div className="flex items-center gap-2">
          <Terminal className={`h-4 w-4 ${accentText}`} />
          <span className="font-bold tracking-wider">PROJECT CATALOG DIRECTORY</span>
        </div>
        <span className="text-[10px] text-zinc-500 font-mono uppercase">Filter: {filterArg || "ALL"}</span>
      </div>

      <p className="text-zinc-400 text-xs">
        Selected engineering deployments demonstrating security protocols and full stack integration modules:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
        {filtered.map((proj, idx) => (
          <div 
            key={proj.name} 
            className={`p-3 border ${accentBorder} ${hoverAccentBorder} rounded bg-black/60 hover:bg-zinc-950/95 transition-all group relative flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className={`font-bold font-display text-sm ${accentText} tracking-wide`}>
                  {proj.name}/
                </span>
                <span className="text-[9px] text-zinc-600 font-mono">{proj.stack}</span>
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed mb-3">
                {proj.desc}
              </p>
            </div>

            <div className="space-y-2">
              {/* Expandable Details Box */}
              {expandedIndex === idx && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="p-1.5 bg-zinc-900/60 rounded text-[10px] text-zinc-400 border border-zinc-800 leading-normal"
                >
                  {proj.details}
                </motion.div>
              )}

              <div className="flex items-center justify-between text-[10px] pt-1 border-t border-zinc-900/50">
                <button 
                  onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
                  className="text-zinc-500 hover:text-white underline font-mono cursor-pointer"
                >
                  {expandedIndex === idx ? "[-] Details" : "[+] Details"}
                </button>
                <div className="flex items-center gap-2">
                  <a href={proj.githubUrl} className="text-zinc-400 hover:text-white flex items-center gap-0.5">
                    Git <ExternalLink className="h-2 w-2" />
                  </a>
                  <span className="text-zinc-800">|</span>
                  <a href={proj.liveUrl} className={`${accentText} hover:underline flex items-center gap-0.5`}>
                    Live <ExternalLink className="h-2 w-2" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-yellow-500 text-xs italic">No matching engineering cards found for "{filterArg}". Try typing 'projects react'.</p>
      )}

      <div className="text-[10px] text-zinc-500 pt-1 flex justify-between">
        <span>Syntax: projects [filter]</span>
        <span>Filter options: react, node, postgres, redis, express</span>
      </div>
    </div>
  );
}

// 5. Experience Career Timeline Output
function ExperienceOutput({ themeColor }: { themeColor: string }) {
  const accentText = themeColor === "green" ? "text-terminal-green" : themeColor === "amber" ? "text-terminal-amber" : "text-terminal-cyan";
  const accentBg = themeColor === "green" ? "bg-terminal-green" : themeColor === "amber" ? "bg-terminal-amber" : "bg-terminal-cyan";
  
  return (
    <div className="p-4 border border-zinc-900 rounded bg-zinc-950/90 space-y-4">
      <div className="flex items-center gap-2 border-b border-zinc-900 pb-1.5 text-xs text-white">
        <Calendar className={`h-4 w-4 ${accentText}`} />
        <span className="font-bold tracking-wider">EMPLOYMENT MILESTONES & EXPERIENCE LOG</span>
      </div>

      <p className="text-zinc-400 text-xs">
        Git-log-style timeline visualization tracking career developments and deployment outcomes:
      </p>

      {/* Visual Git Graph representation of Experience */}
      <div className="space-y-4 font-mono text-xs pl-2">
        {experienceList.map((e, idx) => (
          <div key={idx} className="relative pl-6">
            {/* Git node dot and branch vertical line */}
            <div className={`absolute left-1.5 top-1.5 h-2.5 w-2.5 rounded-full ${accentBg} ring-4 ring-zinc-950 z-10 flex items-center justify-center`}>
              <span className="h-1 w-1 bg-black rounded-full" />
            </div>
            {idx !== experienceList.length - 1 && (
              <div className="absolute left-2.5 top-3.5 bottom-[-22px] w-[1px] bg-zinc-800" />
            )}

            {/* Header info */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 mb-1">
              <div className="flex items-baseline gap-2">
                <span className={`font-bold text-sm ${accentText}`}>{e.role}</span>
                <span className="text-[10px] text-zinc-500">@ {e.company}</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded w-fit uppercase font-semibold">
                {e.range}
              </span>
            </div>

            {/* Subtitle note */}
            <p className="text-zinc-500 text-[11px] leading-relaxed italic mb-1.5">
              "{e.note}"
            </p>

            {/* Accomplishment points */}
            <ul className="space-y-1 text-zinc-400 text-[11px] list-disc list-inside">
              {e.points.map((p, pIdx) => (
                <li key={pIdx} className="leading-normal">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// 6. Live System Info Card Output
function SysInfoOutput({ themeColor, uptime, cpu, ping }: { themeColor: string; uptime: string; cpu: number; ping: number }) {
  const accentText = themeColor === "green" ? "text-terminal-green" : themeColor === "amber" ? "text-terminal-amber" : "text-terminal-cyan";
  const accentBg = themeColor === "green" ? "bg-terminal-green" : themeColor === "amber" ? "bg-terminal-amber" : "bg-terminal-cyan";
  
  // Parse user browser info
  const userAgentString = typeof navigator !== 'undefined' ? navigator.userAgent : 'Unknown Agent';
  let browserName = "Secure Agent OS";
  if (userAgentString.includes("Firefox")) browserName = "Firefox Browser Core";
  else if (userAgentString.includes("Chrome")) browserName = "Chrome Agent Node";
  else if (userAgentString.includes("Safari")) browserName = "Safari Core Framework";

  return (
    <div className="p-4 border border-zinc-900 rounded bg-zinc-950/90 space-y-3 font-mono">
      <div className="flex items-center gap-2 border-b border-zinc-900 pb-1.5 text-xs text-white">
        <Monitor className={`h-4 w-4 ${accentText}`} />
        <span className="font-bold tracking-wider">CYBERDECK CORE METRIC SYSTEM</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-1">
        <div className="space-y-2">
          <div className="text-[10px] uppercase text-zinc-500 font-bold tracking-widest border-b border-zinc-900 pb-0.5">Software Agent:</div>
          <div>• Hostname: <span className="text-white font-bold">{DEV_HANDLE}</span></div>
          <div>• Kernel: <span className="text-white font-bold">Linux x86_64 Core-4.12</span></div>
          <div>• Shell: <span className="text-white font-bold">Bash Interactive Protocol</span></div>
          <div>• Browser Engine: <span className={`${accentText} font-bold`}>{browserName}</span></div>
          <div>• Dev Port: <span className="text-yellow-400 font-bold">3000 (Ingress Active)</span></div>
        </div>

        <div className="space-y-2">
          <div className="text-[10px] uppercase text-zinc-500 font-bold tracking-widest border-b border-zinc-900 pb-0.5">Hardware Matrix Status:</div>
          <div>• Core System Uptime: <span className="text-white font-bold">{uptime}</span></div>
          <div>• Ping Latency: <span className="text-green-400 font-bold font-mono">{ping} ms (Connected)</span></div>
          
          {/* Simulated CPU Progress meter */}
          <div>
            <div className="flex justify-between items-center mb-1 text-[11px]">
              <span>CPU Simulator Load:</span>
              <span className="text-zinc-400 font-bold">{cpu}%</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-900 rounded overflow-hidden flex">
              <div className={`h-full ${accentBg}`} style={{ width: `${cpu}%` }} />
            </div>
          </div>

          {/* Simulated RAM Meter */}
          <div>
            <div className="flex justify-between items-center mb-1 text-[11px]">
              <span>Memory Node Allocation:</span>
              <span className="text-zinc-400 font-bold">642 MB / 1024 MB</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-900 rounded overflow-hidden flex">
              <div className={`h-full ${accentBg}`} style={{ width: `62.7%` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 7. Interactive Contact Mailing Node with success triggers
function ContactOutput({ themeColor, triggerAudioClick }: { themeColor: string; triggerAudioClick: () => void }) {
  const accentText = themeColor === "green" ? "text-terminal-green" : themeColor === "amber" ? "text-terminal-amber" : "text-terminal-cyan";
  const accentBg = themeColor === "green" ? "bg-terminal-green" : themeColor === "amber" ? "bg-terminal-amber" : "bg-terminal-cyan";
  const accentBorder = themeColor === "green" ? "border-terminal-green/30 focus-within:border-terminal-green" : themeColor === "amber" ? "border-terminal-amber/30 focus-within:border-terminal-amber" : "border-terminal-cyan/30 focus-within:border-terminal-cyan";

  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "typing" | "sending" | "sent">("idle");

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;

    triggerAudioClick();
    setStatus("sending");

    // Simulate connection lag
    setTimeout(() => {
      setStatus("sent");
    }, 1500);
  };

  return (
    <div className="p-4 border border-zinc-900 rounded bg-zinc-950/90 space-y-3 font-mono">
      <div className="flex items-center gap-2 border-b border-zinc-900 pb-1.5 text-xs text-white">
        <Mail className={`h-4 w-4 ${accentText}`} />
        <span className="font-bold tracking-wider">MAILING PORTAL DISPATCHER</span>
      </div>

      {status !== "sent" ? (
        <form onSubmit={handleMessageSubmit} className="space-y-3.5 text-xs">
          <p className="text-zinc-400">
            Securely dispatch coordinates directly into my mail buffer pipeline:
          </p>

          <div className={`flex flex-col gap-1.5 p-2 bg-black border ${accentBorder} rounded transition-all`}>
            <label className="text-zinc-500 font-bold uppercase text-[9px] tracking-wider">Sender Mail Header:</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => { setEmail(e.target.value); setStatus("typing"); }}
              className="bg-transparent border-none outline-none ring-0 text-white font-mono placeholder-zinc-700 w-full"
              placeholder="e.g. guest@securenet.io"
              required
            />
          </div>

          <div className={`flex flex-col gap-1.5 p-2 bg-black border ${accentBorder} rounded transition-all`}>
            <label className="text-zinc-500 font-bold uppercase text-[9px] tracking-wider">Payload Message Content:</label>
            <textarea 
              value={message}
              rows={3}
              onChange={(e) => { setMessage(e.target.value); setStatus("typing"); }}
              className="bg-transparent border-none outline-none ring-0 text-white font-mono placeholder-zinc-700 w-full resize-none scrollbar-terminal"
              placeholder="Type your secure transmission text here..."
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={status === "sending" || !email || !message}
            className={`w-full py-2 px-4 rounded ${accentBg} text-black font-bold uppercase text-[10px] tracking-widest hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-40 disabled:pointer-events-none cursor-pointer flex items-center justify-center gap-2`}
          >
            {status === "sending" ? (
              <>
                <span className="animate-spin">🔄</span>
                Routing Transmission packets...
              </>
            ) : (
              <>
                <Send className="h-3 w-3" />
                Dispatch Payload Securely
              </>
            )}
          </button>
        </form>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 border border-zinc-900 rounded bg-black/80 flex flex-col items-center justify-center text-center gap-3 text-xs"
        >
          <div className="h-10 w-10 rounded-full bg-emerald-950 border border-emerald-500 flex items-center justify-center text-emerald-400">
            <Check className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <div className="font-bold text-white text-sm uppercase tracking-wider">TRANSMISSION ESTABLISHED!</div>
            <p className="text-zinc-400">
              Message from <span className="text-emerald-400 font-bold">{email}</span> successfully catalogued and routed securely via virtual SMTP protocols to <span className="text-white font-semibold">{DEV_EMAIL}</span>.
            </p>
          </div>
          <button 
            onClick={() => { setEmail(""); setMessage(""); setStatus("idle"); }}
            className="px-3 py-1 bg-zinc-900 text-zinc-400 border border-zinc-800 rounded hover:text-white hover:bg-zinc-800 font-mono transition-all uppercase text-[9px] cursor-pointer"
          >
            Send New Transmission
          </button>
        </motion.div>
      )}
    </div>
  );
}

// 8. Secret Hacker Game Mini-App Output
function SecretGameOutput({ themeColor, triggerAudioClick }: { themeColor: string; triggerAudioClick: () => void }) {
  const accentText = themeColor === "green" ? "text-terminal-green" : themeColor === "amber" ? "text-terminal-amber" : "text-terminal-cyan";
  const accentBg = themeColor === "green" ? "bg-terminal-green" : themeColor === "amber" ? "bg-terminal-amber" : "bg-terminal-cyan";
  const accentBorder = themeColor === "green" ? "border-terminal-green" : themeColor === "amber" ? "border-terminal-amber" : "border-terminal-cyan";

  const [currentStage, setCurrentStage] = useState<"boot" | "playing" | "success" | "fail">("boot");
  const [guessInput, setGuessInput] = useState<string>("");
  const [attempts, setAttempts] = useState<number>(3);
  
  // Game variables
  const TARGET_PASS = "gemini";
  const CLUE = "The powerful Google generative artificial intelligence model alias.";

  const handleStartGame = () => {
    triggerAudioClick();
    setCurrentStage("playing");
    setAttempts(3);
    setGuessInput("");
  };

  const handleGuessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerAudioClick();

    if (guessInput.trim().toLowerCase() === TARGET_PASS) {
      setCurrentStage("success");
    } else {
      const nextAttempts = attempts - 1;
      if (nextAttempts <= 0) {
        setCurrentStage("fail");
      } else {
        setAttempts(nextAttempts);
        setGuessInput("");
      }
    }
  };

  return (
    <div className="p-4 border border-zinc-900 rounded bg-zinc-950/90 space-y-3 font-mono text-xs">
      <div className="flex items-center gap-2 border-b border-zinc-900 pb-1.5 text-white">
        <Award className={`h-4 w-4 ${accentText} animate-spin`} style={{ animationDuration: "3s" }} />
        <span className="font-bold tracking-wider uppercase">DECK LOCK RECOGNITION SECURITY GAME</span>
      </div>

      {currentStage === "boot" && (
        <div className="space-y-3">
          <p className="text-zinc-400">
            Alert: Cyberdeck mainframe lock protocol has been triggered. You are attempting to crack the terminal sequence passcode to retrieve the golden credential badge!
          </p>
          <div className="p-3 bg-black border border-dashed border-zinc-900 text-zinc-500 rounded space-y-1 text-[11px]">
            <div>• Allowed attempts: 3 attempts before firewall lockout</div>
            <div>• Clue difficulty: Standard generative developer query</div>
          </div>
          <button 
            onClick={handleStartGame}
            className={`px-4 py-2 rounded ${accentBg} text-black font-bold uppercase tracking-wider text-[10px] cursor-pointer hover:brightness-110 active:scale-[0.98] transition-all`}
          >
            Initiate Lock Hack Decode
          </button>
        </div>
      )}

      {currentStage === "playing" && (
        <form onSubmit={handleGuessSubmit} className="space-y-3">
          <p className="text-zinc-400 font-bold">
            FIREWALL CHALLENGE: DECODE AND CRACK THE PASSCODE KEYWORD
          </p>
          <div className="p-3 bg-zinc-950 border border-zinc-900 rounded space-y-1.5">
            <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Encrypted Node Clue:</div>
            <div className="text-white italic text-xs">"{CLUE}"</div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-bold">Attempts left:</span>
            <span className="text-white bg-red-950 border border-red-800 px-1.5 py-0.2 rounded text-[10px] font-bold">
              {attempts} / 3
            </span>
          </div>

          <div className="flex gap-2">
            <input 
              type="text" 
              value={guessInput}
              onChange={(e) => setGuessInput(e.target.value)}
              className="flex-1 bg-black border border-zinc-800 p-2 rounded text-white text-xs outline-none focus:border-zinc-500"
              placeholder="Type decrypt password key..."
              autoFocus
              required
            />
            <button 
              type="submit"
              className={`px-4 py-2 rounded ${accentBg} text-black font-bold uppercase text-[10px] cursor-pointer`}
            >
              RUN DECRYPT
            </button>
          </div>
        </form>
      )}

      {currentStage === "success" && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 border border-emerald-900 bg-emerald-950/20 rounded flex flex-col items-center text-center gap-3"
        >
          <div className="h-10 w-10 rounded-full border border-emerald-500 bg-emerald-900/60 flex items-center justify-center text-emerald-400 text-lg font-bold">
            ✓
          </div>
          <div className="space-y-1">
            <div className="font-bold text-white uppercase text-xs tracking-widest text-emerald-400">ACCESS COMPROMISED - SUCCESS!</div>
            <p className="text-zinc-400 text-[11px] leading-relaxed">
              Mainframe bypassed successfully! The encryption key <strong className="text-white font-mono bg-emerald-900/40 px-1.5 rounded">"gemini"</strong> has decrypted 256-bit hashes. 
            </p>
            <div className="text-[10px] text-emerald-500 font-mono mt-1 select-none">
              [ GOLDEN HACKER CREDENTIAL GRANTED - SECURITY NODE BYPASS APPROVED ]
            </div>
          </div>
          <button 
            onClick={() => setCurrentStage("boot")}
            className="px-3 py-1 bg-zinc-900 text-zinc-400 border border-zinc-800 rounded hover:text-white transition-all text-[9px] uppercase cursor-pointer"
          >
            Play Again
          </button>
        </motion.div>
      )}

      {currentStage === "fail" && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 border border-red-900 bg-red-950/20 rounded flex flex-col items-center text-center gap-3"
        >
          <div className="h-10 w-10 rounded-full border border-red-500 bg-red-900/60 flex items-center justify-center text-red-400 text-lg font-bold">
            ✗
          </div>
          <div className="space-y-1">
            <div className="font-bold text-red-500 uppercase text-xs tracking-widest">FIREWALL LOCKED OUT - TERMINATION!</div>
            <p className="text-zinc-400 text-[11px]">
              Access block registered on core console port 3000. Decryption system bypassed due to excessive incorrect inputs.
            </p>
          </div>
          <button 
            onClick={handleStartGame}
            className="px-3 py-1 bg-zinc-900 text-zinc-400 border border-zinc-800 rounded hover:text-white transition-all text-[9px] uppercase cursor-pointer"
          >
            Restart Decryption Attempt
          </button>
        </motion.div>
      )}
    </div>
  );
}

// 9. Matrix Rain canvas renderer
function MatrixRain({ activeTheme }: { activeTheme: "green" | "amber" | "cyan" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let cols = Math.floor(w / 18);
    let drops = Array(cols).fill(0).map(() => Math.random() * -60);

    const chars = "0101アイウエオカキクケコサシスセソタチツテトナニヌネノ{}<>/;=+-*&%";

    const getRainColor = (opacity: number) => {
      if (activeTheme === "green") return `rgba(57, 255, 20, ${opacity})`;
      if (activeTheme === "amber") return `rgba(255, 176, 0, ${opacity})`;
      return `rgba(0, 240, 255, ${opacity})`;
    };

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      cols = Math.floor(w / 18);
      drops = Array(cols).fill(0).map(() => Math.random() * -60);
    };

    window.addEventListener("resize", resize);

    let frame: number;
    const draw = () => {
      // Semi-transparent black background to leave trails
      ctx.fillStyle = "rgba(5, 7, 5, 0.08)";
      ctx.fillRect(0, 0, w, h);

      ctx.font = "12px monospace";

      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        
        // Slightly brighter color for the leading character
        if (Math.random() > 0.92) {
          ctx.fillStyle = getRainColor(0.85);
        } else {
          ctx.fillStyle = getRainColor(0.24);
        }

        ctx.fillText(char, i * 18, y * 18);

        if (y * 18 > h && Math.random() > 0.98) {
          drops[i] = 0;
        } else {
          drops[i] += 0.45;
        }
      });

      frame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [activeTheme]);

  return (
    <canvas 
      ref={ref} 
      className="fixed inset-0 w-full h-full pointer-events-none opacity-[0.24] z-[2]" 
    />
  );
}

// Typing cursor helper
function Cursor({ themeColor }: { themeColor: string }) {
  const accentBg = themeColor === "green" ? "bg-terminal-green" : themeColor === "amber" ? "bg-terminal-amber" : "bg-terminal-cyan";
  return (
    <span className={`inline-block blink-cursor w-1.5 h-3.5 ${accentBg} ml-1 align-middle`} />
  );
}

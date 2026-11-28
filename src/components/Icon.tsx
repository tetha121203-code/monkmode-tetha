import React from 'react';
import {
  Zap,
  LayoutDashboard,
  BookOpen,
  Dumbbell,
  Map,
  Book,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Plus,
  Check,
  X,
  Trash2,
  Pencil,
  Play,
  ExternalLink,
  Scale,
  Calendar,
  Lock,
  Loader2,
  AlertTriangle,
  CheckSquare,
  Laptop,
  Cpu,
  Sparkles,
  Flame,
  Award,
  BarChart2,
  ListTodo,
  StickyNote,
  Copy,
  Minimize2,
  Maximize2,
  ShieldCheck,
  HeartPulse,
  Sun,
  Moon,
  Activity,
  Info,
  RotateCcw,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';

export const iconMap: Record<string, React.ElementType> = {
  monk: Zap,
  zap: Zap,
  home: LayoutDashboard,
  diary: BookOpen,
  fitness: Dumbbell,
  recovery: HeartPulse,
  shield: ShieldCheck,
  sun: Sun,
  moon: Moon,
  activity: Activity,
  info: Info,
  reset: RotateCcw,
  panelClose: PanelLeftClose,
  panelOpen: PanelLeftOpen,
  map: Map,
  book: Book,
  settings: Settings,
  logout: LogOut,
  chL: ChevronLeft,
  chR: ChevronRight,
  plus: Plus,
  check: Check,
  x: X,
  trash: Trash2,
  pencil: Pencil,
  play: Play,
  ext: ExternalLink,
  scale: Scale,
  cal: Calendar,
  lock: Lock,
  loader: Loader2,
  warn: AlertTriangle,
  habits: CheckSquare,
  laptop: Laptop,
  cpu: Cpu,
  sparkles: Sparkles,
  flame: Flame,
  award: Award,
  chart: BarChart2,
  todo: ListTodo,
  note: StickyNote,
  copy: Copy,
  min: Minimize2,
  max: Maximize2
};

interface IconProps {
  name: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const Icon: React.FC<IconProps> = ({ name, size = 18, className = '', style }) => {
  const Component = iconMap[name] || Zap;
  return <Component size={size} className={className} style={{ display: 'inline-flex', flexShrink: 0, ...style }} />;
};

export const CyberShieldLogo: React.FC<{ size?: number; className?: string }> = ({ size = 26, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ display: 'inline-block', flexShrink: 0 }}
  >
    <defs>
      <linearGradient id="cs_shield_grad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="52%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#10B981" />
      </linearGradient>
      <linearGradient id="cs_inner_fill" x1="14" y1="9" x2="50" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0B1938" />
        <stop offset="100%" stopColor="#040917" />
      </linearGradient>
    </defs>
    <path
      d="M32 6L53 14.8V31.8C53 45.8 44.1 55.9 32 60C19.9 55.9 11 45.8 11 31.8V14.8L32 6Z"
      fill="url(#cs_inner_fill)"
      stroke="url(#cs_shield_grad)"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <path
      d="M21 40V23.5L32 33.5L43 23.5V40"
      stroke="#F8FAFC"
      strokeWidth="3.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M32 14L28.8 22.5H35.2L32 30"
      stroke="#38BDF8"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="32" cy="47.5" r="2.6" fill="#10B981" />
  </svg>
);

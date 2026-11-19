import {
  Bot, Cpu, Dumbbell, FlaskConical, Gamepad2, GraduationCap, Layers, Lightbulb, Music, Repeat, Rocket, Scissors, Search,
  Smartphone, Sparkles, TrendingUp, Circle, type LucideIcon,
} from "lucide-react";

/** Allow-list: content may reference icons by name, but only these ship in the bundle. */
const ICONS: Record<string, LucideIcon> = {
  bot: Bot, cpu: Cpu, dumbbell: Dumbbell, "flask-conical": FlaskConical, "gamepad-2": Gamepad2, "graduation-cap": GraduationCap,
  layers: Layers, lightbulb: Lightbulb, music: Music, repeat: Repeat, rocket: Rocket, scissors: Scissors, search: Search,
  smartphone: Smartphone, sparkles: Sparkles, "trending-up": TrendingUp,
};

export function DynamicIcon({ name, className, size = 20 }: { name?: string; className?: string; size?: number }) {
  const Icon = (name && ICONS[name]) || Circle;
  return <Icon aria-hidden="true" size={size} strokeWidth={1.4} className={className} />;
}

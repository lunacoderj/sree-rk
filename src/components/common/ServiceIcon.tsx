import {
  Smartphone,
  BatteryCharging,
  PlugZap,
  Camera,
  Volume2,
  Settings,
  Droplet,
  Cpu,
} from 'lucide-react';
import type { ServiceItem } from '../../data/services';

interface ServiceIconProps {
  name: ServiceItem['icon'];
  size?: number;
  className?: string;
}

export function ServiceIcon({ name, size = 22, className }: ServiceIconProps) {
  switch (name) {
    case 'smartphone':
      return <Smartphone size={size} className={className} aria-hidden="true" />;
    case 'battery-charging':
      return <BatteryCharging size={size} className={className} aria-hidden="true" />;
    case 'plug-zap':
      return <PlugZap size={size} className={className} aria-hidden="true" />;
    case 'camera':
      return <Camera size={size} className={className} aria-hidden="true" />;
    case 'volume-2':
      return <Volume2 size={size} className={className} aria-hidden="true" />;
    case 'settings':
      return <Settings size={size} className={className} aria-hidden="true" />;
    case 'droplet':
      return <Droplet size={size} className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu size={size} className={className} aria-hidden="true" />;
  }
}

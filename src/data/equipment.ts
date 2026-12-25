export interface EquipmentItem {
  id: string;
  name: string;
  purpose: string;
  description: string;
  image: string;
}

export const EQUIPMENT: EquipmentItem[] = [
  {
    id: 'trinocular-microscope',
    name: 'Trinocular Microscope',
    purpose: 'Micro-level motherboard inspection',
    description:
      'High-clarity magnification used for examining fine PCB tracks, solder joints and miniature IC components during diagnosis and repair.',
    image: '/images/equipment/trinocular-microscope.webp',
  },
  {
    id: 'smd-rework-station',
    name: 'SMD Rework Station',
    purpose: 'IC and motherboard repair',
    description:
      'Temperature-controlled hot-air and soldering station enabling careful removal and placement of surface-mount ICs and connectors.',
    image: '/images/equipment/smd-rework-station.webp',
  },
  {
    id: 'dc-power-supply',
    name: 'DC Power Supply',
    purpose: 'Electrical testing and diagnosis',
    description:
      'Regulated testing unit used to analyze current draw, isolate short circuits and verify board-level power behavior safely.',
    image: '/images/equipment/dc-power-supply.webp',
  },
  {
    id: 'ultrasonic-cleaner',
    name: 'Ultrasonic Cleaner',
    purpose: 'Deep board cleaning',
    description:
      'Used during liquid-damage servicing to clean residue and light oxidation from delicate motherboard areas before testing.',
    image: '/images/equipment/ultrasonic-cleaner.webp',
  },
  {
    id: 'lcd-separator',
    name: 'LCD Separator',
    purpose: 'Display separation and replacement',
    description:
      'Precision heating and separation platform supporting careful removal of damaged display assemblies during screen replacement.',
    image: '/images/equipment/lcd-separator.webp',
  },
];

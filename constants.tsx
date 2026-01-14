
import { NavItem, Service, GalleryItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Advisor', path: '/advisor' },
  { label: 'Contact', path: '/contact' },
  { label: 'Admin', path: '/admin' },
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'NEURAL HAIR MAPPING',
    description: 'Scanning your scalp at a sub-atomic level to create the perfect 3D hair architecture.',
    price: '₵ 250',
    icon: 'ScanFace'
  },
  {
    id: 's2',
    title: 'HOLOGRAPHIC SHAVE',
    description: 'Precision laser-guided grooming for a cleaner finish than physically possible with blades.',
    price: '₵ 180',
    icon: 'Zap'
  },
  {
    id: 's3',
    title: 'CYBER-FADE CLASSIC',
    description: 'The standard of 2050. Gradient blends executed by AI-integrated master stylists.',
    price: '₵ 120',
    icon: 'Scissors'
  },
  {
    id: 's4',
    title: 'NANOTECH TREATMENT',
    description: 'Instant repair for hair follicles using micro-drones and protein synthesis.',
    price: '₵ 350',
    icon: 'Microscope'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: '1', url: 'https://picsum.photos/seed/cyber1/800/800', category: 'FADE', title: 'Neon Pulse Fade' },
  { id: '2', url: 'https://picsum.photos/seed/cyber2/800/800', category: 'SHAVE', title: 'Obsidian Shave' },
  { id: '3', url: 'https://picsum.photos/seed/cyber3/800/800', category: 'STYLE', title: 'Digital Mohawk' },
  { id: '4', url: 'https://picsum.photos/seed/cyber4/800/800', category: 'TREATMENT', title: 'Quantum Glow' },
  { id: '5', url: 'https://picsum.photos/seed/cyber5/800/800', category: 'FADE', title: 'Edge Runner' },
  { id: '6', url: 'https://picsum.photos/seed/cyber6/800/800', category: 'STYLE', title: 'Void Texture' },
];

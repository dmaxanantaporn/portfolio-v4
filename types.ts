export interface ServiceItem {
  id: string;
  title: string;
  iconName: 'Layout' | 'Video' | 'Megaphone' | 'PenTool';
  painHeadline: string;
  problems: string[];
  solution: string;
  result: string;
  ctaText: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;     // URL รูปที่จะนำมาแสดงผล (ระบบสร้างให้อัตโนมัติจาก link)
  link?: string;        // ลิงก์ต้นฉบับ (Google Drive, YouTube, etc.)
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum SkillType {
  Strategy = 'Strategy',
  Design = 'Design',
  Editing = 'Video Editing',
  Communication = 'Communication',
  Speed = 'Speed',
}
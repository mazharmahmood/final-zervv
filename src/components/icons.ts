import {
  Megaphone, Magnet, Target, Share2, Code2, Filter, Palette, Clapperboard, Mail, Database, Workflow,
  ShoppingBag, ClipboardList, Headphones, Settings2, TrendingUp, PenTool, Zap, LifeBuoy,
  Building2, HeartPulse, ShoppingCart, Cpu, Briefcase, Presentation, GraduationCap, Rocket,
  Utensils, UsersRound, Lightbulb, Truck, type LucideIcon,
} from "lucide-react";
import type { CategoryKey } from "@/data/site";

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  "account-based-marketing": Magnet,
  "digital-marketing": Megaphone,
  "lead-generation": Magnet,
  "paid-advertising": Target,
  "social-media-management": Share2,
  "ui-ux-design": Palette,
  "web-development": Code2,
  "ecommerce-store": ShoppingBag,
  "landing-pages-sales-funnels": Filter,
  "graphic-design-branding": Palette,
  "content-creation": Clapperboard,
  "social-media-design": Share2,
  "packaging-concepts": Palette,
  brochures: Filter,
  "logo-design": PenTool,
  "email-sms-marketing": Mail,
  "crm-integration": Database,
  "marketing-automation": Workflow,
  "ecommerce-marketing": ShoppingBag,
  "business-process-marketing": Workflow,
  "organic-content-strategies": TrendingUp,
  "tracking-analytics": Database,
  "administrative-support": ClipboardList,
  "customer-support": Headphones,
  "business-operations-support": Settings2,
};

export const CATEGORY_ICONS: Record<CategoryKey, LucideIcon> = {
  performance: TrendingUp,
  creative: PenTool,
  graphic: Palette,
  automation: Zap,
  seo: Zap,
  support: LifeBuoy,
};

export const INDUSTRY_ICONS: Record<string, LucideIcon> = {
  "real-estate": Building2,
  healthcare: HeartPulse,
  "ecommerce-retail": ShoppingCart,
  "saas-technology": Cpu,
  "professional-services": Briefcase,
  "marketing-agencies": Presentation,
  education: GraduationCap,
  "startups-small-businesses": Rocket,
  "food-beverage": Utensils,
  "hr-recruiting": UsersRound,
  "consulting-firms": Lightbulb,
  logistics: Truck,
};
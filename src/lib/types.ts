export interface DamageItem {
  type: string;
  severity: "minor" | "moderate" | "severe";
  location: string;
  description: string;
  estimatedCost: { min: number; max: number };
  confidence: number;
}

export interface CategoryScore {
  category: string;
  score: number;
  maxScore: number;
  issues: string[];
}

export interface InspectionResult {
  id: string;
  timestamp: string;
  overallScore: number;
  grade: string;
  damages: DamageItem[];
  categories: CategoryScore[];
  summary: string;
  recommendation: "buy" | "negotiate" | "avoid";
  recommendationReason: string;
  estimatedRepairTotal: { min: number; max: number };
  marketValueImpact: number;
  imageAnalyses: ImageAnalysis[];
}

export interface ImageAnalysis {
  imageUrl: string;
  angle: string;
  findings: string[];
  damageCount: number;
}

export interface UploadedImage {
  file: File;
  preview: string;
  angle: string;
}

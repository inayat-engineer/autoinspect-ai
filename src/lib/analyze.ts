import { InspectionResult, DamageItem, CategoryScore, ImageAnalysis } from "./types";

function generateId(): string {
  return `INS-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
}

function calculateGrade(score: number): string {
  if (score >= 95) return "A+";
  if (score >= 90) return "A";
  if (score >= 85) return "A-";
  if (score >= 80) return "B+";
  if (score >= 75) return "B";
  if (score >= 70) return "B-";
  if (score >= 65) return "C+";
  if (score >= 60) return "C";
  if (score >= 55) return "C-";
  if (score >= 50) return "D+";
  if (score >= 45) return "D";
  if (score >= 40) return "D-";
  return "F";
}

function getRecommendation(score: number): {
  rec: "buy" | "negotiate" | "avoid";
  reason: string;
} {
  if (score >= 80) {
    return {
      rec: "buy",
      reason: "Vehicle is in good to excellent condition. Minor issues, if any, are cosmetic and don't affect value significantly.",
    };
  }
  if (score >= 55) {
    return {
      rec: "negotiate",
      reason: `Vehicle has noticeable issues that reduce its value. Use the estimated repair cost of the damages to negotiate a lower price.`,
    };
  }
  return {
    rec: "avoid",
    reason: "Vehicle has significant damage that may indicate structural issues or high repair costs. Consider other options unless the price reflects the condition.",
  };
}

export async function analyzeWithAI(
  images: { base64: string; angle: string }[]
): Promise<InspectionResult> {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ images }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Analysis failed");
  }

  return response.json();
}

export function generateDemoResult(imageCount: number): InspectionResult {
  const id = generateId();

  const allPossibleDamages: DamageItem[] = [
    {
      type: "Scratch",
      severity: "minor",
      location: "Front Bumper",
      description: "Light surface scratch approximately 15cm long on the front bumper. Paint is scuffed but not penetrated to primer.",
      estimatedCost: { min: 50, max: 150 },
      confidence: 92,
    },
    {
      type: "Dent",
      severity: "moderate",
      location: "Rear Right Quarter Panel",
      description: "Medium-sized dent approximately 8cm in diameter on the rear right quarter panel. Paint intact but panel deformation visible.",
      estimatedCost: { min: 200, max: 450 },
      confidence: 88,
    },
    {
      type: "Paint Fade",
      severity: "minor",
      location: "Roof",
      description: "Clear coat degradation and slight paint fading on the roof panel, likely from UV exposure. Common for vehicles 5+ years old.",
      estimatedCost: { min: 100, max: 300 },
      confidence: 85,
    },
    {
      type: "Rust Spot",
      severity: "moderate",
      location: "Left Wheel Arch",
      description: "Surface rust forming around the left rear wheel arch. Approximately 3cm patch. Needs treatment to prevent spread.",
      estimatedCost: { min: 150, max: 350 },
      confidence: 90,
    },
    {
      type: "Cracked Headlight",
      severity: "moderate",
      location: "Front Right",
      description: "Hairline crack in the front right headlight lens. Still functional but moisture ingress may occur over time.",
      estimatedCost: { min: 80, max: 200 },
      confidence: 94,
    },
    {
      type: "Tire Wear",
      severity: "minor",
      location: "Front Tires",
      description: "Uneven tire wear pattern on front tires suggesting possible alignment issue. Approximately 40% tread remaining.",
      estimatedCost: { min: 200, max: 400 },
      confidence: 78,
    },
    {
      type: "Panel Misalignment",
      severity: "severe",
      location: "Front Left Door",
      description: "Front left door panel shows 3-4mm gap inconsistency compared to right side. This may indicate prior collision repair.",
      estimatedCost: { min: 500, max: 1500 },
      confidence: 72,
    },
  ];

  const damageCount = Math.min(
    Math.max(2, Math.floor(Math.random() * 5) + 1),
    allPossibleDamages.length
  );
  const shuffled = [...allPossibleDamages].sort(() => Math.random() - 0.5);
  const damages = shuffled.slice(0, damageCount);

  const totalMinCost = damages.reduce((s, d) => s + d.estimatedCost.min, 0);
  const totalMaxCost = damages.reduce((s, d) => s + d.estimatedCost.max, 0);

  const severeCount = damages.filter((d) => d.severity === "severe").length;
  const moderateCount = damages.filter((d) => d.severity === "moderate").length;
  const minorCount = damages.filter((d) => d.severity === "minor").length;

  const basePenalty = severeCount * 15 + moderateCount * 8 + minorCount * 3;
  const overallScore = Math.max(20, Math.min(100, 100 - basePenalty - Math.floor(Math.random() * 5)));

  const categories: CategoryScore[] = [
    {
      category: "Exterior Body",
      score: Math.max(3, 20 - severeCount * 5 - moderateCount * 3 - minorCount * 1),
      maxScore: 20,
      issues: damages
        .filter((d) => ["Dent", "Scratch", "Panel Misalignment"].includes(d.type))
        .map((d) => `${d.type} on ${d.location}`),
    },
    {
      category: "Paint & Finish",
      score: Math.max(3, 20 - damages.filter((d) => ["Paint Fade", "Rust Spot", "Scratch"].includes(d.type)).length * 5),
      maxScore: 20,
      issues: damages
        .filter((d) => ["Paint Fade", "Rust Spot"].includes(d.type))
        .map((d) => `${d.type} on ${d.location}`),
    },
    {
      category: "Lights & Glass",
      score: damages.some((d) => d.type === "Cracked Headlight") ? 12 : 20,
      maxScore: 20,
      issues: damages
        .filter((d) => d.type === "Cracked Headlight")
        .map((d) => d.description),
    },
    {
      category: "Tires & Wheels",
      score: damages.some((d) => d.type === "Tire Wear") ? 13 : 20,
      maxScore: 20,
      issues: damages
        .filter((d) => d.type === "Tire Wear")
        .map((d) => d.description),
    },
    {
      category: "Structural Integrity",
      score: damages.some((d) => d.type === "Panel Misalignment") ? 8 : 20,
      maxScore: 20,
      issues: damages
        .filter((d) => d.type === "Panel Misalignment")
        .map((d) => `${d.description}`),
    },
  ];

  const imageAnalyses: ImageAnalysis[] = Array.from(
    { length: imageCount },
    (_, i) => {
      const angles = ["Front View", "Rear View", "Left Side", "Right Side", "Interior", "Engine Bay", "Wheels", "Roof"];
      const angle = angles[i % angles.length];
      const angleDamages = damages.filter(() => Math.random() > 0.5);
      return {
        imageUrl: "",
        angle,
        findings: angleDamages.length > 0
          ? angleDamages.map((d) => `Detected ${d.type.toLowerCase()} - ${d.location}`)
          : ["No significant damage detected in this view"],
        damageCount: angleDamages.length,
      };
    }
  );

  const { rec, reason } = getRecommendation(overallScore);

  return {
    id,
    timestamp: new Date().toISOString(),
    overallScore,
    grade: calculateGrade(overallScore),
    damages,
    categories,
    summary: `Analysis of ${imageCount} image${imageCount > 1 ? "s" : ""} reveals ${damages.length} issue${damages.length !== 1 ? "s" : ""}: ${severeCount} severe, ${moderateCount} moderate, ${minorCount} minor. ${
      severeCount > 0
        ? "Structural concerns detected that warrant professional inspection."
        : moderateCount > 0
          ? "Vehicle shows signs of wear but no critical structural issues."
          : "Vehicle appears to be in good cosmetic condition."
    }`,
    recommendation: rec,
    recommendationReason: reason,
    estimatedRepairTotal: { min: totalMinCost, max: totalMaxCost },
    marketValueImpact: -(totalMinCost + totalMaxCost) / 2,
    imageAnalyses,
  };
}

export { calculateGrade, getRecommendation, generateId };

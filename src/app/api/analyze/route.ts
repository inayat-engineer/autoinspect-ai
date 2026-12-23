import { NextRequest, NextResponse } from "next/server";
import {
  generateId,
  calculateGrade,
  getRecommendation,
  generateDemoResult,
} from "@/lib/analyze";
import type {
  DamageItem,
  CategoryScore,
  ImageAnalysis,
  InspectionResult,
} from "@/lib/types";

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

const ANALYSIS_PROMPT = `You are an expert automotive inspector AI. Analyze the provided car image(s) for damage, wear, and condition issues.

For each image, identify ALL visible issues including:
- Dents (size, location, severity)
- Scratches (length, depth, location)
- Rust or corrosion (location, extent)
- Paint damage (fading, peeling, chips, mismatched colors)
- Cracked or damaged lights
- Tire condition (wear, damage)
- Panel misalignment (suggesting prior collision)
- Glass damage (chips, cracks)
- Missing or damaged trim pieces
- Interior wear (if visible)

Return your analysis as a JSON object with this exact structure:
{
  "damages": [
    {
      "type": "string (e.g., Scratch, Dent, Rust, Paint Damage, etc.)",
      "severity": "minor|moderate|severe",
      "location": "string (e.g., Front Bumper, Left Door)",
      "description": "string (detailed description of the issue)",
      "estimatedCost": { "min": number, "max": number },
      "confidence": number (0-100, your confidence in this finding)
    }
  ],
  "imageAnalyses": [
    {
      "angle": "string (detected viewing angle)",
      "findings": ["string array of findings for this specific image"],
      "damageCount": number
    }
  ],
  "summary": "string (2-3 sentence overall summary)"
}

Be thorough but accurate. Only report issues you can actually see. Estimate repair costs in USD. If the image quality is poor or angle doesn't show much, note that. Rate your confidence honestly.`;

export async function POST(request: NextRequest) {
  try {
    const { images } = await request.json();

    if (!images || !Array.isArray(images) || images.length === 0) {
      return NextResponse.json(
        { error: "No images provided" },
        { status: 400 }
      );
    }

    if (!ANTHROPIC_API_KEY) {
      const result = generateDemoResult(images.length);
      return NextResponse.json(result);
    }

    const imageContent = images.map(
      (img: { base64: string; angle: string }) => ({
        type: "image" as const,
        source: {
          type: "base64" as const,
          media_type: "image/jpeg" as const,
          data: img.base64.replace(/^data:image\/\w+;base64,/, ""),
        },
      })
    );

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        messages: [
          {
            role: "user",
            content: [
              ...imageContent,
              {
                type: "text",
                text: ANALYSIS_PROMPT,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      console.error("Anthropic API error:", errBody);
      const result = generateDemoResult(images.length);
      return NextResponse.json(result);
    }

    const aiResponse = await response.json();
    const textContent = aiResponse.content?.find(
      (c: { type: string }) => c.type === "text"
    );

    if (!textContent) {
      const result = generateDemoResult(images.length);
      return NextResponse.json(result);
    }

    const jsonMatch = textContent.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      const result = generateDemoResult(images.length);
      return NextResponse.json(result);
    }

    const aiData = JSON.parse(jsonMatch[0]);
    const damages: DamageItem[] = (aiData.damages || []).map(
      (d: DamageItem) => ({
        type: d.type || "Unknown",
        severity: d.severity || "minor",
        location: d.location || "Unknown",
        description: d.description || "",
        estimatedCost: d.estimatedCost || { min: 50, max: 200 },
        confidence: d.confidence || 70,
      })
    );

    const severeCount = damages.filter((d) => d.severity === "severe").length;
    const moderateCount = damages.filter(
      (d) => d.severity === "moderate"
    ).length;
    const minorCount = damages.filter((d) => d.severity === "minor").length;
    const basePenalty = severeCount * 15 + moderateCount * 8 + minorCount * 3;
    const overallScore = Math.max(20, Math.min(100, 100 - basePenalty));

    const totalMinCost = damages.reduce(
      (s, d) => s + d.estimatedCost.min,
      0
    );
    const totalMaxCost = damages.reduce(
      (s, d) => s + d.estimatedCost.max,
      0
    );

    const categories: CategoryScore[] = [
      {
        category: "Exterior Body",
        score: Math.max(
          3,
          20 -
            damages.filter((d) =>
              ["Dent", "Scratch", "Panel Misalignment"].includes(d.type)
            ).length *
              5
        ),
        maxScore: 20,
        issues: damages
          .filter((d) =>
            ["Dent", "Scratch", "Panel Misalignment"].includes(d.type)
          )
          .map((d) => `${d.type} on ${d.location}`),
      },
      {
        category: "Paint & Finish",
        score: Math.max(
          3,
          20 -
            damages.filter((d) =>
              ["Paint Damage", "Paint Fade", "Rust", "Rust Spot"].includes(
                d.type
              )
            ).length *
              5
        ),
        maxScore: 20,
        issues: damages
          .filter((d) =>
            ["Paint Damage", "Paint Fade", "Rust", "Rust Spot"].includes(
              d.type
            )
          )
          .map((d) => `${d.type} on ${d.location}`),
      },
      {
        category: "Lights & Glass",
        score: Math.max(
          3,
          20 -
            damages.filter((d) =>
              [
                "Cracked Headlight",
                "Light Damage",
                "Glass Damage",
              ].includes(d.type)
            ).length *
              7
        ),
        maxScore: 20,
        issues: damages
          .filter((d) =>
            ["Cracked Headlight", "Light Damage", "Glass Damage"].includes(
              d.type
            )
          )
          .map((d) => d.description),
      },
      {
        category: "Tires & Wheels",
        score: Math.max(
          3,
          20 -
            damages.filter((d) =>
              ["Tire Wear", "Wheel Damage"].includes(d.type)
            ).length *
              6
        ),
        maxScore: 20,
        issues: damages
          .filter((d) => ["Tire Wear", "Wheel Damage"].includes(d.type))
          .map((d) => d.description),
      },
      {
        category: "Structural Integrity",
        score: Math.max(
          3,
          20 -
            damages.filter((d) =>
              ["Panel Misalignment", "Frame Damage"].includes(d.type)
            ).length *
              10
        ),
        maxScore: 20,
        issues: damages
          .filter((d) =>
            ["Panel Misalignment", "Frame Damage"].includes(d.type)
          )
          .map((d) => d.description),
      },
    ];

    const imageAnalyses: ImageAnalysis[] = (aiData.imageAnalyses || []).map(
      (ia: ImageAnalysis, i: number) => ({
        imageUrl: "",
        angle: ia.angle || `Image ${i + 1}`,
        findings:
          ia.findings || ["Analysis complete"],
        damageCount: ia.damageCount || 0,
      })
    );

    const { rec, reason } = getRecommendation(overallScore);

    const result: InspectionResult = {
      id: generateId(),
      timestamp: new Date().toISOString(),
      overallScore,
      grade: calculateGrade(overallScore),
      damages,
      categories,
      summary:
        aiData.summary ||
        `Analysis complete. Found ${damages.length} issues.`,
      recommendation: rec,
      recommendationReason: reason,
      estimatedRepairTotal: { min: totalMinCost, max: totalMaxCost },
      marketValueImpact: -(totalMinCost + totalMaxCost) / 2,
      imageAnalyses,
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Analysis failed. Please try again." },
      { status: 500 }
    );
  }
}

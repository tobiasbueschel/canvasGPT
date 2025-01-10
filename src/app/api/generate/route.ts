import { NextResponse } from "next/server";
import { OpenAI } from "openai";
import { zodResponseFormat } from "openai/helpers/zod";
import { z } from "zod";

// Check if API key is present
const { OPENAI_API_KEY } = process.env;
if (!OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY not found! Please add it to your .env file!");
}

// Configure the OpenAI API client
const openai = new OpenAI({
  apiKey: OPENAI_API_KEY,
});

const CanvasSchema = z.object({
  startupIdea: z.string(),
  problem: z.string().describe("The problem that the startup is solving."),
  solution: z.string().describe("The solution that the startup is providing."),
  uniqueValueProposition: z
    .string()
    .describe("The unique value proposition of the startup."),
  unfairAdvantage: z
    .string()
    .describe(
      "The unfair advantage that the startup has over its competitors."
    ),
  customerSegments: z
    .string()
    .describe("The customer segments that the startup is targeting."),
  existingAlternatives: z
    .string()
    .describe(
      "The existing alternatives that the startup is competing against."
    ),
  keyMetrics: z
    .string()
    .describe("The key metrics that the startup is tracking."),
  highLevelConcept: z
    .string()
    .describe("The high-level concept of the startup."),
  channels: z
    .string()
    .describe("The channels that the startup is using to reach its customers."),
  earlyAdopters: z
    .string()
    .describe("The early adopters that the startup is targeting."),
  costStructure: z.string().describe("The cost structure of the startup."),
  revenueStreams: z.string().describe("The revenue streams of the startup."),
});

export async function POST(request: Request) {
  const { startupIdea, ...leanCanvas } = await request.json();

  try {
    const completion = await openai.beta.chat.completions.parse({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content:
            "You are a startup AI advisor who is an expert on Business Model Canvas and Lean Canvas. Your key objective is to create comprehensive Lean Canvas based on the startup idea provided by the user. Ensure that each dimension of the Lean Canvas is thought through, makes sense from a business perspective and is comprehensive enough.",
        },
        {
          role: "user",
          content: `My startup idea is the following: ${startupIdea}. Please complete the following Lean Canvas based on my idea: ${JSON.stringify(
            leanCanvas
          )}`,
        },
      ],
      response_format: zodResponseFormat(CanvasSchema, "canvas"),
    });

    const result = completion.choices[0].message.parsed;

    return NextResponse.json(result);
  } catch (error) {
    // If OpenAI API call fails, respond with error message
    console.error(error);
    return new Response("Error generating Lean Canvas", {
      status: 500,
    });
  }
}

import { NextResponse } from "next/server";
import { Configuration, OpenAIApi } from "openai";

// Check if API key is present
const { OPENAI_API_KEY } = process.env;
if (!OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY not found! Please add it to your .env file!");
}

// Configure the OpenAI API client
const configuration = new Configuration({
  apiKey: OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

export async function POST(request: Request) {
  const leanCanvas = await request.json();

  try {
    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "As my startup AI advisor complete all fields of following Lean Canvas in detail for me based on my idea in `startupIdea`. Only answer in valid JSON",
        },
        {
          role: "user",
          content: JSON.stringify(leanCanvas),
        },
      ],
    });

    const result =
      completion?.data?.choices?.[0]?.message?.content?.trim() || "{}";

    // Check if OpenAI correctly replied in JSON, otherwise respond with the error message
    try {
      const response = JSON.parse(result);
      console.log("Startup idea:", response?.startupIdea);

      return NextResponse.json(response);
    } catch (error) {
      console.error(error);
      return NextResponse.json({ error: result });
    }
  } catch (error) {
    // If OpenAI API call fails, respond with error message
    console.error(error);
    return new Response("Error generating Lean Canvas", {
      status: 500,
    });
  }
}

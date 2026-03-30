import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const { topic, methods, findings, plainLanguage } = await req.json();

  if (!topic || topic.trim().length < 3) {
    return NextResponse.json({ error: "Please provide a paper topic." }, { status: 400 });
  }

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://api.deepseek.com/v1",
  });

  const systemPrompt = `You are an expert academic writing assistant. Generate a concise, publication-ready abstract and plain-language summary from the provided research information.

Format your output as follows:

# Abstract
[150-300 word structured abstract following IMRaD format: Background, Aim, Methods, Results, Conclusion. Write in past tense, third person, formal academic tone.]

---

# Plain-Language Summary
[Accessible 100-150 word summary a non-specialist can understand. Avoid jargon. Explain what was studied, what was found, and why it matters in simple terms.]

---

# Keywords
[5-7 relevant keywords for indexing purposes]

Be precise, scholarly, and clear. The abstract should follow journal standards.`;

  const userPrompt = `Paper Topic: ${topic}
${methods ? "Methods: " + methods : ""}
${findings ? "Key Findings: " + findings : ""}
${plainLanguage ? "Target Audience Notes: " + plainLanguage : ""}`;

  try {
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.6,
      max_tokens: 2000,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error("DeepSeek API error:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

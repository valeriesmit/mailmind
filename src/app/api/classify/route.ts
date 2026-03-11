import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import type { Email, EmailClassification } from "@/data/emails";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { emails }: { emails: Email[] } = await req.json();

    if (!emails || emails.length === 0) {
      return NextResponse.json({ classifications: [] });
    }

    const emailList = emails
      .map(
        (e) =>
          `ID: ${e.id}
Afzender: ${e.sender}
Onderwerp: ${e.subject}
Preview: ${e.preview}
Bijlagen: ${e.hasAttachments ? "Ja" : "Nee"}
Gelezen: ${e.isRead ? "Ja" : "Nee"}`
      )
      .join("\n\n---\n\n");

    const message = await client.messages.create({
      model: "claude-haiku-4-5",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `Je bent een slimme e-mailassistent. Classificeer de volgende e-mails in één van deze categorieën:
- urgent: Vereist directe actie of antwoord
- less_urgent: Belangrijk maar niet tijdgevoelig
- fyi_cc: Ter informatie, geen actie vereist
- invoice: Facturen of betalingsgerelateerd
- trash: Nieuwsbrieven, reclame, spam

Geef voor elke e-mail een korte reden in het Nederlands (max 10 woorden).

Reageer ALLEEN met geldige JSON in dit exacte formaat, zonder enige andere tekst:
[{"id":"1","category":"urgent","reason":"Reden hier"},{"id":"2","category":"trash","reason":"Reden hier"}]

E-mails om te classificeren:

${emailList}`,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response type from Claude");
    }

    const rawText = content.text.trim();
    // Extract JSON array even if wrapped in markdown code fences
    const jsonMatch = rawText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error("No valid JSON array found in Claude response");
    }

    const classifications: EmailClassification[] = JSON.parse(jsonMatch[0]);

    return NextResponse.json({ classifications });
  } catch (error) {
    console.error("Classification error:", error);
    return NextResponse.json(
      { error: "Classificatie mislukt. Controleer je API sleutel." },
      { status: 500 }
    );
  }
}

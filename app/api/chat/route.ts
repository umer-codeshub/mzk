
export async function POST(request: Request) {
  try {
    const { message, sessionId } = await request.json();

    if (!message || typeof message !== "string") {
      return Response.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.N8N_WEBHOOK_URL;

    if (!webhookUrl) {
      return Response.json(
        { error: "Webhook URL is not configured" },
        { status: 500 }
      );
    }

    const n8nResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        sessionId: sessionId || "website-session",
      }),
    });

    if (!n8nResponse.ok) {
      throw new Error("n8n request failed");
    }

    const data = await n8nResponse.json();

    return Response.json({
      reply: data.reply || "Sorry, I could not generate a response.",
    });

  } catch (error) {
    console.error("Chat API error:", error);

    return Response.json(
      { error: "Unable to process your message" },
      { status: 500 }
    );
  }
}

import mysql from "mysql2/promise";
import {
  BedrockRuntimeClient,
  InvokeModelCommand
} from "@aws-sdk/client-bedrock-runtime";

// ================= BEDROCK CLIENT =================
const bedrock = new BedrockRuntimeClient({
  region: "ap-south-1"
});

// ================= LAMBDA HANDLER =================
export const handler = async (event) => {

  let connection;

  try {

    // ===== Handle CORS Preflight =====
    if (event.requestContext?.http?.method === "OPTIONS") {
      return {
        statusCode: 200,
        headers: corsHeaders(),
        body: ""
      };
    }

    // ===== Parse Request =====
    const body = JSON.parse(event.body || "{}");
    const message = body.message;

    if (!message) {
      return response(400, { error: "Message required" });
    }

    console.log("Farmer Question:", message);

    // ================= PROMPT =================
    const prompt = `
You are an expert agriculture advisor helping Indian farmers.
Provide short, practical, actionable farming advice.

Farmer Question:
${message}

Advice:
`;

    // ================= BEDROCK CALL =================
    const command = new InvokeModelCommand({
      modelId: "anthropic.claude-3-haiku-20240307-v1:0",
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify({
        anthropic_version: "bedrock-2023-05-31",
        max_tokens: 250,
        messages: [
          {
            role: "user",
            content: [{ type: "text", text: prompt }]
          }
        ]
      })
    });

    const aiResponse = await bedrock.send(command);

    const parsed = JSON.parse(
      new TextDecoder().decode(aiResponse.body)
    );

    const aiReply = parsed.content[0].text;

    console.log("AI Reply:", aiReply);

    // ================= DATABASE =================
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    await connection.execute(
      `INSERT INTO farmer_queries(issue, ai_response)
       VALUES (?, ?)`,
      [message, aiReply]
    );

    // ================= SUCCESS RESPONSE =================
    return response(200, {
      reply: aiReply
    });

  } catch (error) {

    console.error("ERROR:", error);

    return response(500, {
      message: "Internal server error"
    });

  } finally {
    if (connection) await connection.end();
  }
};

// ================= RESPONSE HELPERS =================

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "OPTIONS,POST"
  };
}

function response(statusCode, body) {
  return {
    statusCode,
    headers: corsHeaders(),
    body: JSON.stringify(body)
  };
}
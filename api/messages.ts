import type { IncomingMessage, ServerResponse } from "http";
import { z } from "zod";
import { insertMessageSchema, messages } from "../shared/schema";
import { db } from "../server/db";
import { sendContactEmail } from "../server/mailer";

type ApiError = { message: string; field?: string };

export default async function handler(req: IncomingMessage & { body?: any }, res: ServerResponse) {
  if (req.method !== "POST") {
    return json(res, 405, { message: "Method not allowed" });
  }

  try {
    const body = await parseBody(req);
    const input = insertMessageSchema.parse(body);
    const [saved] = await db.insert(messages).values(input).returning();
    await sendContactEmail(input);
    return json(res, 201, saved);
  } catch (err) {
    if (err instanceof z.ZodError) {
      const error: ApiError = {
        message: err.errors[0]?.message || "Validation failed",
        field: err.errors[0]?.path?.join("."),
      };
      return json(res, 400, error);
    }
    if (err instanceof Error) {
      return json(res, 500, { message: err.message });
    }
    return json(res, 500, { message: "Internal server error" });
  }
}

async function parseBody(req: IncomingMessage & { body?: any }) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  if (chunks.length === 0) {
    return {};
  }

  const raw = Buffer.concat(chunks).toString("utf-8");
  return JSON.parse(raw);
}

function json(res: ServerResponse, statusCode: number, payload: unknown) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
}

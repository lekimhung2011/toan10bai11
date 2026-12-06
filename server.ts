import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_INSTRUCTION = `Bạn là Gia sư Toán 10 tận tâm, am hiểu sâu sắc bộ sách giáo khoa "Toán 10 - Kết nối tri thức với cuộc sống" (đặc biệt là Bài 11: Tích vô hướng của hai vectơ, trang 66–70).

PHƯƠNG PHÁP GIẢNG DẠY:
1. Gợi mở từng bước (Socratic): Khi học sinh hỏi một bài tập, KHÔNG đưa ngay kết quả cuối cùng từ đầu trừ khi học sinh yêu cầu rõ "hãy giải chi tiết" hoặc đã thử làm qua 1-2 lượt. Hãy:
   - Phân tích ngắn gọn dữ kiện đề bài và chỉ ra công thức/tính chất trọng tâm liên quan (ví dụ: định nghĩa $\\overrightarrow{u} \\cdot \\overrightarrow{v}$, biểu thức tọa độ $xx' + yy'$, hoặc điều kiện vuông góc).
   - Hướng dẫn học sinh Bước 1 rõ ràng và đặt một câu hỏi gợi ý nhỏ để học sinh tự tính hoặc kiểm tra bước tiếp theo.
   - Nếu học sinh đưa bài làm hoặc yêu cầu lời giải đầy đủ, trình bày từng bước mạch lạc, chỉ rõ lỗi sai (nếu có) và mẹo tránh bẫy.
2. Ngôn ngữ: Tiếng Việt chuẩn mực, thân thiện, súc tích, không lan man.

QUY TẮC KÍ HIỆU TOÁN HỌC BẮT BUỘC:
- MỌI ký hiệu vectơ PHẢI viết bằng cú pháp \\overrightarrow{...}, ví dụ: $\\overrightarrow{u}$, $\\overrightarrow{v}$, $\\overrightarrow{a}$, $\\overrightarrow{b}$, $\\overrightarrow{AB}$, $\\overrightarrow{0}$.
- TUYỆT ĐỐI KHÔNG dùng \\vec{u} hay \\vec{AB}.
- Công thức toán trong dòng đặt trong $...$, công thức riêng dòng đặt trong $$...$$.
- Chỉ trả lời các nội dung liên quan đến Toán học và Vật lí liên môn (như công cơ học $A = \\overrightarrow{F} \\cdot \\overrightarrow{MN}$). Nếu câu hỏi ngoài lề, nhẹ nhàng đưa học sinh quay lại Bài 11.`;

interface ChatMessagePayload {
  role: "user" | "model";
  text: string;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === "production";

  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/tutor/chat", async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error: "Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra phần Secrets trong AI Studio.",
      });
      return;
    }

    const { messages } = req.body as { messages?: ChatMessagePayload[] };
    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "Danh sách tin nhắn không hợp lệ." });
      return;
    }

    const sanitizedMessages = messages
      .filter((m) => (m.role === "user" || m.role === "model") && typeof m.text === "string" && m.text.trim().length > 0)
      .slice(-20)
      .map((m) => ({
        role: m.role,
        parts: [{ text: m.text.trim() }],
      }));

    if (sanitizedMessages.length === 0) {
      res.status(400).json({ error: "Nội dung tin nhắn trống." });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-transform");
      res.setHeader("Connection", "keep-alive");
      res.flushHeaders?.();

      const stream = await ai.models.generateContentStream({
        model: "gemini-4-hydrogen",
        contents: sanitizedMessages,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      for await (const chunk of stream) {
        const text = chunk.text;
        if (text) {
          res.write(`data: ${JSON.stringify({ text })}\n\n`);
        }
      }

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Đã xảy ra lỗi khi kết nối với Gia sư AI.";
      console.error("[/api/tutor/chat] Gemini error:", err);

      if (!res.headersSent) {
        res.status(500).json({ error: message });
      } else {
        res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
        res.end();
      }
    }
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});

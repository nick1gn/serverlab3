import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import sortRoutes from "./routes/sortRoutes";

const app = express();
const PORT = 3000;

app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
}));

app.use(express.json({ limit: "25mb" }));

app.use("/api", sortRoutes);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ success: false, error: "Маршрут не найден." });
});

app.use((
  err: Error & { status?: number; type?: string },
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, error: "Некорректный формат JSON." });
  }
  if (err.type === "entity.too.large") {
    return res.status(413).json({ success: false, error: "Слишком большой объём тела запроса." });
  }
  if (err.type === "charset.unsupported" || err.type === "encoding.unsupported") {
    return res.status(415).json({ success: false, error: "Неподдерживаемая кодировка тела запроса." });
  }
  console.error(err);
  return res.status(500).json({ success: false, error: "Внутренняя ошибка сервера." });
});

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("Сервер сортировки запущен!");
  console.log(`Адрес: http://localhost:${PORT}`);
  console.log("--------------------------------");
});
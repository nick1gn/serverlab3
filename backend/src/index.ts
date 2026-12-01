
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import sortRoutes from "./routes/sortRoutes";

const app = express();
const PORT = 3000;

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json({ limit: "15mb" }));

app.use("/api", sortRoutes);

// Обработка некорректного JSON
app.use((
    err: Error & { status?: number; type?: string },
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            error: "Некорректный формат JSON."
        });
    }

    console.error(err);

    return res.status(500).json({
        success: false,
        error: "Внутренняя ошибка сервера."
    });
});

app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("Сервер сортировки запущен!");
    console.log(`Адрес: http://localhost:${PORT}`);
    console.log("--------------------------------");
});

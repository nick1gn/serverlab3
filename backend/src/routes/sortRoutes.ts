import { Router, Request, Response } from "express";
import { quickSortStrings } from "../algorithms/quickSortStrings";
import { validateSortRequest } from "../validators/sortRequestValidator";

const router = Router();

router.post("/sort", (req: Request, res: Response) => {
  if (!req.is("application/json")) {
    return res.status(415).json({
      success: false,
      error: "Ожидался Content-Type: application/json.",
    });
  }

  const validation = validateSortRequest(req.body);
  if (!validation.valid) {
    return res.status(validation.status).json({
      success: false,
      error: validation.error,
    });
  }

  const input = validation.items;
  const sorted = quickSortStrings(input);

  console.log("Исходный массив:", input);
  console.log("Отсортированный массив:", sorted);

  return res.status(200).json({
    success: true,
    algorithm: "QuickSort",
    input,
    sorted,
    count: sorted.length,
  });
});

router.all("/sort", (_req: Request, res: Response) => {
  res.status(405).json({
    success: false,
    error: "Метод не поддерживается. Используйте POST.",
  });
});

export default router;

import { Router, Request, Response } from "express";
import { quickSortStrings } from "../algorithms/quickSortStrings";
import { validateSortRequest } from "../validators/sortRequestValidator";

const router = Router();

router.post("/sort", (req: Request, res: Response) => {
    const validation = validateSortRequest(req.body);

    if (!validation.valid) {
        return res.status(400).json({
            success: false,
            error: validation.error
        });
    }

    const input = validation.items!;
    const sorted = quickSortStrings(input);

    console.log("Исходный массив:", input);
    console.log("Отсортированный массив:", sorted);

    return res.status(200).json({
        success: true,
        algorithm: "QuickSort",
        input,
        sorted,
        count: sorted.length
    });
});

export default router;

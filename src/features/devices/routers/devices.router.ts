import { Router } from "express";
import { inputValidationResultMiddleware } from "../../../core/middlewares/validation/input-validation-result.middleware";
import { idValidation } from "../../../core/middlewares/validation/params-id-validation.middleware";
// import { superAdminGuardMiddleware } from "../../auth/middlewares/super-admin.guard";
import { getUserActiveSessions } from "./handlers/devices.get.handler";
import { refreshTokenGuardMiddleware } from "../../auth/middlewares/refresh-token.guard";

export const devicesRouter = Router();

// devicesRouter.use(superAdminGuardMiddleware);

devicesRouter
  .get("/", refreshTokenGuardMiddleware, getUserActiveSessions)

  .delete("/", refreshTokenGuardMiddleware, inputValidationResultMiddleware)

  .delete(
    "/:id",
    refreshTokenGuardMiddleware,
    idValidation,
    inputValidationResultMiddleware,
  );

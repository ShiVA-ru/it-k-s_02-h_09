import type { Request, Response } from "express";
import { HttpStatus } from "../../../../core/types/http-statuses.types";
import type { IdType } from "../../../../core/types/id.types";
import type { RequestWithUserId } from "../../../../core/types/request.types";
import type { DeviceView } from "../../types/devices.view.type";
import { devicesCollection } from "../../../../db/mongo";
import { devicesQueryRepository } from "../../repositories/devices.query.repository";

export async function getUserActiveSessions(
  req: RequestWithUserId<IdType>,
  res: Response<DeviceView[]>,
) {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.sendStatus(HttpStatus.NotFound);
      return;
    }

    const devicesListOutput = await devicesQueryRepository.findAll(userId);

    res.status(HttpStatus.Ok).json(devicesListOutput);
  } catch (error) {
    console.error(error);
    res.sendStatus(HttpStatus.InternalServerError);
  }
}

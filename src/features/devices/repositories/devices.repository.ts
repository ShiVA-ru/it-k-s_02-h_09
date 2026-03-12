import { devicesCollection } from "../../../db/mongo";
import type { DeviceDb } from "../types/devices.db.type";

export const devicesRepository = {
  async create(dto: DeviceDb): Promise<string> {
    const result = await devicesCollection.insertOne(dto);

    return result.insertedId.toString();
  },

  async deleteSessions(
    userId: string,
    currentdeviceId: string,
  ): Promise<boolean> {
    const deleteResult = await devicesCollection.deleteMany({
      userId,
      deviceId: { $ne: currentdeviceId },
    });

    if (deleteResult.deletedCount < 1) {
      return false;
    }

    return true;
  },

  async deleteSessionById(deviceId: string): Promise<boolean> {
    const deleteResult = await devicesCollection.deleteMany({
      deviceId,
    });

    if (deleteResult.deletedCount < 1) {
      return false;
    }

    return true;
  },
};

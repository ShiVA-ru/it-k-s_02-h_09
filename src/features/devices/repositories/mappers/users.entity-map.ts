import type { WithId } from "mongodb";
import type { DeviceDb } from "../../types/devices.db.type";
import type { DeviceView } from "../../types/devices.view.type";

export const mapEntityToViewModel = (
  dbEntity: WithId<DeviceDb>,
): DeviceView => ({
  ip: dbEntity.ip,
  title: dbEntity.title,
  lastActiveDate: dbEntity.lastActiveDate,
  deviceId: dbEntity.deviceId,
});

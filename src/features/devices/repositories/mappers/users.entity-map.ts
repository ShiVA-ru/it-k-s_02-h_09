import type { WithId } from "mongodb";
import type { UserDb } from "../../types/devices.db.type";
import type { UserView } from "../../types/devices.view.type";

export const mapEntityToViewModel = (dbEntity: WithId<UserDb>): UserView => ({
  id: dbEntity._id.toString(),
  login: dbEntity.login,
  email: dbEntity.email,
  createdAt: dbEntity.createdAt.toString(),
});

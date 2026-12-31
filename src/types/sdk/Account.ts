import type { BaseModel } from "./BaseModel";

export interface Account extends BaseModel {
	id: number;
	isSftpDeletionEnabled: boolean;
}

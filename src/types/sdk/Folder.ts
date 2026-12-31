import type { ArchiveRecord } from "./ArchiveRecord";
import type { BaseModel } from "./BaseModel";

export interface Folder extends BaseModel {
	id: number;
	fileSystemId: number;
	name: string;
	size: number;
	displayDate: Date | null;
	readonly fileSystemCompatibleName: string;
	readonly folders: Folder[];
	readonly archiveRecords: ArchiveRecord[];
}

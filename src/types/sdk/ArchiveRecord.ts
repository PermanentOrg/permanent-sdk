import type { Status } from "./Status";
import type { ArchiveRecordType } from "./ArchiveRecordType";
import type { File } from "./File";
import type { BaseModel } from "./BaseModel";

export interface ArchiveRecord extends BaseModel {
	id: number;
	fileSystemId: number;
	displayDate: Date | null;
	type: ArchiveRecordType;
	displayName: string;
	files: File[];
	readonly fileSystemCompatibleName: string;
	readonly status: Status;
}

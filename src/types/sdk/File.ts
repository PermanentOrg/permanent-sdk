import type { DerivativeType } from "./DerivativeType";
import type { BaseModel } from "./BaseModel";

export interface File extends BaseModel {
	id: number;
	size: number;
	contentType: string;
	readonly derivativeType: DerivativeType;
	readonly fileUrl: string;
	readonly downloadUrl: string;
	readonly checksum: string;
}

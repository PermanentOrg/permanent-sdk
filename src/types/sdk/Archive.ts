import type { BaseModel } from "./BaseModel";

export interface Archive extends BaseModel {
	id: number;
	slug: string;
	name: string;
}

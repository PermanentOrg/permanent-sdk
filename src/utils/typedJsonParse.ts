import { ValidationError } from "../errors";
import { ajv } from "./ajv";
import type { ValidateFunction } from "ajv";

export const typedJsonParse = <T>(
	jsonString: string,
	typeguard: ((input: unknown) => input is T) & Partial<ValidateFunction>,
): T => {
	const value = JSON.parse(jsonString) as unknown;
	if (typeguard(value)) {
		return value;
	}

	const errors = typeguard.errors ?? [];
	const hasErrors = Boolean(errors.length);
	throw new ValidationError(
		hasErrors
			? `Invalid JSON object structure: ${ajv.errorsText(errors)}`
			: "Invalid JSON object structure",
		errors,
		value,
	);
};

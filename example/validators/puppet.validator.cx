import type { ValidationSchema } from "../../src";
import { ClaireValidator } from "../../src/core/validator";

/**
 * One validator per resource — not one per action.
 *
 * ClaireX adjusts enforcement based on the HTTP method:
 *   POST / PUT  → every `required` field must be present
 *   PATCH       → all fields optional, but type/min/max still enforced
 *
 * Fields marked `immutable` are rejected on PATCH.
 */
export class puppetValidator extends ClaireValidator {
  override rules(): ValidationSchema {
    return {
      id: { type: "number", required: true, immutable: true },
      name: { type: "string", required: true, min: 3, max: 50 },
      color: { type: "string", required: true, min: 3, max: 50 },
      species: { type: "string", required: true, min: 3, max: 50 },
      catchphrase: { type: "string", required: true, min: 8, max: 100 },
    };
  }
}

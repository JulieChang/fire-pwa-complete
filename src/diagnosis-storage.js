import { defaultInputs, normalizeInputs } from "./finance.js";

export const DRAFT_KEY = "finopsPlannerInputsV3";
export const CALCULATED_KEY = "finopsCalculatedInputsV1";

export function readDiagnosticInputs(storage) {
  const read = (key) => {
    const raw = storage.getItem(key);
    if (!raw) return null;
    try {
      const value = JSON.parse(raw);
      return value && typeof value === "object" && !Array.isArray(value)
        ? normalizeInputs(value)
        : null;
    } catch {
      return null;
    }
  };
  const calculated = read(CALCULATED_KEY);
  return {
    draft: read(DRAFT_KEY) ?? calculated ?? defaultInputs,
    confirmed: calculated ?? defaultInputs,
    hasCalculated: Boolean(calculated),
  };
}

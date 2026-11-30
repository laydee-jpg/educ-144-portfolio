import { validateContent } from "../src/lib/schema";

const errors = validateContent();
if (errors.length) {
  console.error(`Content check failed (${errors.length}):\n- ` + errors.join("\n- "));
  process.exit(1);
}
console.log("Content check passed: TAP links, routes, WW/PT counts, TOS arithmetic and paper totals are consistent.");

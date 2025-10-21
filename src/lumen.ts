import { parseIntent } from "./compiler/parser";
import { synthesizeCode } from "./compiler/aiSynthesizer";
import { canonicalize } from "./compiler/canonicalizer";
import { verify } from "./compiler/verifier";

export async function compileLumen(file: string) {
  const intent = await parseIntent(file);
  const impl = await synthesizeCode(intent);
  const canonical = canonicalize(impl);
  const valid = verify(intent, canonical);
  if (!valid) throw new Error("Verification failed");
  return canonical;
}

if (import.meta.main) {
  compileLumen(process.argv[2] || "examples/counter.lumen")
    .then((output) => console.log(output))
    .catch(console.error);
}

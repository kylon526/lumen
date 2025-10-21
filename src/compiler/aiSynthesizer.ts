export async function synthesizeCode(intent: any) {
  return `// generated code for: ${intent.goal}\nconsole.log("Hello from AI build!");`;
}

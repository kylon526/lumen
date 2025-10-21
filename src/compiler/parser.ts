export async function parseIntent(file: string) {
  const text = await Bun.file(file).text(); // or fs.promises.readFile
  return { goal: text.trim() };
}

import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

async function run(): Promise<void> {
  const sourcePath = path.resolve(__dirname, "source", "input.txt");
  const outputDir = path.resolve(__dirname, "output");
  const outputPath = path.resolve(outputDir, "summary.txt");

  const sourceText = await readFile(sourcePath, "utf-8");
  const lines = sourceText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const processed = lines.map((line, index) => `${index + 1}. ${line}`).join("\n");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, processed, "utf-8");

  console.log(`Read from: ${sourcePath}`);
  console.log(`Wrote to: ${outputPath}`);
  console.log("\nPreview:");
  console.log(processed);
}

run().catch((error: unknown) => {
  if (error instanceof Error) {
    console.error(`Read/Write sample failed: ${error.message}`);
  } else {
    console.error("Read/Write sample failed with an unknown error.");
  }
  process.exitCode = 1;
});

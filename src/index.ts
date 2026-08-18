import { fileURLToPath } from "node:url";

export function main(): void {
  console.log("MCP Server is ready.");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}

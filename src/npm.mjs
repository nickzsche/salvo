import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join, delimiter, isAbsolute } from "node:path";

export function runNpm(args, options) {
  if (process.platform !== "win32") return execFileSync("npm", args, options);
  // Windows npm.cmd is a shell wrapper. Run the JavaScript CLI directly.
  const dirs = [dirname(process.execPath), ...(process.env.PATH ?? "").split(delimiter).filter(isAbsolute)];
  for (const dir of dirs) {
    const cli = join(dir, "node_modules", "npm", "bin", "npm-cli.js");
    if (existsSync(cli)) return execFileSync(process.execPath, [cli, ...args], options);
  }
  throw new Error("npm-cli.js could not be found in the Node installation or PATH");
}

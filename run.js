#!/usr/bin/env node
import { spawn } from "node:child_process";
import process from "node:process";

const [, , scriptName, ...scriptArgs] = process.argv;

if (!scriptName) {
  console.error("Usage: node run <script-name> [args...]");
  process.exit(1);
}

const child = spawn("npm", ["run", scriptName, ...scriptArgs], {
  stdio: "inherit",
  shell: true,
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});

child.on("error", (error) => {
  console.error(error.message);
  process.exit(1);
});

import { spawn } from "node:child_process";

const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";

function run(npmArgs) {
  return spawn(npmCmd, npmArgs, { stdio: "inherit" });
}

const server = run(["run", "dev:server"]);
const client = run(["run", "dev:client"]);

process.on("SIGINT", () => {
  server.kill("SIGINT");
  client.kill("SIGINT");
  process.exit(0);
});


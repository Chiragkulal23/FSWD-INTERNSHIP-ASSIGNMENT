import { spawn } from "node:child_process";

const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";

function run(label, npmArgs) {
  const child = spawn(npmCmd, npmArgs, {
    stdio: "inherit",
  });

  child.on("exit", (code) => {
    if (code && code !== 0) {
      console.log(`${label} exited with code ${code}`);
    }
  });

  return child;
}

const server = run("server", ["run", "dev:server"]);
const client = run("client", ["run", "dev:client"]);

process.on("SIGINT", () => {
  server.kill("SIGINT");
  client.kill("SIGINT");
  process.exit(0);
});


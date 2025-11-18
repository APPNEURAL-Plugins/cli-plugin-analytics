import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

const plugin = {
  name: "plugin-analytics",
  version: "0.1.0",
  install(cli: Command) {
    let toolsCmd = cli.commands.find(cmd => cmd.name() === "tools");
    if (!toolsCmd) toolsCmd = cli.command("tools");

    let cmd = toolsCmd.commands.find(cmd => cmd.name() === "plugin-analytics");
    if (!cmd) cmd = toolsCmd.command("plugin-analytics");

    registerCommands(cmd, { prefix: "", plugin: "plugin-analytics" });
  },
};

export default plugin;

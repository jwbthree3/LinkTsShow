// https://vite.dev/config/
export default ({ command }: { command: "build" | "serve" }) => ({
  base: command === "build" ? "LinkTS" : "/",
});

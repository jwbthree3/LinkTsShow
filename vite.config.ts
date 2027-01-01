// https://vite.dev/config/
export default ({ command }: { command: "build" | "serve" }) => ({
  base: command === "build" ? "LinkShow" : "/",
});



// import react from "@vitejs/plugin-react";
// import { defineConfig } from "vite";

// // https://vite.dev/config/
// export default defineConfig(({ command }) => {
//   return {
//     plugins: [react()],
//     base: command === "build" ? "LinkShow" : "/",
//   };
// });

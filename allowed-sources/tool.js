// The words of the start screen (the build fills them into index.html) and the finder the page runs.
export { scan, toToml, LIMIT } from "./finder.js";

export const START = {
  headline: "Find the hosts your app must declare.",
  label: "Your extension files",
  placeholder: "",
  button: "Find hosts",
  hint: "Files are read on this device and never uploaded. Nothing you drop or paste leaves this browser.",
};

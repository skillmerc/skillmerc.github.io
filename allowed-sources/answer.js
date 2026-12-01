// Answer pages: count one page view, nothing else. Same counter and the same opt-out rules as the tool
// (count.js sends nothing under Do Not Track or Global Privacy Control).
import cfg from "./shell.config.js";
import { createCounter } from "./count.js";

createCounter(cfg).view();

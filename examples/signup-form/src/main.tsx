import "./styles.css";

import { Application } from "@mini/core";
import { App } from "./app";

const application = new Application(App);
application.mount("#app");

(window as any).Application = Application;

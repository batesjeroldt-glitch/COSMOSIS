import "./index.css";
import { initHomePage } from "./home";

if (document.body.classList.contains("frames-page")) {
  void Promise.all([import("./frames.css"), import("./frames")]).then(
    ([, frames]) => frames.initFramesPage(),
  );
} else {
  initHomePage();
}

import { IconMargoDemo } from "./components/icon-margo-demo.js";
import { IconRDemo } from "./components/icon-r-demo.js";
import { IconStealerDemo } from "./components/icon-stealer-demo.js";
import { SetDemo } from "./components/set-demo.js";
import { Top } from "./components/top.js";

export const Playground = () => {
  return (
    <main
      style={{
        minHeight: "100vh",
        paddingInline: "2rem",
        backgroundColor: "var(--margo-color-main)",
        color: "var(--margo-color-on-main)",
      }}
    >
      <Top />
      <SetDemo />
      <IconRDemo />
      <IconMargoDemo />
      <IconStealerDemo />
    </main>
  );
};

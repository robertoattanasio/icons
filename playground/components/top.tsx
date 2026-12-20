import { Label, Toggle } from "margo-ui";
import { useState } from "react";

export const Top = () => {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBlock: "1.5rem" }}>
      <p style={{ fontSize: "1.5rem", fontWeight: 700 }}>icons playground</p>
      <Theme />
    </div>
  );
};

const Theme = () => {
  const [dark, setDark] = useState(true);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <Label htmlFor="theme">dark</Label>
      <Toggle
        id="theme"
        checked={dark}
        onChange={(event) => {
          setDark(event.target.checked);
          document.documentElement.classList.toggle("dark", event.target.checked);
        }}
      />
    </div>
  );
};

import { type ReactNode } from "react";

export const Case = ({ title, description, children }: { title: string; description: string; children: ReactNode }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
        <p style={{ margin: 0, fontSize: "1rem", fontWeight: 600 }}>{title}</p>
        <p style={{ margin: 0, color: "var(--margo-color-muted)", fontSize: "0.8125rem" }}>{description}</p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem" }}>{children}</div>
    </div>
  );
};

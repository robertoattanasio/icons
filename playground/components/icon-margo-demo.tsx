import { IconMargo } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const IconMargoDemo = () => {
  return (
    <Section title="IconMargo" description="The Margo UI mark.">
      <Case title="Size" description="24 wide by default; a width resizes it.">
        <IconMargo width={16} />
        <IconMargo />
        <IconMargo width={32} />
        <IconMargo width={48} />
        <IconMargo width={96} />
      </Case>
      <Case title="Color" description="It draws with currentColor: the color of the text around it.">
        <IconMargo />
        <IconMargo style={{ color: "var(--margo-color-primary)" }} />
        <IconMargo style={{ color: "var(--margo-color-muted)" }} />
      </Case>
    </Section>
  );
};

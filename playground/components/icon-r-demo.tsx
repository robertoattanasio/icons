import { IconR } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const IconRDemo = () => {
  return (
    <Section title="IconR" description="The Roberto Attanasio mark.">
      <Case title="Size" description="24 wide by default; a width resizes it.">
        <IconR width={16} />
        <IconR />
        <IconR width={32} />
        <IconR width={48} />
        <IconR width={96} />
      </Case>
      <Case title="Color" description="It draws with currentColor: the color of the text around it.">
        <IconR />
        <IconR style={{ color: "var(--margo-color-primary)" }} />
        <IconR style={{ color: "var(--margo-color-muted)" }} />
      </Case>
    </Section>
  );
};

import { IconStealer } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const IconStealerDemo = () => {
  return (
    <Section title="IconStealer" description="The Stealer mark.">
      <Case title="Size" description="24 wide by default; a width resizes it.">
        <IconStealer width={16} />
        <IconStealer />
        <IconStealer width={32} />
        <IconStealer width={48} />
        <IconStealer width={96} />
      </Case>
      <Case title="Color" description="It draws with currentColor: the color of the text around it.">
        <IconStealer />
        <IconStealer style={{ color: "var(--margo-color-primary)" }} />
        <IconStealer style={{ color: "var(--margo-color-muted)" }} />
      </Case>
    </Section>
  );
};

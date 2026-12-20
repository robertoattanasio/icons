import { IconMargo, IconR, IconStealer } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const SetDemo = () => {
  return (
    <Section title="Set" description="The marks side by side, on the same grid.">
      <Case title="Large" description="Each one 240 wide, with the margin of its grid.">
        <IconR width={240} />
        <IconMargo width={240} />
        <IconStealer width={240} />
      </Case>
    </Section>
  );
};

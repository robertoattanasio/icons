import type { SVGProps } from "react";

export type IconStealerOwnProps = {
  title?: string;
};

export type IconStealerProps = Omit<SVGProps<SVGSVGElement>, keyof IconStealerOwnProps> & IconStealerOwnProps;

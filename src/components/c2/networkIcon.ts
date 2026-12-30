import type { Network } from "@/content/site";
import type { IconChoice } from "@/components/shared/Icon";

const MODE_ICON = { Bus: "bus", Train: "train", Metro: "metro" } as const;

/** The network's icon: the one chosen in the CMS, or the one for its kind of transport. */
export const networkIcon = (n: Pick<Network, "mode" | "icon">): IconChoice => n.icon ?? MODE_ICON[n.mode];

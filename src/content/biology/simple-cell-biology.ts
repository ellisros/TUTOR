import type { Block } from "@/lib/content/types";
import type { L } from "@/lib/i18n/config";
import { simpleCellA } from "./simple-cell-a";
import { simpleCellB } from "./simple-cell-b";

export const simpleCellBiology: Record<string, L<Block[]>> = { ...simpleCellA, ...simpleCellB };

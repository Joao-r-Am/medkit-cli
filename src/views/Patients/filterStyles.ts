export type FilterColor = "all" | "issue" | "idea" | "other";

export const DOT_CLASS_BY_COLOR: Record<FilterColor, string> = {
  all: "filter-dot-all",
  issue: "filter-dot-issue",
  idea: "filter-dot-idea",
  other: "filter-dot-other",
};

export const TEXT_CLASS_BY_COLOR: Record<FilterColor, string> = {
  all: "filter-text-all",
  issue: "filter-text-issue",
  idea: "filter-text-idea",
  other: "filter-text-other",
};

export function getDotClass(color: FilterColor) {
  return DOT_CLASS_BY_COLOR[color];
}

export function getTextClass(color: FilterColor) {
  return TEXT_CLASS_BY_COLOR[color];
}

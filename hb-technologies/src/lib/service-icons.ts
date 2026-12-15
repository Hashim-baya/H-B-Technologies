import type { IconName } from "@/components/Icon";

/**
 * Visual identifier for a service. Services in the editor carry no icon
 * field, so one is derived from the slug or name; anything unrecognised
 * falls back to a neutral "layers" mark.
 */
const RULES: [RegExp, IconName][] = [
  [/cctv|camera|surveillance/, "camera"],
  [/cyber|security|pentest/, "shield"],
  [/mobile|app-dev|ios|android/, "smartphone"],
  [/web|frontend|site/, "code"],
  [/natural-language|nlp|language/, "message"],
  [/machine-learning|\bml\b|artificial|\bai\b|intelligence/, "cpu"],
  [/data|analytics|science/, "database"],
  [/network/, "network"],
  [/cloud|infrastructure|devops/, "cloud"],
  [/iot|internet-of-things|sensor/, "signal"],
  [/automation|workflow/, "zap"],
  [/\bui\b|\bux\b|design/, "layout"],
  [/consult|advis|strategy/, "compass"],
];

export function serviceIcon(slug: string, name = ""): IconName {
  const key = `${slug} ${name}`.toLowerCase().replace(/[()]/g, " ");
  for (const [pattern, icon] of RULES) {
    if (pattern.test(key)) return icon;
  }
  return "layers";
}

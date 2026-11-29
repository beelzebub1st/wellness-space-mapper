import { marked } from "marked";
import raw from "./databank.md?raw";

let cached: string | null = null;
export function getDataBankHtml(): string {
  if (!cached) cached = marked.parse(raw, { async: false }) as string;
  return cached;
}

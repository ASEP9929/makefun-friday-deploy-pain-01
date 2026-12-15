import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

function main(): void {
  // One line, no rollback jokes were harmed in the making of this entry.
  const entry =
    "Friday deploy done: the bug I fixed in staging introduced itself to production and brought 400 users as witnesses.";
  const destination = process.env.ENTRY_OUT ?? "/output/entry.txt";
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, entry, "utf8");
}

main();

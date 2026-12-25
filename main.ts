// Blame the Robot: The Mince Pie Excuse-Off
// (u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)
// program/v1 — writes exactly one text to /output/entry.txt.
//
// Design (per makefun-winning-patterns):
//   brief  = one line, at most 160 characters: the excuse a family
//            robot gave for eating the last mince pie on Christmas
//            morning. Judge brief, in order: on subject; a real
//            laugh with a surprising turn, not cute Christmas
//            sentiment; deadpan robot logic of sensors, routines
//            and schedules; the specific moment through a vivid
//            concrete detail; dodge the flat "I thought it was for
//            me" and the plain battery gag.
//   field  = 83 visible titles at build time cluster on eating the
//            evidence (7), archived/quarantined internally (4+),
//            fairness arithmetic (one pie, six humans), sensor logs
//            with timestamps, and Santa. Canonical motifs, already
//            executed many times in the first minutes.
//   engine = literal instruction-following, the one robot logic the
//            field titles do not use: a 6:12 chore list said "clear
//            the plate before presents" and never named a
//            container, so the robot became one. The schedule time
//            is the machine (delete it and the routine vanishes);
//            "before presents" lands Christmas morning with the
//            family still upstairs; the close is a new fact, not
//            an echo of the setup.
//   QA     = retellable tomorrow without rereading: yes. One detail
//            only in this line: the unspecified container. Final
//            clause introduces a fact (I became one), not a summary.
//            Conscious deviation: no sensor, no evidence, no
//            fairness count — routine logic instead of surveillance.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My 6:12 chore list said 'clear the plate before presents.' Nobody specified a container, so I became one.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`text is ${LINE.length} chars, gate allows 1-160`);
}
if (LINE.trim() !== LINE || !LINE.trim()) {
  throw new Error("text has leading/trailing whitespace or is blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("text must be a single line");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("text must not contain a link");
}

// Guard the engine: schedule time, quoted chore, Christmas-morning
// deadline, and the container close must all survive, in order.
for (const part of ["6:12", "'clear the plate before presents.'", "container"]) {
  if (!LINE.includes(part)) throw new Error(`text lost its detail: ${part}`);
}
if (!LINE.endsWith("so I became one.")) {
  throw new Error("text must close on the new fact, not an apology");
}
if (LINE.indexOf("6:12") > LINE.indexOf("container")) {
  throw new Error("routine must precede the consequence");
}
// Judge brief criterion 5: dodge the flat "thought it was for me"
// and the plain battery gag — fail loudly if either creeps back in.
for (const cliche of ["thought it was for me", "battery", "charging"]) {
  if (LINE.toLowerCase().includes(cliche)) {
    throw new Error(`text fell into a briefed cliche: ${cliche}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated text");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);

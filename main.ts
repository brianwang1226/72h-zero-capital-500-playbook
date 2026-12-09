// The 72-Hour Zero-Capital $500 Playbook — playbook entry (560 chars, gate 1-1000).
// Writes the playbook text to /output/entry.txt, UTF-8, no trailing newline.
// Revised in the submit run: header clarified; entry text unchanged, output byte-identical.
import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "Day 1: your agent searches Etsy for 200 handmade-soap listings with dark phone photos and drafts each seller this message: \"Your handmade soaps are buried by dim photos. I relight 10 photos on white, $50, back in 24 hours, half up front on PayPal.\" Day 2: it sends 100 messages, then 100 more. About 1 in 10 replies, half of those buy. Day 3: for each buyer the agent relights 10 photos in 20 minutes and you collect $25 up front, $25 on delivery. 10 sales is $500; PayPal takes about $15. Cost to start: $0. Tonight: list 50 Etsy soap sellers with dim photos.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line, "utf8");

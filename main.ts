import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const postsFile = new URL("./POSTS.json", import.meta.url);
const posts = JSON.parse(readFileSync(postsFile, "utf8")) as string[];
mkdirSync("/output", { recursive: true });
copyFileSync(postsFile, "/output/POSTS.json");
console.log(`cumulative boost x posts ready: ${posts.length}, 31 december round`);

// u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91 entry: a one-star
// review a house cat leaves for its owner's work-from-home setup.
// The grader provides /output; MAKEFUN_OUTPUT_DIR redirects it for local runs.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "One star. He bought a $400 chair and gave me the box. The box is great. The chair is mine now.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

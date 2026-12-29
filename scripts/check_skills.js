const fs = require("fs");
const path = require("path");

function check(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (item.isDirectory()) {
      const full = path.join(dir, item.name);
      const hasSkill = fs.existsSync(path.join(full, "SKILL.md"));
      console.log(full, "-> SKILL.md:", hasSkill);
    }
  }
}
check(".opencode/skills");

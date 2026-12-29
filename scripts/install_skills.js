const os = require("os");
const path = require("path");
const fs = require("fs");
const { execSync } = require("child_process");

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "kci-skills-"));
  console.log("Temp dir:", tmpDir);

  const skillsDir = path.resolve(".opencode/skills");
  fs.mkdirSync(skillsDir, { recursive: true });

  const repos = [
    { url: "https://github.com/anthropics/skills.git", name: "anthropics-skills" },
    { url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.git", name: "ui-ux-pro-max" },
    { url: "https://github.com/obra/superpowers.git", name: "superpowers" }
  ];

  for (const repo of repos) {
    const clonePath = path.join(tmpDir, repo.name);
    console.log("Cloning " + repo.url + " ...");
    try {
      execSync("git clone --depth 1 " + repo.url + " \"" + clonePath + "\"", { stdio: "inherit" });

      if (repo.name === "anthropics-skills") {
        const srcPath = path.join(clonePath, "skills", "frontend-design");
        const destPath = path.join(skillsDir, "frontend-design");
        fs.mkdirSync(destPath, { recursive: true });
        if (fs.existsSync(srcPath)) {
          fs.cpSync(srcPath, destPath, { recursive: true });
          console.log("Copied frontend-design successfully.");
        }
      } else if (repo.name === "ui-ux-pro-max") {
        const destPath = path.join(skillsDir, "ui-ux-pro-max");
        fs.mkdirSync(destPath, { recursive: true });
        fs.cpSync(clonePath, destPath, { recursive: true, filter: (src) => !src.includes(".git") });
        console.log("Copied ui-ux-pro-max successfully.");
      } else if (repo.name === "superpowers") {
        const superpowersSkillsDir = path.join(clonePath, "skills");
        if (fs.existsSync(superpowersSkillsDir)) {
          const list = fs.readdirSync(superpowersSkillsDir);
          const targets = ["brainstorming", "writing-plans", "executing-plans", "systematic-debugging", "verification-before-completion"];
          for (const s of list) {
            if (targets.includes(s)) {
              const srcPath = path.join(superpowersSkillsDir, s);
              const destPath = path.join(skillsDir, s);
              fs.mkdirSync(destPath, { recursive: true });
              fs.cpSync(srcPath, destPath, { recursive: true });
              console.log("Copied superpower: " + s);
            }
          }
        }
      }
    } catch (e) {
      console.error("Failed to process " + repo.name + ":", e.message);
    }
  }

  fs.rmSync(tmpDir, { recursive: true, force: true });
  console.log("Cleanup temp done.");
}
run();

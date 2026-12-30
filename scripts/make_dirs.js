const fs = require("fs");
const dirs = [
  "src/assets/icons", "src/assets/images", "src/services", "src/hooks", 
  "src/components/layout", "src/components/ui", "src/components/catalog", 
  "src/components/rfq", "src/sections"
];
dirs.forEach(dir => {
  fs.mkdirSync(dir, { recursive: true });
});
console.log("Directories created.");

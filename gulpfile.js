const { src, dest, parallel, watch } = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const handlebars = require("handlebars");
const { readFile, writeFile } = require("node:fs/promises");

function styles() {
  return src("assets/style.scss")
    .pipe(sass({ style: "compressed" }))
    .pipe(dest("assets"));
}

async function html() {
  const template = handlebars.compile(await readFile("src/index.html", "utf8"), { strict: true });
  const resume = JSON.parse(await readFile("src/resume.json", "utf8"));
  const icons = await readFile("src/icons.svg", "utf8");
  await writeFile("index.html", template({ ...resume, icons }));
}

exports.default = parallel(styles, html);
exports.watch = function watchSources() {
  watch("assets/*.scss", { ignoreInitial: false }, styles);
  watch(["src/index.html", "src/icons.svg", "src/resume.json"], { ignoreInitial: false }, html);
};

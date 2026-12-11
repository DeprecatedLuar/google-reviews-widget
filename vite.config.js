import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "fs";
import { resolve } from "path";

const ENTRY = resolve(__dirname, "src/ReviewsWidget.jsx");
const OUT_DIR = resolve(__dirname, "lib");
const JS_FILE = "index.js";
const CSS_FILE = "style.css";
const TYPES_SRC = resolve(__dirname, "src/ReviewsWidget.d.ts");
const TYPES_FILE = "index.d.ts";
const EXTERNAL = /^react(-dom)?($|\/)/;

// Lib mode emits CSS as a separate asset; importing it from the entry
// lets the consumer's bundler load the styles with no extra step.
function importCssFromEntry() {
  return {
    name: "import-css-from-entry",
    enforce: "post",
    generateBundle(_, bundle) {
      const js = bundle[JS_FILE];
      if (!js || !bundle[CSS_FILE]) {
        throw new Error(`Expected ${JS_FILE} and ${CSS_FILE} in bundle, got: ${Object.keys(bundle).join(", ")}`);
      }
      js.code = `import "./${CSS_FILE}";\n${js.code}`;
    },
  };
}

// Hand-written declarations, emitted with the build so emptyOutDir keeps them.
function emitTypes() {
  return {
    name: "emit-types",
    generateBundle() {
      this.emitFile({ type: "asset", fileName: TYPES_FILE, source: readFileSync(TYPES_SRC, "utf8") });
    },
  };
}

// Dev server serves the test page in dev/; build emits the package entry in lib/.
export default defineConfig({
  plugins: [react(), importCssFromEntry(), emitTypes()],
  root: "dev",
  publicDir: "public",
  build: {
    lib: {
      entry: ENTRY,
      formats: ["es"],
      fileName: () => JS_FILE,
    },
    outDir: OUT_DIR,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: {
      external: (id) => EXTERNAL.test(id),
    },
  },
});

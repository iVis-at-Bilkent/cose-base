// Builds cose-base.mjs, the ES module build that bundlers pick through the
// "module" field of package.json. webpack.config.js builds the UMD build,
// cose-base.js. layout-base stays an external dependency, as in the
// production UMD build.
//
// Rollup rather than webpack: a webpack-built ES module carries webpack's own
// top-level __webpack_require__ runtime, which breaks webpack 4 consumers.
import { createRequire } from 'node:module';
import { dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import commonjs from '@rollup/plugin-commonjs';
import { babel } from '@rollup/plugin-babel';

const require = createRequire(import.meta.url);
const indexPath = fileURLToPath(new URL('./index.js', import.meta.url));
const packageDir = dirname(indexPath);
const ENTRY = '\0cose-base-esm-entry';

// index.js is CommonJS and assigns its members to an object at run time, so
// built on its own it gives the module build only a default export. Generate
// an entry that also re-exports every member of index.js by name, so both
// `import { CoSELayout } from 'cose-base'` and
// `require('cose-base').CoSELayout` keep working when a bundler resolves
// cose-base.mjs.
function esmEntry() {
  return {
    name: 'esm-entry',
    resolveId(id) {
      return id === ENTRY ? ENTRY : null;
    },
    load(id) {
      if (id !== ENTRY) return null;
      // Drop the cached copies, so that rollup -w sees members added since.
      for (const cached of Object.keys(require.cache)) {
        if (cached.startsWith(packageDir + sep) && !cached.includes('node_modules')) {
          delete require.cache[cached];
        }
      }
      const names = Object.keys(require(indexPath));
      return [
        `import coseBase from ${JSON.stringify(indexPath)};`,
        'export default coseBase;',
        ...names.map((name) => `export var ${name} = coseBase.${name};`),
      ].join('\n');
    },
  };
}

// @rollup/plugin-commonjs names the wrapper of index.js after the folder it
// sits in, so build from a checkout named cose-base to reproduce the committed
// cose-base.mjs byte for byte. Another folder name only renames that wrapper.
export default {
  input: ENTRY,
  external: ['layout-base'],
  output: {
    file: 'cose-base.mjs',
    format: 'es',
    generatedCode: 'es5',
  },
  plugins: [esmEntry(), commonjs(), babel({ babelHelpers: 'bundled' })],
};

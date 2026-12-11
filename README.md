cose-base
================================================================================

## Description

This is a core module for compound spring embedder based layout styles such as CoSE-Bilkent, fCoSE, and CiSE.

## Dependencies

 * layout-base ^2.0.0

## Usage instructions

Add `cose-base` as a dependecy to your layout extension.

`require()` in the extension to reach functionality:

 * `var CoSEConstants = require('cose-base').CoSEConstants`,
 * `var CoSELayout = require('cose-base').CoSELayout`,
 * `...`

To reach functionality of `layout-base`:

 * `var Integer = require('cose-base').layoutBase.Integer`,
 * `var Layout = require('cose-base').layoutBase.Layout`,
 * `...`

The package also ships an ES module build, `cose-base.mjs`, referenced by the `module` field of `package.json`. Bundlers that honour that field (webpack, Vite, Rollup with `@rollup/plugin-node-resolve`, and esbuild for browser targets as long as nothing in the bundle loads the package with `require()`) use it. It has a default export and a named export for each member, and imports `layout-base` as an external dependency:

 * `import { CoSELayout, layoutBase } from 'cose-base'`

Node and anything else that reads `main` (including esbuild once anything in the bundle loads the package with `require()`, as cytoscape-fcose and cytoscape-cose-bilkent do) keep getting the UMD build, `cose-base.js`.

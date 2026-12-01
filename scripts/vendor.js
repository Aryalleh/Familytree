// SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
// Copyright (c) 2026 Aryalleh (https://github.com/Aryalleh)
// Required Notice: keep this header in all copies. Noncommercial use only; see LICENSE and NOTICE. [id: f0254169-6ce8-4513-a107-c2e8b90a64d3]
// Copies the dagre layout library into public/vendor so the frontend has no CDN dependency.
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("public/vendor", { recursive: true });
copyFileSync("node_modules/@dagrejs/dagre/dist/dagre.esm.js", "public/vendor/dagre.esm.js");
copyFileSync("node_modules/@dagrejs/dagre/dist/dagre.esm.js.LEGAL.txt", "public/vendor/dagre.LEGAL.txt");
console.log("vendored dagre");

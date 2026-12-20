import { defineManifest } from "@crxjs/vite-plugin";

export default defineManifest({
  manifest_version: 3,

  name: "Clarifly",

  description: "AI Reading Assistant",

  version: "1.0.0",

  action: {
    default_popup: "index.html",
    default_title: "Clarifly",
  },

  permissions: [
    "storage",
    "activeTab",
    "scripting",
  ],

  icons: {
    "16": "icons/icon16.png",
    "32": "icons/icon32.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png",
  },

  content_scripts: [
  {
    matches: ["<all_urls>"],
    js: ["src/content/index.ts"],
  },
],
});
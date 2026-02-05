# Project Context: Want Will Won't

This file tracks the development progress and decisions for the "Want Will Won't" application.

***Note: This file should be kept updated to ensure context is not lost between development sessions.***

## Design Brief

The `DesignBrief.md` file is the foundational document for this project. It outlines the core concept, user experience, technical architecture, and future roadmap.

**Aims of the Design Brief:**

*   **Single Source of Truth:** To serve as the primary reference for all project decisions.
*   **Clarity and Focus:** To ensure that all development work is aligned with the project's goals.
*   **Onboarding:** To quickly bring any new contributors up to speed on the project's vision.

## Current Status

We have just established the initial development environment for the project.

**Decisions Made:**

*   **Platform:** We will start by building a **web application** to prioritize low-friction onboarding and cross-platform accessibility. We are using modern web technologies to create a Progressive Web App (PWA) that will feel very similar to a native app. Native mobile apps can be considered later if a dedicated user base emerges.
*   **Technology Stack:** We are using a **Node.js** backend with the **Express** framework.

**Actions Taken:**

1.  **Configured `.idx/dev.nix`:**
    *   Added `nodejs_20` to `packages`.
    *   Added the `dbaeumer.vscode-eslint` extension.
    *   Configured `onCreate` and `onStart` lifecycle hooks to run `npm install` and `npm run dev`.
    *   Configured a web preview for the development server.
2.  **Created `package.json`:**
    *   Initialized the project with basic details.
    *   Added `express` as a dependency.
    *   Created a `dev` script to run the server.
3.  **Created `index.js`:**
    *   Set up a minimal "Hello, World!" Express server to verify the environment.
4.  **Installed Dependencies:**
    *   Ran `npm install` to download initial packages.

## Next Steps

1.  Reload the IDX environment to apply the `dev.nix` changes.
2.  Verify that the development server starts automatically and the "Hello, Want Will Won't!" message is visible in the web preview.
3.  Begin designing and building the core application logic.

Product Design Brief: Want Will Won't

Version: 0.3 (Platform Strategy Update)
Date: February 5, 2026
Project Codename: WWW-Decider

1. Executive Summary

"Want Will Won't" is a real-time collaborative decision-making tool designed to eliminate "analysis paralysis" in groups. Unlike binary (Yes/No) apps, it introduces a third option—"Will"—to capture passive agreement, which is often the key to social compromise.

Core Philosophy: The best choice isn't always what everyone loves; it's often what nobody hates.

Long Term Goal: To function as both a standalone app and a "Veto Vote" embeddable widget for third-party websites, offering a nuanced alternative to First-Past-The-Post polling.

2. Voting Modes & Mechanics

The host can configure the "Granularity" of the session during setup.

Mode A: Classic (Trinary)

The default, speed-focused experience.

WANT (Green): "Active desire." (2 Points)

WILL (Amber): "Passive acceptance / Compromise." (1 Point)

WON'T (Red): "Hard Veto." (Veto/-100 Points)

Mode B: Granular (Precision)

For when nuance matters more than speed.

Scale: 1-10 or 1-100 (Host selectable).

Visuals: A sliding gradient from Red (Low) to Green (High).

The "Veto Vote": A distinct Black button/zone at the bottom of the scale (0). This acts as a hard stop, distinct from just a "low score".

Settings & Toggles

Veto Toggle: Host can disable the "Hard Veto" (Black button), forcing users to simply rate low (1/10) rather than block an option entirely.

3. Scoring Algorithms

Standard Matching (Consensus)

Trinary: Simple summation. (Want=2, Will=1).

Hierarchy: Golden Match (All Want) > Silver Match (Mixed) > Bronze Match (All Will).

Granular:

Method: Geometric Mean. $\sqrt[n]{x_1 \times x_2 \times \dots \times x_n}$

Why: This naturally penalizes polarization. A [10, 10, 1] score (Mean ≈ 4.6) loses to a [6, 6, 6] score (Mean = 6). It favors the option everyone is "okay" with over the one that splits the room.

Inverse Matching (The Chores Mode)

Use Case: Assigning negative tasks (cleaning, bills). We look for divergence.

Logic: If User A "Wants" it (or hates it less) and User B "Won't" do it, that is a perfect match.

Formula (2-Person): $| UserA - UserB |$. Maximize the difference.

Challenge (N-Person): As group size grows, we assign the task to the user with the highest "Want" score relative to the group's average disapproval. Note: Complexity here is high; MVP may limit Inverse Mode to 2 users initially.

4. Content & Use Cases

Standard Categories

Entertainment: Movies, Genres, Board Games.

Dining: Takeaways, Restaurants, Cuisines.

Expanded Modes

"Our Favourites" (Fun/Trivia): Low stakes opinion matching.

Lists: European Countries, US States, Best Crisps flavors.

Major Life Decisions: High stakes, requires discussion.

Lists: University Choices, House Hunting, Baby Names.

The "Spicy" Mode (18+):

Concept: A tool for couples/groups to discuss boundaries and interests honestly.

Tone: Clinical, mature, and non-explicit.

Focus: Kinks, Activities, Boundaries.

Safety: "Won't" is strictly respected as a hard boundary.

5. User Journeys & Data Strategy

Setup (The Host)

No Login: Open app, "Create Session".

Config: Choose Mode (Trinary/Granular), Toggle Veto, Select Category.

Input: Select preset list or Manual Entry.

Future: OCR Scan of a menu/list.

Joining (The Guests)

Methods: QR Code (In-person) or Magic Link (Remote).

Auth: Anonymous Authentication (Firebase). Users are ephemeral.

Results

Hidden Voting: Votes are masked until everyone finishes.

The Reveal: Results sorted by the algorithm.

Tie-Breaker: "Spin the Wheel" for mathematical ties.

6. Technical Architecture & Platform Strategy (MVP)

**Platform: Web Application First**

For the initial launch, the project will be developed as a web application, prioritizing speed of access and a frictionless user experience.

*   **Rationale:** The core user journey involves sharing a session with a group for a spontaneous decision. A web app excels here, as users can join instantly via a shared link without needing to download anything from an app store. This low barrier to entry is critical for social and "in-the-moment" tools.
*   **Technology:** We will use a standard web stack built on **Node.js** with the **Express** framework. The front-end will be rendered as a **Progressive Web App (PWA)**, allowing for an app-like experience, including the ability to "Add to Home Screen".
*   **Future Native Apps:** While a web app is the starting point, a native smartphone app (e.g., using Swift for iOS or Kotlin for Android) remains a future possibility. This would be pursued if a dedicated, high-engagement user base emerges that would benefit from deeper OS integrations.

**Database: Firebase Firestore**

*   **Rationale:** Firestore is a real-time, NoSQL database that is perfect for the collaborative nature of this app. Changes will sync across all clients instantly without needing to manually refresh.

**Data Privacy:**

*   **Standard:** Data stored in `sessions/{id}`.
*   **TTL (Time To Live):** All session data will be configured to auto-delete after a short period (e.g., 24 hours) to ensure user privacy.
*   **Identity:** The MVP will use anonymous authentication. No email, phone numbers, or personal user accounts will be required, further reducing friction.

**Visual Identity:**

*   **WANT:** High saturation Green.
*   **WILL:** Warm Amber.
*   **WON'T:** Alert Red.
*   **VETO VOTE:** Pure Black (#000000).

7. Future Roadmap

Embeddable Widget: A <script> tag allowing blogs to embed a "Want Will Won't" poll for their readers (e.g., "Vote on the best Star Wars movie").

Couples Profiles: Local-storage based history to remember "We both hate Horror" for next time.

Smart Suggestions: "You both picked Italian last time, try this place."

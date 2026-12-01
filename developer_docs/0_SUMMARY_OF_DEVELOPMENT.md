# Developer Docs & AI Memory Summary

This folder serves as the central directory for development summaries, architectural decisions, and next steps for the Pawns-Poses-Insight project. Future AI developers should read these files to understand past milestones, code structure, and the roadmap.

> [!IMPORTANT]
> **Keep Documentation Updated**: As features are added or existing code is refactored, it is **required** that you update the files in this folder (adding new chronological milestone logs and updating roadmap files) so that subsequent developer sessions retain perfect context.

---

## 📂 Folder Contents (Ordered Chronologically)

### 0. [SUMMARY_OF_DEVELOPMENT.md](file:///d:/F%20drive/client%20projects/pnp/pawns-poses-insight/developer_docs/0_SUMMARY_OF_DEVELOPMENT.md) (This File)
Overview of the system architecture, history of milestones, and unified roadmap.

### 1. [1_MOVE_VALIDATION_FIXES.md](file:///d:/F%20drive/client%20projects/pnp/pawns-poses-insight/developer_docs/1_MOVE_VALIDATION_FIXES.md)
Details the transition to extracting FEN positions *before* user moves and real-time move validation (parsing SAN, matching legal square destinations, and selecting principles-based fallbacks) to prevent the AI recommending illegal moves.

### 2. [2_UNIFIED_PROMPTS_USAGE.md](file:///d:/F%20drive/client%20projects/pnp/pawns-poses-insight/developer_docs/2_UNIFIED_PROMPTS_USAGE.md)
Covers the prompt engineering consolidations. Explains the hybrid API strategy: fetching the core analysis (Recurring Weaknesses, Middlegame, and Endgame) in a single consolidated API call to enforce GM "Pawnsposes" persona voice, tone, and positional focus while saving tokens.

### 3. [3_ENHANCED_VIDEO_RECOMMENDATIONS.md](file:///d:/F%20drive/client%20projects/pnp/pawns-poses-insight/developer_docs/3_ENHANCED_VIDEO_RECOMMENDATIONS.md)
Explains the highly granular video category matching engine that parses specific weakness keyword clusters (e.g., pins, forks, back-rank mates, king activity) and compiles dynamic search queries for personalized educational recommendations.

### 4. [4_PRACTICE_BOARD_ANALYSIS.md](file:///d:/F%20drive/client%20projects/pnp/pawns-poses-insight/developer_docs/4_PRACTICE_BOARD_ANALYSIS.md)
Documents the upgrade of the practice arena to a fully interactive chessboard. Includes history navigation, move list traversal, analysis mode forking (truncating subsequent plies), deactivating/activating opponent bot responses (Self-Analysis), try-catch wrapper handlers for illegal moves, and a bouncy chess.com-like game outcome modal.

### 5. [5_REPORT_QUALITY_IMPROVEMENTS.md](file:///d:/F%20drive/client%20projects/pnp/pawns-poses-insight/developer_docs/5_REPORT_QUALITY_IMPROVEMENTS.md)
Details report accuracy improvements: excluding material blunders/missed material that occur when the player is already down by 3 or more pawns (losing positions) and adding strict move/role attribution prompts to prevent misattributing opponent blunders.

### 6. [6_WHATSAPP_CONTACT_FIELD.md](file:///d:/F%20drive/client%20projects/pnp/pawns-poses-insight/developer_docs/6_WHATSAPP_CONTACT_FIELD.md)
Documents the addition of a WhatsApp phone number field with an international country code select dropdown (`countryCodes`), mandatory field enforcement (Name, Email, WhatsApp), email format validation, public email display (`contact@pawnsposes.com`), and FormSubmit integration.

### 7. [7_STUDENT_PLATFORM_REDESIGN.md](file:///d:/F%20drive/client%20projects/pnp/pawns-poses-insight/developer_docs/7_STUDENT_PLATFORM_REDESIGN.md)
Documents the comprehensive Student Platform UI/UX redesign: persistent collapsible left navigation sidebar (`AppLayout`), single reusable shared chessboard UI component (`ChessboardView` & `ChessboardControls`), personalized student command center dashboard, focused practice arena, structured study curriculum library, and competitive leaderboard with podium standings.

### 8. [8_PUZZLE_TRAINER_UI_AND_XP_SYSTEM.md](file:///d:/F%20drive/client%20projects/pnp/pawns-poses-insight/developer_docs/8_PUZZLE_TRAINER_UI_AND_XP_SYSTEM.md)
Documents the puzzle trainer UI/UX refinements: internal board coordinates alignment matching reference screenshots, decluttering puzzle panels, interactive Hint/Show move flow with green solution arrows and checkmate glows, vector SVG chess pieces, dynamic XP tracker bar with levels and +5 animations, and opponent auto-reply synchronization in Study mode.

### 9. [9_COIN_SYSTEM_AND_BOARD_UNLOCKS.md](file:///d:/F%20drive/client%20projects/pnp/pawns-poses-insight/developer_docs/9_COIN_SYSTEM_AND_BOARD_UNLOCKS.md)
Documents the gamified Coin System, progressive board UI unlocking milestones (400, 600, 800 Coins) enabling students to unlock and equip unique custom chessboard skins (Royal Amethyst, Tournament Green, Emerald Forest, Master Walnut, Obsidian Gold), and fixes for light-mode text readability and board coordinate contrast.

### 10. [10_PUZZLE_MOVE_FEEDBACK_AND_NAVIGATION.md](file:///d:/F%20drive/client%20projects/pnp/pawns-poses-insight/developer_docs/10_PUZZLE_MOVE_FEEDBACK_AND_NAVIGATION.md)
Documents wrong-move-only feedback, student-drawn line analysis, right-panel hint placement, and undo navigation for multi-step puzzle solutions.

### 11. [11_OPPONENT_REPERTOIRE_PRACTICE.md](./11_OPPONENT_REPERTOIRE_PRACTICE.md)
Documents on-demand, side-specific full-archive opponent move repertoires in Practice as Bot, per-position historical move counts, proportional move selection, and Stockfish fallback when the opponent has no recorded continuation. The practice repertoire stays in browser memory and is not saved to Firestore.

### 12. [12_LANDING_PAGE_REDESIGN.md](./12_LANDING_PAGE_REDESIGN.md)
Documents the minimal landing page, scroll-driven 3D board, Book Free Demo popup, FAQ and footer.

### 13. [13_AUTH_PAGES_REDESIGN.md](./13_AUTH_PAGES_REDESIGN.md)
Documents the redesigned Login and Register pages.

---

## 🛠️ General System Architecture & Context

The application is built with a React frontend using `react-chessboard` and a node-based background engine:
- **Authentication & User Profiles**: Handled via Firebase and synced through context/local providers.
- **AI Analysis**: Uses Google Gemini models (`gemini-2.5-flash` with dynamic fallback and config downgrades) to generate structured analysis of PGN formats.
- **Engine Analytics**: Employs Stockfish locally via `stockfishService` to calculate move recommendations, check legal moves, and provide puzzle feedback after incorrect moves.
- **Opponent Practice**: The selected recent games feed the scouting report. After choosing a side to play, the opponent's full platform archive is fetched and replayed locally (no Gemini call) for the bot's color; the move map stays in browser memory. Stockfish handles positions without historical moves.
- **UI/UX Design System**: Visual rules, design overrides, typography, and premium component specs are separate and managed in the [**`design-system/`**](file:///d:/F%20drive/client%20projects/pnp/pawns-poses-insight/design-system) folder.

---

## 🚀 Unified Future Roadmap & Improvements

### High Priority
1. **Model Fallback Logic**: Further streamline the error matching in `geminiService.ts` to seamlessly swap between Flash and Pro variants during regional quotas.
2. **Analysis Gauge**: Add a visual engine evaluation meter (graph or vertical side gauge) to the practice screen during Self-Analysis mode.
3. **Puzzle Trainer Expansion**: Automatically capture critical positions (where the player blundered or missed a tactic) from their practice session and generate target puzzles for them to train on.
4. **Auto YouTube Scraping**: Integrate dynamic search queries generated by `videoRecommendationService` with the YouTube Data API to fetch real-time educational videos directly.

- `14_LEARN_SECTION.md` – public `/learn` section using the Pawnsposes 2D board.

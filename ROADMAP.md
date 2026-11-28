# chess-site roadmap

_Last updated: 28 Nov 2026_

A custom chess board built with React, TypeScript, Tailwind and hand-drawn SVG pieces, live at **https://syptic.github.io/chess-site**.
This file is the plan. Each item links to a GitHub issue, and the issues are grouped into
[milestones](https://github.com/syptic/chess-site/milestones). Tick items here as issues close.

## Where things stand

**Live on `main`:**
- An 8×8 board with custom SVG pieces and drag-and-drop.
- Move shapes for every piece, path blocking for sliding pieces, and no capturing your own pieces.
- Pages deploy on every push to `main`.

**Done on `develop` but not merged yet:**
- Pawn captures, including the blocked double-step.
- Turn enforcement.
- Drops are checked again on release.
- Drag-image fix.
- Wooden board colours.

**Missing:**
- Castling, en passant and promotion.
- Check, checkmate, stalemate and draws.
- Touch support (HTML5 drag-and-drop doesn't fire on phones).
- Move history, undo and a new-game button.
- Tests (the only test is the CRA default, and it fails).

**Tech debt:**
- `handleDrop` mutates the previous state.
- x/y and rank/file are mixed up across files.
- Pieces are stored as space-separated strings.
- Debug `console.log`s fire on every dragover.
- Create React App is deprecated.
- Unused assets in `src/images`.

## Guiding principles
- **Keep it ours.** The rules engine and the custom pieces are the point of the project, so we build them ourselves and don't swap in `chess.js` or `react-chessboard`. Outside libraries are fine as a test oracle or for the optional Stockfish mode.
- **Rules before polish.** A pretty board that allows illegal moves isn't chess yet.
- **Tests guard the rules.** Perft counts will catch most move-generation bugs.
- **Separate repo.** The portfolio links to this repo or embeds it, and doesn't rewrite it.

## M0 · Foundation (do first)
- [ ] #10 Merge `develop` into `main`, then verify #5 and #6
- [ ] #11 Fix state mutation in `handleDrop`
- [ ] #12 Clarify board coordinates (rank/file) and add `Square` / `Piece` types
- [ ] #13 Remove debug logs, dead code and CRA boilerplate
- [ ] #14 Migrate Create React App → Vite (+ Vitest)
- [ ] #15 CI: typecheck, lint and test on every PR
- [ ] #16 Write a real README
- [ ] #5 Block moving with Piece (existing bug)
- [ ] #6 Dropping on invalid zone removes Piece (existing bug)

## M1 · Full chess rules
Refactor toward a pure `getLegalMoves(position)` so that the UI only asks "is this move legal?"
- [ ] #17 Move-generation test suite (perft)
- [ ] #18 Check detection, and no moves that leave your own king in check
- [ ] #19 Checkmate and stalemate
- [ ] #20 Castling
- [ ] #21 En passant
- [ ] #22 Pawn promotion with a piece picker
- [ ] #23 Draw rules: 50-move, threefold repetition, insufficient material

## M2 · Playable & polished
- [ ] #24 Click-to-move and touch support (pointer events)
- [ ] #25 Highlight legal moves, the last move and the selected piece
- [ ] #26 Move history (SAN) with undo / redo
- [ ] #27 Game controls: new game, flip board, captured pieces
- [ ] #28 Board coordinates, animations and sounds
- [ ] #29 Responsive layout and keyboard accessibility

## M3 · Game features
- [ ] #30 FEN / PGN import & export
- [ ] #31 Save the game locally and resume it
- [ ] #32 Play vs computer (own minimax engine first, Stockfish WASM optional)
- [ ] #33 Chess clock / time controls
- [ ] #34 Online play via share link (bigger project, after M1 and M2)

## M4 · Showcase
- [ ] #35 Showcase chess-site on the portfolio
- [ ] #36 Board themes, keeping the custom piece set as the default

## Suggested next three
1. **#10:** merge `develop`. It's already written and will make the live site noticeably better.
2. **#12 + #11:** fix the coordinate and type cleanup. Every rule in M1 is easier after this.
3. **#17 + #18:** add perft tests and check detection. These are the backbone of legal chess.

# Pawnsposes Learn: full content rewrite, all four levels

For the developer. This one file holds the new content for every topic in the Learn section of pawnsposes.com (www.pawnsposes.com/learn): 4 levels, 18 topics. It replaces the text, boards and quizzes the site shows today. Topic names and site ids (l1m1 to l4m4) match the site, so each topic maps onto an existing page. Nothing on the live site has been changed yet.

## How this file is laid out

- One section per level, in site order: Level 1 Beginner, Level 2 Intermediate, Level 3 Advanced, Level 4 FIDE & Competitive.
- Each level opens with its own short note for the developer (who it is for, how its items are written, how it was checked), then its topics.
- Each topic starts with a line `## Topic: <name>  (<level>, site id <id>)`, a short introduction, and then the same five tabs the site has today, always in this order:
  1. `### 1. Lesson`: the lesson parts. Each part has a board (FEN), the moves to animate ("Moves to show"), the lesson text and a "Remember" box.
  2. `### 2. Examples`: real games and labelled teaching positions, each with a board, the moves and what to notice.
  3. `### 3. Notes`: the written study notes for the topic, with the books, coaches and articles they draw on.
  4. `### 4. Practice`: puzzles from easy to hard, each with a task, solution and explanation (for the site's Hint and Show answer buttons).
  5. `### 5. Checkpoint (test)`: multiple-choice questions (four options, correct answer, reason) and position questions (board, task, solution, explanation).
- An appendix at the end lists, level by level, what the writers could not check.

## Conventions

- Boards are FEN strings (Forsyth-Edwards Notation, six fields). The side to move is inside the FEN (`w` or `b`) and is also written out next to it. Load the FEN into the board component as is. Levels write the board line slightly differently: a line starting "FEN:" (Levels 2 and 3), a "Board:" bullet with the FEN in code format (Level 1), or a "Board: FEN:" bullet (Level 4). The FEN itself is the same format everywhere.
- Moves are SAN (standard algebraic notation) with move numbers, played from the board's position: `13.Rxd7! Rxd7 14.Rd1` for White, `23...Qg3!!` for Black. `!` and `?` marks are annotation, not part of the move. Labels used for move lines: "Solution", "Moves to show", "Answer", "Answer (SAN)" and "Key line".
- "Check: none" marks a board whose answer is a plan or an evaluation, not a single move.
- Sources: real games give players, event and year. Positions built for the lesson are labelled "teaching position" or "Pawnsposes training position". No game was invented.
- Engine notes in brackets (for example "Stockfish: about +3.8") are for the coach and developer; the site can hide them from students.
- Pass marks: Level 1 suggests 80 percent per Checkpoint; Levels 3 and 4 give a pass mark at the end of each Checkpoint (about 75 percent); Level 2 gives none, so 75 percent would match Level 3.

## Size

| Level | Players | Topics | Boards (FEN) |
|---|---|---|---|
| Level 1 Beginner | new players, up to about 900 | 5 | 141 |
| Level 2 Intermediate | about 900 to 1400 | 5 | 233 |
| Level 3 Advanced | about 1400 to 1900 | 4 | 144 |
| Level 4 FIDE & Competitive | 1900 and above | 4 | 112 |
| Total | | 18 | 630 |

## Table of contents

- [Pawnsposes Learn: Level 1 Beginner (full rewrite)](#pawnsposes-learn-level-1-beginner-full-rewrite)
  - l1m1: [The World of Chess](#topic-the-world-of-chess--level-1-beginner-site-id-l1m1)
  - l1m2: [Special Moves](#topic-special-moves--level-1-beginner-site-id-l1m2)
  - l1m3: [The Art of Checkmate](#topic-the-art-of-checkmate--level-1-beginner-site-id-l1m3)
  - l1m4: [Intro to Tactics](#topic-intro-to-tactics--level-1-beginner-site-id-l1m4)
  - l1m5: [Opening Principles](#topic-opening-principles--level-1-beginner-site-id-l1m5)
- [Pawnsposes Learn: Level 2 Intermediate (full rewrite)](#pawnsposes-learn-level-2-intermediate-full-rewrite)
  - l2m1: [Advanced Tactics](#topic-advanced-tactics--level-2-intermediate-site-id-l2m1)
  - l2m2: [Positional Chess](#topic-positional-chess--level-2-intermediate-site-id-l2m2)
  - l2m3: [Essential Endgames](#topic-essential-endgames--level-2-intermediate-site-id-l2m3)
  - l2m4: [Opening Foundations](#topic-opening-foundations--level-2-intermediate-site-id-l2m4)
  - l2m5: [Calculation Technique](#topic-calculation-technique--level-2-intermediate-site-id-l2m5)
- [Pawnsposes Learn: Level 3 Advanced (full rewrite)](#pawnsposes-learn-level-3-advanced-full-rewrite)
  - l3m1: [Deep Strategy](#topic-deep-strategy--level-3-advanced-site-id-l3m1)
  - l3m2: [Advanced Dynamics](#topic-advanced-dynamics--level-3-advanced-site-id-l3m2)
  - l3m3: [Endgame Mastery](#topic-endgame-mastery--level-3-advanced-site-id-l3m3)
  - l3m4: [Pro Repertoire](#topic-pro-repertoire--level-3-advanced-site-id-l3m4)
- [Level 4: FIDE & Competitive (rated 1900 and above): full rewrite](#level-4-fide--competitive-rated-1900-and-above-full-rewrite)
  - l4m1: [Pro Opening Prep](#topic-pro-opening-prep--level-4-fide--competitive-site-id-l4m1)
  - l4m2: [Elite-Level Play](#topic-elite-level-play--level-4-fide--competitive-site-id-l4m2)
  - l4m3: [Tournament Psychology](#topic-tournament-psychology--level-4-fide--competitive-site-id-l4m3)
  - l4m4: [Deep Self-Analysis](#topic-deep-self-analysis--level-4-fide--competitive-site-id-l4m4)
- [Appendix: what could not be checked](#appendix-what-could-not-be-checked)

---

# Pawnsposes Learn: Level 1 Beginner (full rewrite)

For the developer: this file holds the new content for all five Level 1 topics, in the order the site shows them: The World of Chess (l1m1), Special Moves (l1m2), The Art of Checkmate (l1m3), Intro to Tactics (l1m4), Opening Principles (l1m5). Each topic has the same five tabs as the site today: Lesson, Examples, Notes, Practice, Checkpoint.

How to read each item
- Board: a FEN string plus side to move. Load it into the site's board component as is.
- Moves to show / Solution: standard algebraic notation (SAN) from that position, with move numbers.
- Practice items carry a Hint and an Explanation, matching the site's Hint and Show answer buttons.
- Checkpoint: multiple-choice questions (A-D, correct letter given) and position questions (board, answer, the move line, explanation). Suggested pass mark: 80 percent.
- "Position from" names the real game or opening trap a board was taken from.

Sources: content was written from standard teaching material, cited per item. Main sources: FIDE Laws of Chess; Capablanca, Chess Fundamentals; Lasker's Manual of Chess; Seirawan, Play Winning Chess and Winning Chess Tactics; Pandolfini; Fine, Ideas Behind the Chess Openings; Chernev, Logical Chess; Nimzowitsch, My System; Renaud and Kahn, The Art of the Checkmate; Heisman, "Is it safe?" and Back to Basics: Tactics; Nunn, Secrets of Practical Chess; the Steps Method (Brunia and van Wijgerden); Yusupov, Build Up Your Chess; coach videos by IM John Bartholomew, GM Daniel Naroditsky and GothamChess; Edward Winter's Chess Notes for game sources. Every game is a real, recorded game with players, place and year; no game was invented.

How everything was checked: every FEN was checked for legality, every game score was replayed move by move from the starting position, and every solution was checked by a chess engine written for this job (its move generator passes the standard perft tests). Mates were checked by exhaustive search, so "unique" means no other first move mates as fast; other answers were checked by search to depth 3 to 6, and alternatives the engine found are listed. Positional opening questions are marked as principle-based where an engine verdict would not mean anything. Stockfish was not used; a Stockfish re-check can be added later.

---

## Topic: The World of Chess  (Level 1 Beginner, site id l1m1)

The board, the pieces, notation, captures and how a game ends. Coaches treat this as "board vision": seeing every square each piece controls, every capture, every check. Almost every beginner loss comes from a gap here, not from a lack of opening knowledge.

### 1. Lesson

**Part 1: The board and the set-up**

- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Moves to show: none (static diagram)

The board has 64 squares in 8 files (columns a to h, left to right from White's side) and 8 ranks (rows 1 to 8, from White's side up). Every square has one name: the file letter then the rank number, so e4 is the square where the e-file meets the 4th rank. Squares of the same colour that touch corner to corner form a diagonal, such as a1-h8 (the "long dark diagonal") and h1-a8 (the "long light diagonal").

Set-up checks that every coach uses: a light square in each player's right-hand corner ("light on the right"); the queen goes on her own colour (white queen on d1, a light square; black queen on d8, a dark square); kings face each other on the e-file. Rooks go in the corners, knights next to them, bishops next to the knights.

Names you will hear all the time: the king's side of the board (files e to h) is the "kingside", the queen's side (files a to d) is the "queenside". The four squares d4, e4, d5 and e5 are "the centre"; the 12 squares around them (c3 to f3, c6 to f6, and the c- and f-file squares between) are the "extended centre". Pieces in and near the centre reach more squares, which is why opening principles are built around it.

Remember:
- Light square on the right; queen on her own colour.
- Files a to h, ranks 1 to 8, so every square has one name (e4, g7).
- Diagonals are lines of one colour: a bishop never changes colour.
- The centre is d4, e4, d5, e5.

**Part 2: How the long-range pieces move, and why the centre matters**

- Board: `8/7k/8/8/3Q4/8/8/K7 w - - 0 1` (White to move)
- Moves to show: none (static diagram)

The rook moves any number of squares along a file or rank; the bishop any number along a diagonal; the queen combines both. None of them can jump: the first piece in the way stops them, and if that piece is an enemy piece they may capture it.

Count how many squares each piece reaches on an empty board. A queen on d4 reaches 27 squares; in the corner only 21. A bishop in the centre reaches 13; in the corner only 7. A rook reaches 14 squares from anywhere on an empty board, but in a real game it needs open files (files with no pawns) to use them. This single table explains most of what coaches mean by "activity": a piece is worth what it can reach.

Each bishop lives on one colour for the whole game. A player who keeps both bishops covers both colours (the "bishop pair"), and that is worth about half a pawn extra in open positions (GM Larry Kaufman, "The Evaluation of Material Imbalances", 1999).

Remember:
- Rook: files and ranks. Bishop: diagonals. Queen: both. None of them jumps.
- Central pieces reach more squares: queen 27 in the centre vs 21 in the corner, bishop 13 vs 7.
- A bishop is stuck on one colour for the whole game.
- Rooks need open files to work.

**Part 3: Knight, king and pawn: the short-range pieces**

- Board: `8/7k/8/8/4N3/8/8/K7 w - - 0 1` (White to move)
- Moves to show: none (static diagram)

The knight moves in an L: two squares in one direction and one square to the side. It is the only piece that jumps over others. Two facts every strong player knows by heart: a knight always lands on the opposite colour to the one it left, and a knight is slow over short distances. From e4 it needs two moves to reach a diagonal neighbour such as f5 (e4-d6-f5) and three moves to reach the square right in front of it, e5. A knight in the centre reaches 8 squares, in the corner only 2: "a knight on the rim is dim" (Tarrasch).

The king moves one square in any direction. It may never move onto a square attacked by an enemy piece, so two kings can never stand next to each other. In the endgame the king becomes a strong fighting piece and should walk to the centre.

The pawn moves straight forward one square, or two squares on its first move, but it captures one square diagonally forward. It can never move backwards. A pawn blocked by any piece in front of it cannot move at all, even though it could still capture diagonally. Pawns guard the two squares diagonally in front of them: a white pawn on e4 controls d5 and f5, which is why central pawns are so valuable.

Remember:
- Knights jump and always change square colour.
- A knight needs 3 moves to reach the square straight in front of it.
- Kings never stand next to each other.
- Pawns move straight, capture diagonally, never go back.

**Part 4: Reading and writing chess notation**

- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Moves to show: 1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3 Qe7

Algebraic notation writes the piece letter and the square it moves to: K king, Q queen, R rook, B bishop, N knight (N because K is taken). Pawns get no letter: "e4" means a pawn moves to e4. A capture adds x: "Bxf3" is a bishop capturing on f3; a pawn capture names the file the pawn came from: "dxe5". Check is +, checkmate is #. Castling kingside is O-O and queenside O-O-O. Promotion is written e8=Q.

When two identical pieces can reach the same square, add the file (or rank) they come from: "Nbd7" means the knight from the b-file goes to d7, "R1e2" means the rook on the first rank goes to e2. Coaches also use symbols: ! good move, !! brilliant, ? mistake, ?? blunder, !? interesting, ?! dubious.

The moves on this board are the start of the most famous teaching game ever played, Morphy vs the Duke of Brunswick and Count Isouard, Paris 1858. Play them through and say each move out loud: "pawn to e4, pawn to e5, knight to f3..." Reading notation fluently is what lets you learn from books and replay master games.

Remember:
- K Q R B N; pawns have no letter.
- x capture, + check, # mate, O-O and O-O-O castling, e8=Q promotion.
- Nbd7 says which knight when two could go.
- ! good, ? mistake, ?? blunder.

**Part 5: Captures, piece values and safe trades**

- Board: `6k1/5ppp/2n5/4p3/8/5N2/5PPP/4R1K1 w - - 0 1` (White to move)
- Moves to show: 1.Nxe5 Nxe5 2.Rxe5

The standard values are pawn 1, knight 3, bishop 3, rook 5, queen 9; the king cannot be traded. These numbers come from Capablanca's and Lasker's teaching and are still the starting point every coach uses. Treat them as a guide, not a law: an active piece is worth more than a passive one, and a bishop is usually slightly better than a knight in open positions.

Before you capture, count. A piece is "hanging" if it is attacked and not defended. If a target is attacked more times than it is defended, you can usually win it; capture with your cheapest attacker first. In the diagram the e5 pawn is attacked twice (knight and rook) and defended once (knight). 1.Nxe5 Nxe5 2.Rxe5 wins a clean pawn. Starting with 1.Rxe5? Nxe5 2.Nxe5 gives a rook (5) for a knight and pawn (4).

Counting the number of attackers is not enough: you must also count the value of what changes hands. Dan Heisman's method (Back to Basics: Tactics) is to write the sequence out: what do I win at each step, what do I lose, and can my opponent stop the sequence early when it suits them?

The habit that saves the most games at this level is Heisman's "Is it safe?" check before every move: after the move I want to play, can my opponent capture something for free, or give a check that wins something?

Remember:
- P 1, N 3, B 3, R 5, Q 9.
- Attacked more times than defended: you can usually win it.
- Capture with the cheapest piece first.
- Before every move ask: is it safe?

**Part 6: Check, the three ways out, and how a game ends**

- Board: `6k1/5ppp/8/8/1Q6/2B4P/5PP1/4r1K1 w - - 0 1` (White to move)
- Moves to show: 1.Bxe1

A king that is attacked is "in check", and the player must end the check on the very next move. There are only three ways: move the king to a safe square, capture the checking piece, or block the line between them (blocking is impossible against a knight or a pawn). In the diagram White can play Kh2, block with Qf1, or capture with Bxe1. A good player always looks at all three and picks the best one: here the capture wins a whole rook.

A double check (two pieces giving check at once) can only be answered by a king move, because you cannot block or capture two pieces with one move. That is why double checks are so dangerous.

The game ends with checkmate (check with no way out), resignation, or a win on time. It is a draw by stalemate (the player to move is not in check but has no legal move), by agreement, by threefold repetition of the same position with the same player to move, by the 50-move rule (50 moves by each side with no capture and no pawn move, on claim), or when neither side can possibly mate: king against king, king and bishop against king, king and knight against king, or kings with bishops on the same colour (FIDE Laws of Chess, Articles 5 and 9).

Touch-move: in a real game, if you deliberately touch one of your pieces you must move it, and if you touch an enemy piece you must capture it if you legally can (FIDE Article 4). Say "I adjust" (j'adoube) before straightening a piece.

Remember:
- Out of check: move the king, capture the checker, or block.
- Double check: only a king move works.
- Stalemate is a draw, not a win.
- K vs K, K+B vs K, K+N vs K are dead draws.

### 2. Examples

**Example 1: Reading a whole game: the Opera Game**

- Source: Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris 1858. Annotated in Chernev, Logical Chess: Move by Move (1957) and by almost every coach (GothamChess, Naroditsky, ChessKid) as the first master game to study.
- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Solution / moves to show: 1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3 Qe7 8.Nc3 c6 9.Bg5 b5 10.Nxb5 cxb5 11.Bxb5+ Nbd7 12.O-O-O Rd8 13.Rxd7 Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8#
- Why it illustrates the idea: Replay all 17 moves. Every notation symbol appears: captures (4.dxe5, 5.Qxf3), checks (11.Bxb5+, 16.Qb8+), queenside castling (12.O-O-O), a move that names which knight (11...Nbd7) and mate (17.Rd8#). Morphy brings a new piece into play almost every move while Black spends moves taking pawns and moving pieces twice. Count developed pieces after move 12: White has queen, both bishops, rook and king safe; Black's bishop f8 and rook h8 never move. That is the lesson coaches draw from this game: activity beats material.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 2: Material is not everything: Legall's Mate**

- Source: Kermur de Legall vs Saint Brie, Paris 1750. Named mating pattern in Renaud & Kahn, The Art of the Checkmate (1953).
- Board: `rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5` (White to move)
- Solution / moves to show: 5.Nxe5 Bxd1 6.Bxf7+ Ke7 7.Nd5#
- Why it illustrates the idea: Black's bishop on g4 "pins" the knight on f3 to the queen, so Black thinks the knight cannot move. Legall plays 5.Nxe5! anyway. Black grabs the queen with 5...Bxd1?? and wins 9 points of material, but 6.Bxf7+ Ke7 7.Nd5# is mate. Lesson for counting: before you take material, check what forcing moves (checks, captures) your opponent gets in reply. The king is worth more than all the pieces together. Black had to play 5...dxe5, losing only a pawn.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 3: Grabbing two rooks and getting mated: the Peruvian Immortal**

- Source: Esteban Canal vs NN, simultaneous exhibition, Budapest 1934. Used in Edward Winter's Chess Notes and many coaching courses on Boden's mate.
- Board: `r3k1nr/pp1n1ppp/2p1p3/q7/1b1P1B2/P1N2Q1P/1PP1BPP1/R3K2R b KQkq - 0 10` (Black to move)
- Solution / moves to show: 10...O-O-O 11.axb4 Qxa1+ 12.Kd2 Qxh1 13.Qxc6+ bxc6 14.Ba6#
- Why it illustrates the idea: Black has just castled queenside. Canal plays 11.axb4!!, letting Black take a rook with check. After 11...Qxa1+ 12.Kd2! Qxh1 Black has won two rooks (10 points) but every Black piece is far from its king. 13.Qxc6+! bxc6 14.Ba6# ends it: the two bishops cover every escape square. Count with the king in mind: the material Black won was on the wrong side of the board.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 4: Double check: only the king can move**

- Source: Richard Reti vs Savielly Tartakower, Vienna 1910 (offhand game; see Edward Winter, Chess Notes, "Reti v Tartakower").
- Board: `rnbQkb1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR b kq - 1 9` (Black to move)
- Solution / moves to show: 9...Kxd8 10.Bg5+ Kc7 11.Bd8#
- Why it illustrates the idea: After 9.Qd8+!! Kxd8 White plays 10.Bg5+, a double check: the bishop checks from g5 and the rook on d1 checks down the open d-file. Black cannot block both or capture both, so the king must move: 10...Kc7 11.Bd8# (10...Ke8 11.Rd8# is also mate). Rule from the lesson in action: against a double check you have only king moves.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 5: Counting an exchange the coach's way**

- Source: Teaching position in the style of Dan Heisman, Back to Basics: Tactics (2007), chapter on counting.
- Board: `6k1/5ppp/2n5/4p3/8/5N2/5PPP/4R1K1 w - - 0 1` (White to move)
- Solution / moves to show: 1.Nxe5 Nxe5 2.Rxe5
- Why it illustrates the idea: Attackers of e5: knight f3 and rook e1 (2). Defenders: knight c6 (1). Capture with the cheapest attacker first: 1.Nxe5 Nxe5 2.Rxe5 and White is a pawn up. The wrong order 1.Rxe5? Nxe5 2.Nxe5 trades a rook for knight and pawn and loses a point. Same squares, same pieces, different result: order matters.
- Verification: Line checked legal move by move.

**Example 6: The fastest mate: reading diagonals**

- Source: Fool's Mate pattern, described in Greco's manuscripts (c. 1620) and in every beginner course.
- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Solution / moves to show: 1.f3 e5 2.g4 Qh4#
- Why it illustrates the idea: 1.f3 e5 2.g4?? Qh4#. White opened the e1-h4 diagonal to their own king by moving the f- and g-pawns. Practise "board vision": before moving a pawn in front of your king, look along every diagonal and file that the move opens.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

### 3. Notes

**Board vision**

- Know the colour of any square without looking: a1 is dark; a square is dark when the file number (a=1 ... h=8) plus the rank number is even. e4 is 5+4=9, odd, so light.
- The long diagonals a1-h8 and h1-a8 cross the centre; bishops on them are powerful. Beginners miss captures along them more than any other line.
- Knight geometry: one move changes colour; reaching a square of the same colour always takes an even number of moves. A knight next to its target in a straight line needs 3 moves.
- Steps Method (Brunia & van Wijgerden, Step 1) trains this with "which squares does this piece attack?" drills before any tactics. Do them: they pay off for years.

**Piece values in practice**

- Starting values: P 1, N 3, B 3, R 5, Q 9 (Capablanca, Chess Fundamentals, 1921). Modern refinement (Kaufman, 1999): N and B about 3.25 each, bishop pair worth about +0.5, R 5, Q about 9.75.
- Common trades: two minor pieces (6) are usually better than a rook and pawn (6) in the middlegame because pieces work together; a queen (9) is roughly equal to two rooks (10) or rook + minor + pawn.
- "The exchange" means rook for a minor piece. Winning the exchange = +2.
- Value changes with activity: a rook stuck behind its own pawns or a bishop blocked by its own pawns ("bad bishop") is worth less than its number.

**Counting exchanges (Heisman)**

- List attackers and defenders of the target, including long-range pieces lined up behind each other ("batteries" and x-rays).
- Capture with the lowest-value attacker first. Your opponent will also recapture with their cheapest defender.
- At every step either side may stop. Ask: after each capture, is the side to move ahead? If yes, they will stop there.
- More attackers than defenders is necessary but not sufficient: if your attackers are worth more than the defenders, you can still lose material (see Checkpoint position 1).

**Thinking process before every move**

- Heisman's "Is it safe?": after my move, can the opponent capture something for free or give a dangerous check?
- Ask what your opponent's last move threatens before you think about your own plan. Most beginner blunders ignore the opponent's threat.
- "Checks, captures, threats": look at every check and capture for both sides first. This is how coaches such as IM John Bartholomew (Chess Fundamentals video series) and GM Daniel Naroditsky describe calculation for club players.

**Rules that decide real games (FIDE Laws of Chess)**

- Three ways out of check; double check needs a king move.
- Draws: stalemate; agreement; threefold repetition (on claim); 50-move rule (on claim); automatic draw at fivefold repetition or 75 moves; dead positions (K v K, K+B v K, K+N v K, K+B v K+B with same-colour bishops).
- K+N+N v K cannot be forced to mate but is not a dead position (mate is possible if the defender blunders).
- Touch-move and "I adjust": FIDE Article 4. An illegal move in standard play gives the opponent two extra minutes the first time; a second illegal move loses the game (Article 7.5).
- Flag fall: you lose on time unless the opponent has no way to mate by any series of legal moves, in which case it is a draw (Article 6.9).

**Typical beginner mistakes**

- Moving a piece to a square where a pawn can take it.
- Capturing with the queen when a pawn could capture.
- Forgetting that the king can capture an undefended checking piece.
- Taking material while ignoring a check or mate threat (Legall, Canal games).
- Counting attackers but not the value of the pieces involved.

### 4. Practice

**WC-P1 (easy): Black threatens your knight. Win material.**

- Board: `6k1/5ppp/4p3/3n4/b7/2N5/5PPP/4R1K1 w - - 0 1` (White to move)
- Solution: 1.Nxa4
- Hint: One black piece is defended, one is not.
- Explanation: The bishop on a4 is undefended, so 1.Nxa4 wins it and moves the knight out of attack. 1.Nxd5 exd5 is only an equal trade, and 1.Rxe6?? fxe6 throws away the rook.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**WC-P2 (easy): Two pieces can capture the knight. Choose the right one.**

- Board: `6k1/5ppp/8/4p3/3n4/2P5/5PPP/3Q2K1 w - - 0 1` (White to move)
- Solution: 1.cxd4 exd4
- Hint: Capture with the cheapest piece when the target is defended.
- Explanation: 1.cxd4 exd4 trades a pawn (1) for a knight (3). 1.Qxd4?? exd4 trades the queen (9) for a knight.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**WC-P3 (easy): Check! Find the best way out.**

- Board: `6k1/6pp/8/8/8/8/5qPP/3R2K1 w - - 0 1` (White to move)
- Solution: 1.Kxf2
- Hint: The king can capture too.
- Explanation: The queen on f2 is undefended, so the king simply takes it. Beginners often run with the king (1.Kh1) and lose the chance.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**WC-P4 (easy): Win the biggest piece you can.**

- Board: `r5k1/5ppp/3p4/4p3/2N5/6P1/5PBP/6K1 w - - 0 1` (White to move)
- Solution: 1.Bxa8
- Hint: Look along the longest diagonal on the board.
- Explanation: The bishop on g2 sees all the way down the h1-a8 diagonal to the undefended rook. 1.Nxd6 also wins a pawn, but the rook is worth five.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**WC-P5 (medium): Capture the pawn in the right order.**

- Board: `6k1/5ppp/2n5/4p3/8/5N2/5PPP/4R1K1 w - - 0 1` (White to move)
- Solution: 1.Nxe5 Nxe5 2.Rxe5
- Hint: Two attackers, one defender. Which attacker goes first?
- Explanation: Cheapest attacker first: 1.Nxe5 Nxe5 2.Rxe5 wins a pawn. 1.Rxe5? Nxe5 2.Nxe5 gives a rook for a knight and a pawn.
- Verification: Engine-checked (depth 4): best move. Also nearly as good: Rc1.

**WC-P6 (medium): Your queen is attacked. Find the best answer.**

- Board: `6k1/1b3pp1/7p/7b/4n3/8/4QPPP/3R2K1 w - - 0 1` (White to move)
- Solution: 1.Qxh5
- Hint: One of the two black pieces in front of your queen has a hidden defender.
- Explanation: The bishop on h5 attacks your queen and is undefended, so 1.Qxh5 wins it. 1.Qxe4?? looks the same but the bishop on b7 guards e4 from far away along the long diagonal: 1...Bxe4 wins your queen. (1.Rd8+ Kh7 2.Qxh5 comes to the same thing.)
- Verification: Engine-checked (depth 3): best move. Also nearly as good: Rd8+.

**WC-P7 (medium): Check! Three ways out are possible. Pick the best.**

- Board: `6k1/5ppp/8/8/1Q6/2B4P/5PP1/4r1K1 w - - 0 1` (White to move)
- Solution: 1.Bxe1
- Hint: Run, block, or capture?
- Explanation: 1.Kh2 is legal but leaves the rook alive; 1.Qf1 blocks but 1...Rxf1+ wins the queen. 1.Bxe1 captures the checking rook for free.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**WC-P8 (hard): Black to move. White's rook has just checked on e8. Find the only move, and see what it does.**

- Board: `4R1k1/3n1ppp/2b5/8/8/8/4QPPP/6K1 b - - 0 1` (Black to move)
- Solution: 1...Nf8
- Hint: The bishop cannot take on e8 yet. Why not?
- Explanation: The bishop on c6 cannot capture because its own knight on d7 is in the way, and the king has no square. 1...Nf8 blocks the check and, by leaving d7, opens the bishop's line to e8: now the rook is attacked by the bishop and White must retreat it or give it up for the knight.
- Verification: Engine-checked: the only legal move.

**WC-P9 (hard): The black knight on e4 looks safe. Win it.**

- Board: `3r2k1/5ppp/8/8/4n3/2N5/5PPP/4R1K1 w - - 0 1` (White to move)
- Solution: 1.Nxe4
- Hint: Count attackers and defenders of e4.
- Explanation: e4 is attacked by the knight and by the rook behind it on the e-file, and is not defended at all. 1.Nxe4 wins a knight (1.Rxe4 also wins it, but then the rook is placed less safely in the middle of the board). Notice the rook on e1 supports the knight even though they are not next to each other.
- Verification: Engine-checked (depth 3): best move. Also nearly as good: Rxe4.

**WC-P10 (hard): White has five possible captures. Only one wins material. Find it.**

- Board: `4qrk1/4bppp/5n2/3N2B1/8/2n5/5PPP/3R2K1 w - - 0 1` (White to move)
- Solution: 1.Nxc3
- Hint: For every capture, ask: is the piece I take defended, and by what?
- Explanation: Bxf6, Nxf6+, Nxe7+ and Bxe7 are only trades. Only the knight on c3 is undefended, and it was attacking your knight and rook. 1.Nxc3 wins a piece. Listing every capture for both sides is the habit coaches call "checks, captures, threats".
- Verification: Engine-checked (depth 3): the only move that wins clearly.

### 5. Checkpoint (test)

Pass mark suggestion: 80 percent.

**Q1 (concept).** A knight stands on e4. What is the smallest number of moves it needs to reach e5, the square directly in front of it?

- A) 1
- B) 2
- C) 3
- D) 4
- Correct: C
- Why: Three, for example e4-d6-f7-e5. A knight always changes colour, so it needs an odd number of moves to reach a square of the other colour, and one move is impossible. Strong players use this to see that a knight right next to a pawn often cannot stop it.

**Q2 (concept).** White's bishop starts on c1. Which square can it never reach in the whole game?

- A) h6
- B) a3
- C) e4
- D) d2
- Correct: C
- Why: c1 is a dark square; h6, a3 and d2 are dark, e4 is light. A bishop never changes colour.

**Q3 (concept).** Black's pawn on d5 is attacked by White's knight (c3) and bishop (b3). It is defended by Black's pawn (e6) and knight (f6). If White starts 1.Nxd5 and every capture is made, how does White come out?

- A) White wins a pawn
- B) Equal material
- C) White loses 2 points
- D) White loses 4 points
- Correct: D
- Why: 1.Nxd5 exd5 2.Bxd5 Nxd5: White takes two pawns (2) and gives knight and bishop (6). Equal numbers of attackers and defenders, but White's attackers are worth more.

**Q4 (concept).** Your king is in double check. Which answer is legal?

- A) Block one of the checks
- B) Capture one of the checking pieces with a pawn
- C) Move the king (or capture a checker with the king, if that square is safe)
- D) Any move that blocks the stronger piece
- Correct: C
- Why: One move can only deal with one checking line, so blocking or capturing with another piece leaves the other check. Only the king itself can escape both.

**Q5 (concept).** You are checked by a knight. Which way out is impossible?

- A) Moving the king
- B) Capturing the knight
- C) Blocking the check
- D) Capturing the knight with the king
- Correct: C
- Why: A knight jumps, so there is no line to block. The same is true of a pawn check, because the pawn is right next to the king.

**Q6 (concept).** Which ending is a draw because neither side can ever checkmate?

- A) King and rook against king
- B) King and knight against king
- C) King and queen against king
- D) King and pawn against king
- Correct: B
- Why: A single knight (or single bishop) cannot mate a lone king. King and rook or king and queen always win; king and pawn often wins if the pawn can promote.

**Q7 (concept).** The same position appears for the third time, with the same player to move. What happens under FIDE rules?

- A) The game ends at once
- B) The player whose turn it is may claim a draw
- C) Nothing until the 50-move rule
- D) The player who repeated loses
- Correct: B
- Why: Threefold repetition is a draw on correct claim (FIDE Laws, Article 9.2). Only fivefold repetition ends the game automatically.

**Q8 (concept).** You give up a rook and win a knight. What do players call this?

- A) Winning the exchange
- B) Losing the exchange
- C) An even trade
- D) A gambit
- Correct: B
- Why: "The exchange" is the difference between a rook (5) and a minor piece (3). Giving the rook for the minor piece is losing the exchange: about 2 points.

**Q9 (concept).** Why do coaches say "a knight on the rim is dim"?

- A) Knights cannot move from the edge
- B) A knight on the edge controls far fewer squares (2 to 4 instead of 8)
- C) Knights on the edge can be captured by pawns
- D) It is against the rules to keep a knight on the a-file
- Correct: B
- Why: A knight in the centre reaches 8 squares, on the edge 4, in the corner 2. Fewer squares means less influence and fewer tactics.

**Q10 (position).** White to move. Is 1.Nxd5 a good capture?

- Board: `6k1/5ppp/4pn2/3p4/8/1BN5/5PPP/6K1 w - - 0 1` (White to move)
- Answer: No. 1.Nxd5? exd5 2.Bxd5 Nxd5 and White has given two pieces for two pawns.
- Key line: 1.Nxd5 exd5 2.Bxd5 Nxd5
- Explanation: Two attackers against two defenders, and the attackers are worth more. The correct decision is to leave d5 alone (for example 1.Kf1, improving the king).
- Verification: Engine-checked (depth 3): Nxd5 is clearly worse than the best move (Kh1).

**Q11 (position).** Black to move. White has just given double check with the knight and the rook. Which king move is best?

- Board: `4k2r/ppp2ppp/3N4/8/8/8/PPP2PPP/4R1K1 b - - 0 1` (Black to move)
- Answer: 1...Kd7
- Key line: 1...Kd7
- Explanation: Only king moves are legal. 1...Kf8?? 2.Re8# (the knight guards e8). 1...Kd8? 2.Nxf7+ forks king and rook. 1...Kd7 2.Nxf7 Rf8 loses just a pawn.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**Q12 (position).** Black to move (Legall vs Saint Brie, Paris 1750). White has just played 5.Nxe5, leaving the queen on d1. Should Black take the queen?

- Source: Kermur de Legall vs Saint Brie, Paris (Cafe de la Regence) 1750
- Board: `rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5` (Black to move)
- Answer: No. 5...Bxd1?? 6.Bxf7+ Ke7 7.Nd5# is mate. Black must accept losing a pawn with 5...dxe5 6.Qxg4 or 5...Be6.
- Key line: 5...dxe5 6.Qxg4
- Explanation: Counting material is the last step, not the first: look at checks and captures for the opponent before grabbing the queen.
- Verification: Engine-checked (depth 3): Bxd1 is clearly worse than the best move (Be6).


## Topic: Special Moves  (Level 1 Beginner, site id l1m2)

Castling, en passant and promotion are the three moves that break the normal rules. Strong players know the exact conditions by heart, because a whole game can turn on whether castling is legal, whether an en passant capture exposes the king, or whether a new queen would give stalemate.

### 1. Lesson

**Part 1: Castling: the only move with two pieces**

- Board: `r3k2r/pppqbppp/2np1n2/4p3/4P3/2NP1N2/PPPQBPPP/R3K2R w KQkq - 0 1` (White to move)
- Moves to show: 1.O-O O-O-O

Castling moves the king two squares towards a rook, and that rook jumps to the square the king passed over. Kingside (O-O): king e1 to g1, rook h1 to f1. Queenside (O-O-O): king e1 to c1, rook a1 to d1. Black does the same on the 8th rank. Always touch the king first: if you touch the rook first, an arbiter may rule that you must make a rook move (FIDE Laws, Article 4.4).

Castling does two jobs in one move: it tucks the king behind a wall of pawns, and it brings a rook towards the centre where it can reach open files. That is why every opening book from Lasker's Manual to Seirawan's Play Winning Chess tells beginners to castle early, usually within the first 10 moves.

Remember:
- Touch the king first, move it two squares, then the rook jumps over.
- O-O is kingside, O-O-O is queenside.
- Castling = king safety + rook development in one move.

**Part 2: The five castling conditions (and the two that fool everyone)**

- Board: `1r2k3/8/8/8/2b5/8/8/R3K2R w KQ - 0 1` (White to move)
- Moves to show: 1.O-O-O

You may castle only if: (1) neither the king nor that rook has moved in the game, even if it moved back; (2) every square between king and rook is empty; (3) the king is not in check now; (4) the king does not pass over a square attacked by the opponent; (5) the king does not land on an attacked square (FIDE Laws, Article 3.8.2).

Two facts surprise most club players. First, the rook may be attacked, and may even pass over an attacked square: only the king's path matters. Second, in queenside castling the b1 (or b8) square must be empty, but it may be attacked, because the king never crosses it.

In the diagram the black bishop on c4 attacks f1, the square the white king must cross, so kingside castling is illegal. The black rook on b8 attacks b1, but that does not matter: O-O-O is legal.

Castling rights are lost for ever once the king moves, and lost on one side once that rook moves or is captured on its starting square. Being in check right now only stops castling for this move, not for the rest of the game.

Remember:
- King and rook never moved; squares between empty.
- Not out of check, not through check, not into check.
- An attacked rook, or an attacked b1/b8, does not stop castling.
- Once the king moves, castling is gone for good.

**Part 3: When to castle, and which side**

- Board: `r3k1nr/ppp2ppp/2nbbq2/3pp3/3PP3/2NBBQ2/PPP2PPP/R3K1NR w KQkq - 0 1` (White to move)
- Moves to show: none (static diagram)

Castle early when the centre may open; a king left on e1 or e8 is exposed to rooks and queens on the e-file. The examples in this topic (Fischer vs Fine, Reti vs Tartakower) show the price of a king stuck in the centre.

Kingside castling is quicker (two pieces to move out of the way instead of three) and puts the king on g1, further from the centre. Queenside castling takes one move more and leaves the a2 pawn unprotected, so the king often needs Kb1 later, but the rook lands on d1 at once, already on a central file. Strong players often castle queenside to attack: Morphy's 12.O-O-O in the Opera Game brought the rook straight to the d-file.

When the players castle on opposite sides, both usually push the pawns in front of the enemy king ("pawn storm"). When they castle on the same side, pushing those pawns weakens your own king.

After castling, do not push the pawns in front of your king without a reason: each pawn move creates squares the enemy can use. One exception that coaches teach is h3 (or ...h6) to make an escape square ("luft") against back-rank mates.

Remember:
- Castle early if the centre can open.
- O-O is faster; O-O-O puts a rook on d1 at once.
- Opposite-side castling means a pawn race against the kings.
- Leave the pawns in front of your castled king alone unless you need luft.

**Part 4: En passant: capturing "in passing"**

- Board: `rnbqkbnr/1ppppppp/p7/4P3/8/8/PPPP1PPP/RNBQKBNR b KQkq - 0 2` (Black to move)
- Moves to show: 2...d5 3.exd6

When a pawn makes its two-square first move and lands right beside an enemy pawn, the enemy pawn may capture it as if it had moved only one square. Here Black plays 2...d5, the pawn passes d6, and White captures 3.exd6, landing on d6 and removing the pawn from d5.

Strict conditions: only a pawn can capture en passant; the capturing pawn must be on its 5th rank (a white pawn on rank 5, a black pawn on rank 4); the enemy pawn must have just moved two squares, on the move immediately before; and the right disappears if you do not use it at once. In notation it is written exd6, often followed by "e.p."

Why the rule exists: the two-square first move was added to speed up the game in the late Middle Ages, and en passant was added so that a pawn could not use it to slip past an enemy pawn without risk.

Two tricks: en passant can open a line for a piece behind the capturing pawn (a discovered check, as in Gundersen vs Faul below), and it is illegal if it exposes your own king, because two pawns leave the same rank at once.

Remember:
- Only pawn takes pawn, and only straight after the two-square move.
- Your pawn must be on your 5th rank.
- You land on the square the enemy pawn passed over.
- It is optional, unless it is your only legal move.

**Part 5: Promotion: a pawn becomes any piece**

- Board: `8/8/1KP5/3r4/8/8/8/k7 w - - 0 1` (White to move)
- Moves to show: 1.c7 Rd6+ 2.Kb5 Rd5+ 3.Kb4 Rd4+ 4.Kb3 Rd3+ 5.Kc2 Rd4 6.c8=R Ra4 7.Kb3

A pawn that reaches the last rank must be replaced, as part of the same move, by a queen, rook, bishop or knight of its own colour, whatever pieces are still on the board (you can have two or more queens). Written c8=Q. Promoting by capturing is allowed too: bxa8=Q.

A queen is right more than 95 percent of the time. The rare exceptions are what masters look for: a knight when the knight's check or fork wins and a queen would not; a rook or bishop when a new queen would stalemate the opponent.

The diagram is the Saavedra position (from the game Fenton vs Potter, 1875, completed as a study by Barbier and Saavedra in 1895). After 6...Rd4, 7.c8=Q? Rc4+! 8.Qxc4 is stalemate. 6.c8=R! keeps the win: Black has no stalemate trick, the rook must run (6...Ra4), and 7.Kb3 attacks the rook and threatens Rc1 mate.

Remember:
- Promote to queen, rook, bishop or knight, never king, never stay a pawn.
- Before promoting to a queen, check for stalemate.
- A knight promotion can give check or fork when a queen cannot.

**Part 6: Passed pawns and the rule of the square**

- Board: `8/8/8/1P3k2/8/8/8/7K b - - 0 1` (Black to move)
- Moves to show: 1...Ke6 2.b6 Kd7 3.b7 Kc7

A passed pawn has no enemy pawn in front of it or on the files next to it, so only pieces can stop it. Nimzowitsch's advice in My System: "the passed pawn is a criminal, which should be kept under lock and key", and for the owner: passed pawns must be pushed.

Rule of the square (Capablanca, Chess Fundamentals): draw a square from the pawn to its promotion rank (b5 to b8 is 3 squares, so the square is b5-e5-e8-b8). If the defending king is inside the square, or can step into it on its move, it catches the pawn. Here Black is to move: 1...Ke6 steps in and catches the pawn. If it were White to move, 1.b6 would shrink the square and the pawn would queen.

Remember:
- A passed pawn has no enemy pawns in front or beside it.
- Draw the square from the pawn to the last rank.
- King inside the square (after its move) catches the pawn.
- Who is to move decides the race.

### 2. Examples

**Example 1: Checkmate by en passant: Gundersen vs Faul**

- Source: Gunnar Gundersen vs A. H. Faul, Melbourne (Pietzcker Christmas tournament), 25 December 1928. Game score as published in the Australasian (Melbourne), 16 February 1929; see Edward Winter, Chess Notes, "En passant".
- Board: `r1bq1rk1/pp2nppp/2n1p3/3pP3/1b1P4/2NB1N2/PP3PPP/R1BQK2R w KQ - 7 9` (White to move)
- Solution / moves to show: 9.Bxh7+ Kxh7 10.Ng5+ Kg6 11.h4 Nxd4 12.Qg4 f5 13.h5+ Kh6 14.Nxe6+ g5 15.hxg6#
- Why it illustrates the idea: After the classic bishop sacrifice 9.Bxh7+ the black king is driven to h6. When Black blocks with 14...g5 (a two-square pawn move), White captures 15.hxg6# en passant: the h-pawn disappears from the h-file, the rook on h1 gives check down the open file, the new pawn on g6 covers h7 and f7, and the queen and knight cover the rest. En passant is not just a curiosity: it opens lines.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 2: Underpromotion to a knight: the Lasker Trap**

- Source: Lasker Trap, Albin Counter-Gambit (1.d4 d5 2.c4 e5). Named after Emanuel Lasker; given in Fine, The Ideas Behind the Chess Openings, and in most opening-trap collections.
- Board: `rnbqkbnr/ppp2ppp/8/4P3/2Pp4/4P3/PP3PPP/RNBQKBNR b KQkq - 0 4` (Black to move)
- Solution / moves to show: 4...Bb4+ 5.Bd2 dxe3 6.Bxb4 exf2+ 7.Ke2 fxg1=N+ 8.Ke1 Qh4+ 9.Kd2 Nc6
- Why it illustrates the idea: After 6.Bxb4? exf2+ 7.Ke2 Black promotes with 7...fxg1=N+!. A queen would be captured at once by the rook on h1. The knight comes with check, so White has no time to take it, and after 8.Ke1 Qh4+ Black wins back the bishop on b4 and stays a piece up. Ask before every promotion: which piece works best on that square?
- Verification: Game score replayed move by move from the start position and checked legal.

**Example 3: Underpromotion to a rook: the Saavedra position**

- Source: Based on Fenton vs Potter, London 1875; study by G. E. Barbier and Fernando Saavedra, Glasgow Weekly Citizen, 1895. The most famous study in chess (see Wikipedia, "Saavedra position").
- Board: `8/8/1KP5/3r4/8/8/8/k7 w - - 0 1` (White to move)
- Solution / moves to show: 1.c7 Rd6+ 2.Kb5 Rd5+ 3.Kb4 Rd4+ 4.Kb3 Rd3+ 5.Kc2 Rd4 6.c8=R Ra4 7.Kb3
- Why it illustrates the idea: The black rook checks the white king up the board, then sets a trap: 5...Rd4!, and if 6.c8=Q? Rc4+ 7.Qxc4 is stalemate. 6.c8=R! wins: Black has no stalemate, 6...Ra4 (to stop Rc1 mate) 7.Kb3 attacks the rook and renews the mate threat on c1, winning the rook or mating.
- Verification: Line checked legal move by move.

**Example 4: Castling as development: the Opera Game**

- Source: Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris 1858.
- Board: `r3kb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/R3K2R w KQkq - 1 12` (White to move)
- Solution / moves to show: 12.O-O-O Rd8 13.Rxd7 Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8#
- Why it illustrates the idea: 12.O-O-O! puts the king on c1 and the rook on d1 in one move, already pinning the d7 knight against the rook on d8. Every remaining move of the game uses that rook: 13.Rxd7, 14.Rd1, 17.Rd8#. Black never castled and the h8 rook never played.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 5: The king left in the centre: Fischer vs Fine**

- Source: Robert J. Fischer vs Reuben Fine, New York 1963 (offhand game), annotated by Fischer in My 60 Memorable Games (game 45).
- Board: `r1bqk1nr/pppp1ppp/2n5/b7/2BpP3/2P2N2/P4PPP/RNBQK2R w KQkq - 0 7` (White to move)
- Solution / moves to show: 7.O-O dxc3 8.Qb3 Qe7 9.Nxc3 Nf6 10.Nd5 Nxd5 11.exd5 Ne5 12.Nxe5 Qxe5 13.Bb2 Qg5 14.h4 Qxh4 15.Bxg7 Rg8 16.Rfe1+ Kd8 17.Qg3
- Why it illustrates the idea: White gives pawns in the Evans Gambit to castle quickly (7.O-O) and open lines. Black wins material but never castles. After 15.Bxg7 Rg8 16.Rfe1+ the rook that castling brought into play checks down the e-file, the black king must go to d8, and 17.Qg3! (threatening Qc7 mate, among others) ends the game.
- Verification: Game score replayed move by move from the start position and checked legal.

**Example 6: Castled rook delivers mate: Reti vs Tartakower**

- Source: Richard Reti vs Savielly Tartakower, Vienna 1910 (offhand game).
- Board: `rnb1kb1r/pp3ppp/2p2n2/4q3/4N3/3Q4/PPPB1PPP/R3KBNR w KQkq - 0 8` (White to move)
- Solution / moves to show: 8.O-O-O Nxe4 9.Qd8+ Kxd8 10.Bg5+ Kc7 11.Bd8#
- Why it illustrates the idea: 8.O-O-O!? lands the rook on the d-file opposite the black queen-side. After 8...Nxe4? 9.Qd8+!! Kxd8 10.Bg5+ (double check from the bishop and the castled rook) Kc7 11.Bd8#. Black's king never had time to castle.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

### 3. Notes

**Castling rules in full (FIDE Laws, Article 3.8.2)**

- Not allowed if the king has moved, or the castling rook has moved, at any time in the game.
- Temporarily not allowed if the king is in check, if the king would cross or land on an attacked square, or if any square between king and rook is occupied.
- Allowed when the rook is attacked, or when the rook crosses an attacked square (b1/b8 in queenside castling).
- In a FEN the castling field (KQkq) records the rights; it does not say whether castling is legal right now.
- Touch-move: touch the king first. Touching the rook first may oblige you to move only the rook.

**Coaching tips on castling**

- Castle before the centre opens, usually by move 10 (Seirawan, Play Winning Chess; Pandolfini, Chess Openings: Traps and Zaps).
- Do not castle into an attack: if the enemy pieces already point at your kingside (bishop on d6 or c5, queen on h4), think twice.
- After O-O-O the king usually wants Kb1 to protect a2 and leave the c1 square.
- Opposite-side castling: attack with pawns. Same-side castling: attack with pieces, keep your own pawns at home.
- Make luft (h3 or ...h6) in time to avoid back-rank mates, but do not push g- and f-pawns without a reason.

**En passant: precise conditions**

- Capturing pawn on its own 5th rank (White on rank 5, Black on rank 4).
- Enemy pawn has just moved two squares and stands right next to it.
- Must be done on the very next move; afterwards the right is gone.
- It is illegal if it would leave your own king in check, for example when both pawns leave a rank that runs between your king and an enemy rook or queen.
- In a FEN the en passant field (for example d6) names the square passed over, so a program knows the capture is possible.

**Promotion: what masters check**

- Is the promotion square safe, or is it covered by an enemy piece? Support the pawn first (Capablanca: "a pawn on the 7th must be escorted").
- Does a queen stalemate the opponent? Then choose a rook (or bishop).
- Does a knight promotion give check or fork king and queen? Then choose a knight.
- Promotion with capture (bxa8=Q) and promotion with check are the most forcing moves on the board: always look at them first.
- Rule of the square (Capablanca, Chess Fundamentals) tells you at a glance whether a king catches a pawn; count again if the pawn is still on its starting square, because the first move can be two squares.

**Typical beginner mistakes**

- Thinking you cannot castle because the rook is attacked.
- Castling queenside and forgetting the a2 pawn and the open c-file.
- Missing an en passant capture, or trying it a move too late.
- Promoting to a queen automatically and stalemating a lost opponent.
- Letting the opponent promote with check while you still need a tempo.

### 4. Practice

**SM-P1 (easy): You want to castle. Which way is legal?**

- Board: `1r2k3/8/8/8/2b5/8/8/R3K2R w KQ - 0 1` (White to move)
- Solution: 1.O-O-O
- Hint: Look at every square the king crosses, not the rook.
- Explanation: The bishop on c4 attacks f1, so O-O would take the king through check. The rook on b8 attacks b1, but the king never crosses b1, so O-O-O is legal.
- Verification: Engine-checked: O-O-O legal; O-O illegal here.

**SM-P2 (easy): Black to move. Which castling is legal?**

- Board: `r3k2r/ppp2ppp/8/8/8/B7/PPP2PPP/4K2R b Kkq - 0 1` (Black to move)
- Solution: 1...O-O-O
- Hint: Follow the long diagonal from a3.
- Explanation: The bishop on a3 attacks f8 along a3-f8, so 1...O-O is illegal. 1...O-O-O is fine.
- Verification: Engine-checked: O-O-O legal; O-O illegal here.

**SM-P3 (easy): Black has just played ...a7-a5. Stop the passed pawn and win.**

- Board: `7k/8/8/pP6/8/8/8/7K w - a6 0 1` (White to move)
- Solution: 1.bxa6 Kg7 2.a7
- Hint: There is a capture here that only exists for one move.
- Explanation: 1.bxa6 en passant removes the black pawn and makes your own pawn unstoppable: the black king on h8 is far outside the square. Any other move lets the a-pawn run.
- Verification: Engine-checked (depth 4): best move. Also nearly as good: b6.

**SM-P4 (medium): Black has just played ...g7-g5. Mate in one.**

- Board: `r7/ppp5/1q5k/4Q1pP/8/3B4/PPP5/2K4R w - g6 0 1` (White to move)
- Solution: 1.hxg6#
- Hint: What happens to the h-file if your h-pawn captures?
- Explanation: 1.hxg6 en passant opens the h-file for the rook: discovered check. The pawn on g6 covers h7, the bishop guards g6, and the queen covers g5 and g7. Same idea as Gundersen vs Faul, 1928.
- Verification: Engine-checked: forced mate in 1; the first move is unique.

**SM-P5 (medium): Black threatens mate on g2. Promote and win.**

- Board: `8/pq1P1kpp/8/8/5n2/8/6PP/R6K w - - 0 1` (White to move)
- Solution: 1.d8=N+
- Hint: A new queen would not give check. Which piece would?
- Explanation: 1.d8=Q? allows 1...Qxg2#. 1.d8=N+! forks king and queen: after the king moves, 2.Nxb7 removes the queen and the mate threat.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**SM-P6 (medium): Your pawn can promote three ways. Choose the best.**

- Board: `r1q3k1/1P3ppp/8/8/8/8/5PPP/6K1 w - - 0 1` (White to move)
- Solution: 1.bxc8=Q+
- Hint: Promotion with capture: which capture is biggest?
- Explanation: 1.bxc8=Q+ captures the queen and promotes with check; after 1...Rxc8 White has won a queen for a pawn. 1.bxa8=Q only wins a rook (1...Qxa8), and 1.b8=Q is simply captured.
- Verification: Engine-checked (depth 3): best move. Also nearly as good: bxc8=R+.

**SM-P7 (hard): Mate in two. Promoting to a queen is a mistake.**

- Board: `8/k1P5/2K5/8/8/8/8/8 w - - 0 1` (White to move)
- Solution: 1.c8=R Ka6 2.Ra8#
- Hint: What would a new queen on c8 do to the black king's squares?
- Explanation: 1.c8=Q?? is stalemate: the black king on a7 has no move and is not in check. 1.c8=R! leaves a6 free, 1...Ka6 2.Ra8# is mate.
- Verification: Engine-checked: forced mate in 2; the first move is unique.

**SM-P8 (hard): Saavedra position, after 5...Rd4. Find the only winning move.**

- Board: `8/2P5/8/8/3r4/8/2K5/k7 w - - 0 1` (White to move)
- Solution: 1.c8=R Ra4 2.Kb3
- Hint: 6.c8=Q? Rc4+! What then?
- Explanation: 6.c8=Q? Rc4+ 7.Qxc4 is stalemate. 6.c8=R! threatens Ra8 mate; 6...Ra4 7.Kb3 attacks the rook and threatens Rc1 mate. Black loses the rook or is mated.
- Verification: Engine-checked (depth 6): the only move that wins clearly.

**SM-P9 (hard): Black to move. Catch the white pawn.**

- Board: `8/8/8/1P3k2/8/8/8/7K b - - 0 1` (Black to move)
- Solution: 1...Ke6 2.b6 Kd7 3.b7 Kc7
- Hint: Draw the square from b5 to b8.
- Explanation: The square is b5-e5-e8-b8. 1...Ke6 steps into it and the king reaches the pawn in time. 1...Ke5? or 1...Kf6? stay outside the shrinking square: 2.b6 and the pawn queens.
- Verification: Engine-checked (depth 6): best move. Also nearly as good: Ke5.

**SM-P10 (hard): Black to move. White has just played e2-e4. Win material.**

- Board: `3r2k1/5ppp/8/8/3pP3/8/3N1RPP/6K1 b - e3 0 1` (Black to move)
- Solution: 1...dxe3
- Hint: Your d-pawn can capture something that is no longer there.
- Explanation: 1...dxe3 en passant lands the pawn on e3, where it forks the knight on d2 and the rook on f2. White saves the rook and Black wins the knight (or the rook). En passant is a capture like any other: always ask what the new pawn attacks.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

### 5. Checkpoint (test)

Pass mark suggestion: 80 percent.

**Q1 (concept).** White's rook on h1 is attacked by a black bishop. The king has never moved, f1 and g1 are empty and not attacked. May White castle kingside?

- A) No, the rook is attacked
- B) Yes, only the king's path matters
- C) Only if the rook is defended
- D) Only after moving the rook first
- Correct: B
- Why: The rook may be attacked. The rules only forbid the king being in check, crossing an attacked square, or landing on one.

**Q2 (concept).** White wants to castle queenside. A black rook attacks b1. c1 and d1 are empty and not attacked. Is O-O-O legal?

- A) Yes
- B) No, b1 is attacked
- C) No, the rook would pass through check
- D) Only if Black's rook is pinned
- Correct: A
- Why: b1 must be empty but may be attacked: the king never crosses it.

**Q3 (concept).** Early in the game White played Ke1-f1 and later Kf1-e1. Neither rook has moved. Can White still castle?

- A) Yes, the king is back on e1
- B) Yes, but only queenside
- C) No, never again in this game
- D) Only after 50 moves
- Correct: C
- Why: Any king move ends both castling rights for the rest of the game.

**Q4 (concept).** Black plays ...d7-d5 next to your pawn on e5. You play a different move, and next turn want to play exd6. Is it legal?

- A) Yes, as long as the black pawn is still on d5
- B) No, en passant must be played immediately
- C) Yes, if you are not in check
- D) Only if the d5 pawn is undefended
- Correct: B
- Why: The right to capture en passant exists only on the move right after the two-square advance.

**Q5 (concept).** Which piece can capture a pawn en passant?

- A) Any piece that attacks the square passed over
- B) Only a knight or a pawn
- C) Only a pawn standing beside it on its 5th rank
- D) Only the king
- Correct: C
- Why: En passant is a pawn-takes-pawn rule only.

**Q6 (concept).** When would a strong player promote to a rook instead of a queen?

- A) When the queen is already on the board
- B) When a queen would stalemate the opponent
- C) When a rook gives check
- D) Never: a queen is always at least as good
- Correct: B
- Why: The queen does everything a rook does plus the diagonals; the only reason to choose a rook is that the extra diagonal power would take away the opponent's last legal move and give stalemate (Saavedra position).

**Q7 (concept).** A white pawn on b5, black king on f5, no other pieces except the white king on h1. White to move. What happens?

- A) Black catches the pawn
- B) The pawn queens
- C) It is a draw by insufficient material
- D) It depends on the white king
- Correct: B
- Why: 1.b6 shrinks the square to b6-d6-d8-b8 and the king on f5 cannot enter it. With Black to move, 1...Ke6 would catch it. The side to move decides.

**Q8 (concept).** You are in check. Your king has not moved and the squares to your rook are empty and safe. Can you castle to escape the check?

- A) Yes, castling is a king move
- B) No, you cannot castle out of check
- C) Only kingside
- D) Only if the checking piece is a knight
- Correct: B
- Why: Castling is not allowed while in check (but the right comes back once the check is over, as long as the king has not moved).

**Q9 (position).** Black to move. White has just played d2-d4. Can Black capture en passant with ...cxd3?

- Board: `8/8/8/8/k1pP3R/8/8/6K1 b - d3 0 1` (Black to move)
- Answer: No. 1...cxd3 is illegal: both pawns would leave the 4th rank and the rook on h4 would check the king on a4.
- Key line: 1...Kb3
- Explanation: A move that leaves your own king in check is never legal, even en passant. This exact trick appears in endgame studies and has decided real games.
- Verification: Engine-checked: Kb3 legal; cxd3 illegal here.

**Q10 (position).** White to move. You want to promote. What happens after 1.f8=Q, and what should White play?

- Board: `8/5P1k/5K2/8/8/8/8/8 w - - 0 1` (White to move)
- Answer: 1.f8=Q?? is stalemate. 1.f8=R! Kh6 2.Rh8# mates.
- Key line: 1.f8=Q
- Explanation: The new queen covers g8, h8 and h6, the king covers g6 and g7: Black has no legal move and is not in check. The rook leaves h6 free, and that is exactly what lets White mate.
- Verification: Engine-checked: the line ends in stalemate.

**Q11 (position).** White to move. Find the move that wins, not the move that stalemates.

- Board: `8/2P5/8/8/3r4/8/2K5/k7 w - - 0 1` (White to move)
- Answer: 1.c8=R! (1.c8=Q? Rc4+ 2.Qxc4 stalemate).
- Key line: 1.c8=Q Rc4+ 2.Qxc4
- Explanation: The Saavedra idea: the rook promotion threatens Ra8 mate and leaves Black without stalemate tricks.
- Verification: Engine-checked: the line ends in stalemate.

**Q12 (position).** White to move. Which castling is legal here, and which is best?

- Board: `r3k2r/8/8/8/8/6b1/8/R3K2R w KQkq - 0 1` (White to move)
- Answer: Neither. The bishop on g3 is giving check along g3-f2-e1, and you can never castle out of check. White has to move the king (Kd1, Kd2, Ke2 or Kf1), which also ends both castling rights.
- Key line: 1.Kf1
- Explanation: Read the position before reading the castling rights: KQ in the FEN only says the rights still exist, not that castling is legal this move.
- Verification: Engine-checked: Kf1 legal; O-O, O-O-O illegal here.


## Topic: The Art of Checkmate  (Level 1 Beginner, site id l1m3)

Checkmate is the whole point of the game. Coaches teach it in two layers: the basic mates every player must be able to do blindfold (queen, two rooks, one rook), and the named mating patterns that appear again and again in real games. Recognising a pattern is what lets a strong player "see" a mate several moves before it happens. The topic ends with stalemate, the trap that turns wins into draws.

### 1. Lesson

**Part 1: What checkmate needs**

- Board: `6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1` (White to move)
- Moves to show: 1.Re8#

Checkmate is check from which there is no escape. Use the three questions from The World of Chess in reverse: (1) can the king move to a safe square? (2) can the checking piece be captured? (3) can the check be blocked? If all three answers are no, it is mate.

Every mate is built the same way: one piece gives check, and the other squares around the king are taken away either by your pieces ("controlled") or by the defender's own pieces ("occupied"). The diagram shows the back-rank mate: the rook checks along the 8th rank and the black king is boxed in by its own pawns on f7, g7 and h7.

The mating piece does not need to be defended if the king cannot reach it, as here. When the checking piece stands right next to the king it must be protected, otherwise the king just takes it.

Remember:
- Mate = check + no safe square + no capture + no block.
- Squares can be taken away by your pieces or blocked by the defender's own pieces.
- A checking piece next to the king must be protected.

**Part 2: Back-rank mate and how to avoid it**

- Board: `6k1/5pp1/7p/8/8/8/5PPP/4R1K1 w - - 0 1` (White to move)
- Moves to show: 1.Re8+ Kh7

The back-rank mate is the most common mate in club games. It happens after castling, when the pawns in front of the king have not moved and no rook or queen guards the back rank.

Two defences: make "luft" (air) with h3 or ...h6 so the king has a square, or keep a rook or queen guarding the back rank. In the diagram ...h6 has been played, so 1.Re8+ is only a check: 1...Kh7.

Attackers look for the "overloaded" back-rank defender: if one black rook guards the back rank and also has another job, a sacrifice can drag it away (see Checkpoint position 2). Bobby Fischer Teaches Chess (1966) drills this one pattern for dozens of pages, which tells you how often it decides games.

Remember:
- Unmoved pawns in front of a castled king = back-rank danger.
- Luft (h3 / ...h6) at a quiet moment is cheap insurance.
- Count back-rank defenders and attackers like any exchange.

**Part 3: King and queen against king**

- Board: `8/8/8/8/1Q6/2K5/k7/8 b - - 0 1` (Black to move)
- Moves to show: 1...Ka1 2.Qb2#

Method taught by Capablanca (Chess Fundamentals) and the Steps Method: use the queen to cut the king into a smaller and smaller box, then walk your own king up to support the mate. A strong habit: put the queen a knight's move away from the enemy king. It takes away a whole block of squares without giving check, so the king keeps being pushed back.

Once the king is on the edge, stop the queen and bring your king. The final mate is either the queen right next to the enemy king, protected by your king ("kiss of death"), or the queen checking along the edge while your king guards the squares in front.

In the diagram Black's king has only a1 left; after 1...Ka1 2.Qb2# the queen is next to the king and protected by the white king. A good player mates with king and queen in under 10 moves from any position; practise until you can do it without thinking.

Remember:
- Queen a knight's move from the king shrinks the box safely.
- King on the edge? Bring your own king.
- Mate with the queen next to the king, protected by your king.
- Every time the king has one square left, check for stalemate.

**Part 4: Two rooks: the ladder mate**

- Board: `8/8/8/4k3/8/8/8/RR5K w - - 0 1` (White to move)
- Moves to show: 1.Ra4 Kd5 2.Rb5+ Kc6 3.Rh5 Kd6 4.Ra6+ Kd7 5.Rh7+ Kd8 6.Ra8#

Two rooks (or queen and rook) mate without help from the king. One rook cuts off a rank, the other gives check on the next rank, and they take turns, climbing like a ladder ("lawnmower mate") until the king is on the edge.

When the enemy king comes close enough to attack a rook, move that rook to the far end of the same rank (move 3: Rh5). It still cuts the rank but cannot be taken.

Remember:
- One rook cuts off, the other checks, then they swap jobs.
- If the king attacks a rook, slide it to the other side of the board.
- No need for your king.

**Part 5: King and rook against king**

- Board: `4k3/8/4K3/8/8/8/8/R7 w - - 0 1` (White to move)
- Moves to show: 1.Ra8#

With only one rook your king must help. The method from Capablanca's Chess Fundamentals and Yusupov's Build Up Your Chess 1: use the rook to make a box around the enemy king, make the box smaller whenever you safely can, and bring your king up so that the two kings face each other ("opposition").

The final mate comes when the kings stand face to face with one square between them, as in the diagram: the rook checks along the edge and the white king covers the three squares in front. If the enemy king steps sideways instead of into opposition, make a waiting move with the rook along its file, and the king has to come back into opposition.

Keep the rook far from the enemy king so it cannot be attacked, and never leave it where the king can take it.

Remember:
- Box the king with the rook, shrink the box.
- Bring your king; mate when the kings face each other.
- Use a waiting rook move to force the opposition.
- Rook far away, never next to the enemy king unless protected.

**Part 6: Named mating patterns**

- Board: `4r2k/pp4pp/8/q3N3/2Q5/8/PPP2PPP/6K1 w - - 0 1` (White to move)
- Moves to show: 1.Nf7+ Kg8 2.Nh6+ Kh8 3.Qg8+ Rxg8 4.Nf7#

Masters remember mates as pictures, the way we remember faces. The classic collection is Renaud and Kahn's The Art of the Checkmate (1953); every modern course (Steps Method, Chessable "Checkmate Patterns Manual", chess.com lessons) teaches the same core set.

Back-rank mate; "kiss of death" (queen next to the king, protected); smothered mate (a knight mates a king surrounded by its own pieces); Philidor's Legacy (the diagram: knight checks, double check, queen sacrifice on g8 so a rook must block the last square, then the knight mates); Anastasia's mate (knight on e7 plus rook or queen on the h-file); Arabian mate (rook on h7 protected by a knight on f6); Boden's mate (two bishops on criss-cross diagonals against a queenside-castled king); Legall's mate (minor pieces mate after a queen sacrifice); double-check mates (Reti vs Tartakower).

For each pattern learn three things: the final picture, the typical sacrifice that leads to it, and the defensive move that would have prevented it.

Remember:
- Learn the final picture of each pattern.
- Learn the sacrifice that forces it.
- Learn the defence that stops it.
- Smothered mate: knight + king boxed in by its own pieces.

**Part 7: Stalemate versus checkmate**

- Board: `k7/2K5/3Q4/8/8/8/8/8 w - - 0 1` (White to move)
- Moves to show: 1.Qb6

Stalemate is when the player to move is NOT in check but has no legal move. The game is a draw immediately, even if the other side has a queen more. In the diagram 1.Qb6?? takes away a7, b7 and b8 without giving check: stalemate. 1.Qb8#, with the queen protected by the king, would have won.

Every time the defending king is down to one or two squares, stop and ask: after my move, does my opponent have any legal move? Count king moves and every pawn and piece move.

For the defender stalemate is a lifeline. With a lost position and only a king (and blocked pawns) left, try to get into a corner and offer your last piece. The most famous example is Evans vs Reshevsky, US Championship 1963-64: Evans played 49.Qg8+! Kxg8 50.Rxg7+ and his rook kept checking, because taking it would stalemate White. Draw.

Remember:
- Stalemate = no legal move and not in check = draw.
- When the king has one square left, check for stalemate.
- Losing side: look for stalemate tricks with your last pieces.

### 2. Examples

**Example 1: Queen sacrifice into a supported back-rank mate**

- Source: Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris 1858.
- Board: `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 2 15` (White to move)
- Solution / moves to show: 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8#
- Why it illustrates the idea: 15.Bxd7+ Nxd7 16.Qb8+!! Nxb8 17.Rd8#. The queen sacrifice drags the last defender (the knight) away from d7, and the rook mates on the back rank, protected by the bishop on g5. Pattern: back-rank mate; technique: deflect the defender with a sacrifice.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 2: Boden's mate in its original game**

- Source: Schulder vs Samuel Boden, London 1853; the pattern is named after Boden (Renaud & Kahn, The Art of the Checkmate).
- Board: `2k1rb1r/ppp3pp/2n2q2/3p1b2/2B2P2/2P1BQ2/PP1N1P1P/2KR3R w - - 0 14` (White to move)
- Solution / moves to show: 14.Bxd5 Qxc3+ 15.bxc3 Ba3#
- Why it illustrates the idea: 14.Bxd5? walks into 14...Qxc3+! 15.bxc3 Ba3#. The bishop on f5 covers b1 and d3, the bishop on a3 gives check, and White's own pieces block the rest. Signature: two bishops on crossing diagonals in front of a queenside-castled king.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 3: A queen sacrifice that leaves the bishop to mate**

- Source: Johannes Zukertort vs Adolf Anderssen, Breslau 1865 (Wikipedia, "Boden's Mate", related examples).
- Board: `r3qb1r/pppbk1p1/2np2np/4p2Q/2BPP3/2P5/PP3PPP/RNB2RK1 w - - 4 11` (White to move)
- Solution / moves to show: 11.Qg5+ hxg5 12.Bxg5#
- Why it illustrates the idea: After 10.Qh5 Qe8 White plays 11.Qg5+!! hxg5 12.Bxg5#. The bishop on g5 checks and also covers f6 and d8; the bishop on c4 covers e6 and f7; Black's own bishop d7, queen e8, bishop f8 and pawn d6 block the rest. Lesson: the defender's own pieces can be the bars of the cage.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 4: King hunt: mate with a king move**

- Source: Edward Lasker vs George Alan Thomas, London 1912 (Wikipedia, "King hunt"; one of the most reprinted king hunts in chess books).
- Board: `rn3rk1/pbppq1pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R w KQ - 6 11` (White to move)
- Solution / moves to show: 11.Qxh7+ Kxh7 12.Nxf6+ Kh6 13.Neg4+ Kg5 14.h4+ Kf4 15.g3+ Kf3 16.Be2+ Kg2 17.Rh2+ Kg1 18.Kd2#
- Why it illustrates the idea: 11.Qxh7+!! Kxh7 12.Nxf6+ (double check) Kh6 13.Neg4+ Kg5 14.h4+ Kf4 15.g3+ Kf3 16.Be2+ Kg2 17.Rh2+ Kg1 18.Kd2#: the king move uncovers the rook on a1. Every white move is a check, so Black never gets time to defend. When the enemy king is pulled into the open, keep checking.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 5: Mate with a lone knight: Blackburne Shilling trap**

- Source: Blackburne Shilling Gambit (1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4), a trap named after J. H. Blackburne; in most opening-trap books (e.g. Pandolfini, Chess Openings: Traps and Zaps).
- Board: `r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4` (White to move)
- Solution / moves to show: 4.Nxe5 Qg5 5.Nxf7 Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3#
- Why it illustrates the idea: After 4.Nxe5? Qg5! 5.Nxf7? Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3#. The knight gives check and every other square is blocked by White's own pieces (e2 bishop, f1 rook, d1 queen, d2 and f2 pawns). A smothered-style mate in the opening.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 6: Mate with a bishop against a king boxed by its own pieces**

- Source: Bruce Pandolfini vs NN, 1970 (Wikipedia, "Boden's Mate", where it is given as a related example).
- Board: `r1bk3r/1pp2ppp/p7/8/B3p3/8/PPP2PPb/RNB4K w - - 0 14` (White to move)
- Solution / moves to show: 14.Kxh2 f5 15.Bg5#
- Why it illustrates the idea: After 14.Kxh2 Black played 14...f5?? and 15.Bg5# followed. The bishop on g5 checks along g5-d8 and covers e7; the bishop on a4 covers d7 and e8; Black's own bishop c8 and pawn c7 block the last squares. Before any move, check every check your opponent has next move.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 7: Philidor's Legacy**

- Source: Textbook pattern, first recorded by Lucena (c. 1497) and named after Philidor; Renaud & Kahn, The Art of the Checkmate, chapter on smothered mate.
- Board: `4r2k/pp4pp/8/q3N3/2Q5/8/PPP2PPP/6K1 w - - 0 1` (White to move)
- Solution / moves to show: 1.Nf7+ Kg8 2.Nh6+ Kh8 3.Qg8+ Rxg8 4.Nf7#
- Why it illustrates the idea: Knight check, then double check (knight plus queen on the a2-g8/c4-g8 diagonal) drives the king to the corner. The queen sacrifice 3.Qg8+ forces the rook to fill g8, and 4.Nf7# is a smothered mate. If at move 2 Black plays ...Kf8, then Qf7# (protected by the knight on h6).
- Verification: Engine-checked: Nf7+ forces mate in 4 against every defence.

**Example 8: The stalemate trap with king and queen**

- Source: Standard endgame warning, Capablanca, Chess Fundamentals (1921), and the Steps Method, Step 1.
- Board: `8/8/8/8/8/3Q4/2K5/k7 w - - 0 1` (White to move)
- Solution / moves to show: 1.Qb3
- Why it illustrates the idea: 1.Qb3?? takes away a2, b1 and b2 and gives no check: stalemate, draw. Correct is 1.Qa3# or 1.Qa6#: check along the a-file while the white king covers b1 and b2. When the enemy king is in the corner, give check or leave it a square.
- Verification: Engine-checked: the line ends in stalemate.

### 3. Notes

**How to look for mate (coach checklist)**

- Look at every check first, including "impossible" sacrifices. Most mating combinations start with a check (Opera Game, Lasker-Thomas, Philidor's Legacy).
- List the king's escape squares. Which ones are blocked by its own pieces? Which can your pieces cover?
- Ask which defender holds everything together (the knight on d7 in the Opera Game). Remove or deflect it.
- Double check is the most forcing move in chess: the king must move. Look for it whenever a piece stands in front of your rook, bishop or queen on a line towards the king.

**Basic mates: targets and benchmarks**

- K+Q v K: always possible; aim for under 10 moves. Watch stalemate when the king is in a corner.
- K+R v K: always possible; at most 16 moves from any position with correct play. Use the box and the opposition.
- K+2R v K, K+Q+R v K: ladder mate, no king needed.
- K+2B v K and K+B+N v K are possible but advanced; K+N+N v K cannot be forced.

**Pattern library (Renaud & Kahn; Steps Method)**

- Back-rank mate: rook or queen on the back rank, king blocked by its own pawns.
- Kiss of death: queen next to the king, protected (most often on g7/h7 or b7/a7).
- Smothered mate: knight mates a king boxed by its own pieces; Philidor's Legacy is the 4-move route to it.
- Anastasia's mate: knight on e7 (covering g6, g8), rook or queen mates on the h-file.
- Arabian mate: rook on h7 (or the 7th rank next to the king), protected by a knight on f6.
- Boden's mate: two bishops on crossing diagonals mate a king on c8/c1.
- Legall's mate: queen given up, minor pieces mate around f7/e7.
- Damiano's mate: queen mates on h7 supported by a pawn on g6.
- Epaulette mate: queen checks a king whose two side squares are blocked by its own rooks.

**Defensive habits**

- Make luft before the back rank becomes a problem.
- Keep a knight near your castled king (f6/f3): the "best defender" of the king, as coaches put it.
- Do not put pieces on squares that box in your own king (Pandolfini vs NN, Blackburne trap).
- When lost, look for stalemate: give away pieces with check, head for the corner.

**Stalemate facts**

- Stalemate is a draw (FIDE Laws, Article 5.2.1).
- It happens most often in K+Q v K and in K+P v K endings.
- Typical trap: queen a knight's move away from a cornered king without check (Qb6 v Ka8, Qb3 v Ka1).
- In K+P v K, the defending king in front of the pawn often draws because of stalemate on the last rank.

### 4. Practice

**CM-P1 (easy): Mate in one.**

- Board: `6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1` (White to move)
- Solution: 1.Rd8#
- Hint: The black king is boxed in by its own pawns.
- Explanation: Back-rank mate: the rook checks on the 8th rank and f7, g7, h7 are blocked.
- Verification: Engine-checked: forced mate in 1; the first move is unique.

**CM-P2 (easy): Mate in one.**

- Board: `r2q2k1/pp3p1p/5Qp1/8/8/8/1B3PPP/6K1 w - - 0 1` (White to move)
- Solution: 1.Qg7#
- Hint: A queen next to the king needs a bodyguard.
- Explanation: Kiss of death: the queen on g7 is protected by the bishop on b2 down the long diagonal, which opens as soon as the queen leaves f6. 1.Qh8# works too, for the same reason: the bishop protects h8 through g7.
- Verification: Engine-checked: forced mate in 1. Other first moves that also mate in 1 or fewer: Qh8#.

**CM-P3 (easy): Mate in one.**

- Board: `6rk/pp4pp/8/q5N1/8/8/PP3PPP/6K1 w - - 0 1` (White to move)
- Solution: 1.Nf7#
- Hint: The king's own pieces have left it no square.
- Explanation: Smothered mate: the knight checks, g8 is filled by the black rook and g7, h7 by black pawns. Nothing can take the knight.
- Verification: Engine-checked: forced mate in 1; the first move is unique.

**CM-P4 (easy): Mate in one.**

- Board: `2kr3r/p2n1ppp/2p1p3/8/5B2/8/PPP2PPP/4KB1R w - - 0 1` (White to move)
- Solution: 1.Ba6#
- Hint: Two bishops on crossing diagonals.
- Explanation: Boden's mate: the bishop on a6 checks through b7, the bishop on f4 covers c7 and b8, and Black's own rook and knight block d8 and d7.
- Verification: Engine-checked: forced mate in 1; the first move is unique.

**CM-P5 (easy): Mate in one.**

- Board: `5r2/pp2N1pk/8/4R3/8/8/PP3PPP/6K1 w - - 0 1` (White to move)
- Solution: 1.Rh5#
- Hint: The knight on e7 already covers g6 and g8.
- Explanation: Anastasia's mate: the rook checks down the h-file and the knight covers the two flight squares.
- Verification: Engine-checked: forced mate in 1; the first move is unique.

**CM-P6 (easy): Mate in one.**

- Board: `3r3k/pp2R3/5N2/8/8/8/PP3PPP/6K1 w - - 0 1` (White to move)
- Solution: 1.Rh7#
- Hint: Rook and knight work as a team in the corner.
- Explanation: Arabian mate: the rook on h7 is protected by the knight, which also covers g8; the rook covers g7.
- Verification: Engine-checked: forced mate in 1; the first move is unique.

**CM-P7 (medium): Mate in two with two rooks.**

- Board: `8/3k4/R7/8/8/8/8/6KR w - - 0 1` (White to move)
- Solution: 1.Rh7+ Kc8 2.Ra8#
- Hint: One rook already cuts off the 6th rank.
- Explanation: Ladder mate: 1.Rh7+ pushes the king to the 8th rank (the 6th is cut off), then 2.Ra8# whichever square it chose.
- Verification: Engine-checked: forced mate in 2; the first move is unique.

**CM-P8 (medium): Black has just taken your queen with 5...Bxd1. Mate in two.**

- Board: `rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6` (White to move)
- Position from: Kermur de Legall vs Saint Brie, Paris (Cafe de la Regence) 1750
- Solution: 6.Bxf7+ Ke7 7.Nd5#
- Hint: Start with a check on the weakest square near the king.
- Explanation: Legall's mate (Legall vs Saint Brie, Paris 1750): 6.Bxf7+ Ke7 7.Nd5#. The bishop and both knights cover every square.
- Verification: Engine-checked: forced mate in 2; the first move is unique.

**CM-P9 (medium): Mate in two. You will need to give up your queen.**

- Board: `4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16` (White to move)
- Position from: Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris (Italian Opera House) 1858
- Solution: 16.Qb8+ Nxb8 17.Rd8#
- Hint: Which black piece guards d8?
- Explanation: Opera Game, Morphy 1858: 16.Qb8+!! Nxb8 17.Rd8#. The knight was the only defender of the back rank.
- Verification: Engine-checked: forced mate in 2; the first move is unique.

**CM-P10 (medium): Black to move. Mate in two.**

- Board: `2k1rb1r/ppp3pp/2n2q2/3B1b2/5P2/2P1BQ2/PP1N1P1P/2KR3R b - - 0 14` (Black to move)
- Position from: Schulder vs Samuel Boden, London 1853
- Solution: 14...Qxc3+ 15.bxc3 Ba3#
- Hint: Your bishop on f5 already covers b1 and d3.
- Explanation: Schulder vs Boden, London 1853: 14...Qxc3+! 15.bxc3 Ba3#, the original Boden's mate.
- Verification: Engine-checked: forced mate in 2; the first move is unique.

**CM-P11 (medium): Black to move. Find the strongest move and the mate that follows if White blocks with the bishop.**

- Board: `r1b1kbnr/pppp1Npp/8/8/2BnP3/8/PPPP1PqP/RNBQKR2 b Qkq - 1 6` (Black to move)
- Position from: Blackburne Shilling Gambit trap
- Solution: 6...Qxe4+ 7.Be2 Nf3#
- Hint: Check first, then use the knight.
- Explanation: Blackburne Shilling trap: 6...Qxe4+! 7.Be2 Nf3#, a smothered-style mate: White's own pieces block every escape square. White's only other move, 7.Qe2, avoids mate but loses the queen, about a queen down overall.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**CM-P12 (hard): Mate in two with king and rook. A check is not the answer.**

- Board: `2k5/8/3K4/8/8/8/8/7R w - - 0 1` (White to move)
- Solution: 1.Rb1 Kd8 2.Rb8#
- Hint: Take away squares first; the king will walk into the opposition by itself.
- Explanation: 1.Rb1! cuts the king off from the b-file. The white king already covers c7, d7 and the rook covers b7, b8, so Black's only move is 1...Kd8, into opposition, and 2.Rb8# follows. A quiet rook move is the key idea of the rook mate.
- Verification: Engine-checked: forced mate in 2; the first move is unique.

**CM-P13 (hard): Mate in three.**

- Board: `rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9` (White to move)
- Position from: Richard Reti vs Savielly Tartakower, Vienna 1910 (offhand game)
- Solution: 9.Qd8+ Kxd8 10.Bg5+ Kc7 11.Bd8#
- Hint: The rook on d1 is waiting for the d-file to open.
- Explanation: Reti vs Tartakower, Vienna 1910: 9.Qd8+!! Kxd8 10.Bg5+ (double check) Kc7 11.Bd8#. If 10...Ke8 then 11.Rd8#.
- Verification: Engine-checked: Qd8+ forces mate in 3 against every defence.

**CM-P14 (hard): Mate in two. Your opponent has just grabbed both rooks.**

- Board: `2kr2nr/pp1n1ppp/2p1p3/8/1P1P1B2/2N2Q1P/1PPKBPP1/7q w - - 0 13` (White to move)
- Position from: Esteban Canal vs NN, simultaneous exhibition, Budapest 1934 ("Peruvian Immortal")
- Solution: 13.Qxc6+ bxc6 14.Ba6#
- Hint: Open the b7 square for a bishop.
- Explanation: Canal vs NN, Budapest 1934: 13.Qxc6+!! bxc6 14.Ba6#, Boden-style with bishops on a6 and f4.
- Verification: Engine-checked: forced mate in 2; the first move is unique.

### 5. Checkpoint (test)

Pass mark suggestion: 80 percent.

**Q1 (concept).** Which of these is NOT required for checkmate?

- A) The king is in check
- B) The king has no safe square
- C) The checking piece cannot be captured or blocked
- D) The checking piece is protected
- Correct: D
- Why: A back-rank mate by an unprotected rook far from the king is still mate. Protection is only needed when the king could capture the checking piece.

**Q2 (concept).** Black has only a king on h8 and a pawn on h7 blocked by a white pawn on h6. White's pieces cover g8 and g7 but give no check. Black to move. What is the result?

- A) White wins
- B) Stalemate, draw
- C) Black must pass
- D) Black loses on time
- Correct: B
- Why: No legal move (the king has no square and the pawn is blocked) and no check: stalemate.

**Q3 (concept).** In king and queen against king, why do coaches put the queen a knight's move away from the enemy king?

- A) It gives check
- B) It cuts off a block of squares without check, so the box keeps shrinking
- C) It protects the queen
- D) It forces stalemate
- Correct: B
- Why: The queen controls the squares around the king without checking it; the king is pushed back. The danger comes only when the king reaches the corner: then the same move can be stalemate.

**Q4 (concept).** In king and rook against king, the rook mates on the edge when...

- A) the rook is next to the king
- B) the two kings face each other with one square between them
- C) the enemy king is in a corner only
- D) the rook checks from the middle of the board
- Correct: B
- Why: In opposition your king covers the three squares in front of the enemy king, and the rook checks along the edge. (A corner mate is a special case of the same idea.)

**Q5 (concept).** In Philidor's Legacy, why does White sacrifice the queen on g8?

- A) To win the rook
- B) To force the rook to block g8, the king's last square, so the knight can smother it
- C) To give stalemate
- D) To trade queens
- Correct: B
- Why: After ...Rxg8 the king on h8 is surrounded by its own rook and pawns, and Nf7 is mate.

**Q6 (concept).** What is the best time to play h3 (luft) against back-rank mate?

- A) On move 1
- B) At a quiet moment, before the back rank comes under attack
- C) Only after the opponent threatens mate
- D) Never: it weakens the king
- Correct: B
- Why: Too early wastes a move; too late is too late. Coaches recommend it once the rooks are connected and the position is calm.

**Q7 (concept).** Why are double checks so often mate?

- A) Two pieces give check, so only a king move can answer; capture and block are impossible
- B) They are illegal to answer
- C) They always come from a queen
- D) They win the opponent's queen
- Correct: A
- Why: Remove two of the three defences and a king with few squares is often mated (Reti vs Tartakower, Lasker vs Thomas).

**Q8 (concept).** Which mate is usually given by a knight?

- A) Back-rank mate
- B) Boden's mate
- C) Smothered mate
- D) Ladder mate
- Correct: C
- Why: Only a knight can check a king that is completely surrounded by its own pieces, because only a knight jumps.

**Q9 (position).** White to move. One queen move is stalemate, another is mate. Find the mate, and name the stalemate.

- Board: `k7/8/1K6/8/8/8/8/2Q5 w - - 0 1` (White to move)
- Answer: Mate: 1.Qc8#. Stalemate: 1.Qc7??
- Key line: 1.Qc8#
- Explanation: On c8 the queen checks along the 8th rank and the king on b6 covers a7 and b7. 1.Qc7?? takes the same squares without check, and Black has no legal move.
- Verification: Engine-checked: forced mate in 1; the first move is unique.

**Q10 (position).** White to move. Black's rook guards the back rank. Mate in two.

- Board: `3r2k1/5ppp/8/8/8/8/1q2QPPP/4R1K1 w - - 0 1` (White to move)
- Answer: 1.Qe8+! Rxe8 2.Rxe8#
- Key line: 1.Qe8+ Rxe8 2.Rxe8#
- Explanation: Two attackers on the e-file against one back-rank defender. The queen sacrifice removes the defender.
- Verification: Engine-checked: forced mate in 2; the first move is unique.

**Q11 (position).** White to move. Mate in two.

- Board: `5r1k/pp2N1pp/8/3R3Q/8/8/PP3PPP/6K1 w - - 0 1` (White to move)
- Answer: 1.Qxh7+! Kxh7 2.Rh5#
- Key line: 1.Qxh7+ Kxh7 2.Rh5#
- Explanation: Anastasia's mate: the queen sacrifice drags the king to h7, the knight covers g6 and g8, and the rook mates on the h-file.
- Verification: Engine-checked: forced mate in 2; the first move is unique.

**Q12 (position).** Black to move after 10.Bg5+ in Reti vs Tartakower. Which king move avoids mate?

- Source: Richard Reti vs Savielly Tartakower, Vienna 1910 (offhand game)
- Board: `rnbk1b1r/pp3ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR b - - 1 10` (Black to move)
- Answer: None. 10...Kc7 11.Bd8# and 10...Ke8 11.Rd8#. The double check left only two squares, and both are mated.
- Key line: 10...Kc7 11.Bd8#
- Explanation: Seeing that every defence fails is part of calculating a mate. Strong players check every reply.
- Verification: Engine-checked: Black has exactly two legal moves, Ke8 and Kc7, and each is met by mate in one.

**Q13 (position).** White to move. Mate in two (Zukertort vs Anderssen, Breslau 1865).

- Source: Johannes Zukertort vs Adolf Anderssen, Breslau 1865
- Board: `r3qb1r/pppbk1p1/2np2np/4p2Q/2BPP3/2P5/PP3PPP/RNB2RK1 w - - 4 11` (White to move)
- Answer: 11.Qg5+!! hxg5 12.Bxg5#
- Key line: 11.Qg5+ hxg5 12.Bxg5#
- Explanation: The black king on e7 is caged by its own pieces on d7, e8, f8 and d6; one bishop check from g5 is mate once the h-pawn is pulled to g5. 11.Bg5+ hxg5 12.Qxg5# also mates in two; Zukertort chose the more spectacular queen sacrifice.
- Verification: Engine-checked: forced mate in 2. Other first moves that also mate in 2 or fewer: Bg5+.


## Topic: Intro to Tactics  (Level 1 Beginner, site id l1m4)

A tactic is a short, forcing sequence that wins material or mates. Richard Teichmann's famous line "chess is 99 percent tactics" is an exaggeration, but at club level most games are decided by a missed or allowed tactic. This topic teaches the six basic weapons (fork, pin, skewer, discovered attack, double check, removing the defender) and, just as important, the habits that let you spot them: loose pieces, and checks, captures and threats.

### 1. Lesson

**Part 1: Where tactics come from: loose pieces and the king**

- Board: `r5k1/6pp/8/8/8/8/5PPP/3Q2K1 w - - 0 1` (White to move)
- Moves to show: 1.Qd5+ Kh8 2.Qxa8#

Tactics do not appear from nowhere. They need targets: an unprotected ("loose") piece, an exposed king, or two valuable pieces on the same line. GM John Nunn's rule "LPDO, Loose Pieces Drop Off" (Secrets of Practical Chess) is the first thing many coaches teach.

In the diagram the rook on a8 is loose and the king on g8 has no f7 pawn in front of it. 1.Qd5+ attacks both at once (a double attack). Black must answer the check, and 2.Qxa8+ wins a whole rook.

Habit from Dan Heisman ("Is it safe?") and IM John Bartholomew's Chess Fundamentals videos: before every move look at all checks, captures and threats, for both sides, in that order. Most tactics start with a check or a capture.

Remember:
- Look for loose pieces: yours and your opponent's.
- A king with few defenders is a target for double attacks.
- Every move: checks, captures, threats, for both sides.

**Part 2: The fork**

- Board: `q3k3/8/8/3N4/8/8/8/4K3 w - - 0 1` (White to move)
- Moves to show: 1.Nc7+ Kd7 2.Nxa8

A fork is one piece attacking two or more targets at the same time. The opponent can save only one. Any piece can fork, including pawns and the king, but the knight is the champion because its jumps are hard to see and it cannot be blocked.

In the diagram 1.Nc7+ forks the king on e8 and the queen on a8: a "royal fork". The king must move and 2.Nxa8 wins the queen. A fork with check is the strongest kind, because the defender has no time to save the other piece.

Pawn forks are cheap and deadly: a pawn attacking two pieces wins one of them for a pawn. Before you put two pieces side by side with one square between them, check whether an enemy pawn can attack both.

Remember:
- One piece, two targets.
- Knight forks with check win the most material.
- Pawn forks: never leave two pieces where one pawn can hit both.
- Look for the squares that attack two of your opponent's loose pieces.

**Part 3: The pin**

- Board: `4k3/8/8/4n3/8/8/5P2/4R1K1 w - - 0 1` (White to move)
- Moves to show: 1.f4 Kd7 2.fxe5

A pin is an attack on a piece that cannot move, or should not move, because a more valuable piece stands behind it on the same line. Only long-range pieces (bishop, rook, queen) can pin.

Absolute pin: the piece behind is the king, so moving the pinned piece is illegal. In the diagram the knight on e5 is pinned by the rook on e1. 1.f4! attacks it with a pawn and it cannot run, so it is lost. Relative pin: the piece behind is a queen or rook. Moving is legal but costs material, like the classic Bg5 pinning a knight on f6 to the queen on d8.

How to use a pin (Seirawan, Winning Chess Tactics): attack the pinned piece again, ideally with a pawn. How to escape a pin: move the piece behind it, block the line, or counter-attack. And remember a relative pin is not a wall: in Legall's mate White simply ignored the pin.

Remember:
- Absolute pin (to the king): the piece cannot legally move.
- Relative pin (to queen or rook): it can move, but you lose material.
- Attack a pinned piece, best with a pawn.
- A pinned piece is a bad defender: it does not really guard anything off the line.

**Part 4: The skewer**

- Board: `6K1/8/8/8/q2k4/8/8/7R w - - 0 1` (White to move)
- Moves to show: 1.Rh4+ Kc5 2.Rxa4

A skewer is a pin turned around: the more valuable piece is in front. When it moves out of the line, the piece behind it is captured.

In the diagram 1.Rh4+ checks the king on d4 along the 4th rank, with the queen on a4 behind it. The king must step off the rank and 2.Rxa4 wins the queen.

Skewers happen most in endings, when kings and queens are on open lines. Before moving your king and queen onto the same line, or onto the same diagonal, check whether a rook or bishop can line them up.

Remember:
- Skewer: valuable piece in front, victim behind.
- Usually starts with a check.
- Keep king and queen off the same open line.

**Part 5: Discovered attack and discovered check**

- Board: `rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5` (White to move)
- Position from: Petrov Defence trap
- Moves to show: 5.Nc6+

A discovered attack happens when one piece moves out of the way and uncovers an attack by a piece behind it. Now two pieces attack at once: the one that moved and the one behind. If the uncovered attack is a check, it is a discovered check, one of the most powerful moves in chess, because the piece that moves can go almost anywhere and grab anything.

The diagram is a well-known trap in the Petrov Defence: 1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4? 4.Qe2 Nf6?? 5.Nc6+. The knight leaves the e-file, the queen on e2 gives check, and the knight attacks the queen on d8. Black must answer the check and loses the queen.

Double check is a discovered check where the moving piece also gives check. Two pieces check at once, so the only answer is a king move. Reti vs Tartakower (Vienna 1910) ended 10.Bg5+ (double check) and mate next move.

Remember:
- Look at your pieces that stand in front of your own rook, bishop or queen.
- Discovered check: the moving piece is free to capture anything.
- Double check: only a king move can answer it.

**Part 6: Removing the defender**

- Board: `6k1/5ppp/5n2/3b2B1/8/8/5PPP/3R2K1 w - - 0 1` (White to move)
- Moves to show: 1.Bxf6 gxf6 2.Rxd5

Many pieces are safe only because something defends them. If you capture, chase away or distract the defender, the piece it was guarding falls. Coaches call this removing (or undermining) the defender. The related idea of overloading, when one defender has two jobs, comes in the Intermediate level.

In the diagram the bishop on d5 is defended only by the knight on f6. 1.Bxf6! removes the defender; after 1...gxf6 2.Rxd5 White is a piece up. If Black does not recapture, White is a piece up anyway.

To find these ideas, ask for every enemy piece: what defends it, and can I take, attack or chase that defender? This simple counting habit (attackers versus defenders) is drilled in the Steps Method from Step 1.

Remember:
- For every enemy piece, ask: who defends it?
- Capture or chase the defender, then take the piece.
- Count attackers and defenders before you capture.

### 2. Examples

**Example 1: Petrov trap: discovered attack on the queen**

- Source: Petrov Defence trap (1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4? 4.Qe2), in almost every opening-trap collection and in GothamChess's "Petrov Defence" video.
- Board: `rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4` (White to move)
- Solution / moves to show: 4.Qe2 Nf6 5.Nc6+
- Why it illustrates the idea: 4.Qe2 pins the knight on e4 to the black king along the e-file. 4...Nf6?? lets the knight on e5 move with discovered check: 5.Nc6+ wins the queen. Correct was 4...Qe7, blocking the file. Pattern: a piece on a line in front of your queen or rook is a loaded gun.
- Verification: Game score replayed move by move from the start position and checked legal.

**Example 2: Elephant Trap: the pin that is not really a pin**

- Source: Elephant Trap, Queen's Gambit Declined (1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7). Described in Fine, Ideas Behind the Chess Openings, and many trap books.
- Board: `r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq - 0 6` (White to move)
- Solution / moves to show: 6.Nxd5 Nxd5 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8
- Why it illustrates the idea: White thinks the knight on f6 is pinned to the queen by Bg5 and plays 6.Nxd5?. But 6...Nxd5! 7.Bxd8 Bb4+ (check, gaining a tempo) 8.Qd2 Bxd2+ 9.Kxd2 Kxd8 leaves Black a piece up. A relative pin can be broken when the pinned side has a check in reply. Always check what the "pinned" piece can do.
- Verification: Game score replayed move by move from the start position and checked legal.

**Example 3: Morphy piles up on a pinned piece**

- Source: Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris 1858 (the "Opera Game").
- Board: `rn2kb1r/p3qppp/5n2/1p2p1B1/2B1P3/1Q6/PPP2PPP/R3K2R w KQkq - 0 11` (White to move)
- Solution / moves to show: 11.Bxb5+ Nbd7 12.O-O-O Rd8 13.Rxd7 Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8#
- Why it illustrates the idea: 11.Bxb5+ Nbd7 pins the knight to the king. Morphy adds attackers on the pinned piece: 12.O-O-O Rd8 13.Rxd7! Rxd7 14.Rd1. Now the rook on d7 is pinned and attacked twice. Black cannot untangle, and the game ends with 16.Qb8+!! Nxb8 17.Rd8#. The lesson from every coach: do not rush to win a pinned piece, attack it again.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 4: Siberian Trap: a double threat**

- Source: Siberian Trap, Smith-Morra Gambit, 1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7 7.O-O Nf6 8.Qe2 Ng4. Shown by GM Naroditsky and in most Sicilian trap collections.
- Board: `r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N2/PP2QPPP/R1B2RK1 w kq - 6 9` (White to move)
- Solution / moves to show: 9.h3 Nd4
- Why it illustrates the idea: Black threatens ...Qh2# (queen c7 and knight g4). 9.h3?? stops the mate only while the white queen guards h2. 9...Nd4! attacks the queen. If it moves off the second rank, ...Qh2# follows; if it stays, Black takes it. A double threat: mate and the queen at once. When one piece (here the queen) is the only guard of a mating square, any attack on it can be decisive.
- Verification: Game score replayed move by move from the start position and checked legal.

**Example 5: Discovered check with the bishop behind the knight**

- Source: Gunnar Gundersen vs A. H. Faul, Melbourne 1928 (Pietzcker Christmas tournament).
- Board: `r1bq1r2/pp2n1p1/4p2k/3pPpNP/1b1n2Q1/2N5/PP3PP1/R1B1K2R w KQ - 1 14` (White to move)
- Solution / moves to show: 14.Nxe6+ g5 15.hxg6#
- Why it illustrates the idea: 14.Nxe6+ moves the knight off the c1-h6 diagonal and uncovers check from the bishop on c1, while the knight attacks the queen on d8. Black blocked with 14...g5 and 15.hxg6 e.p. was mate. A knight in front of a bishop aimed at the king is a discovered check waiting to happen.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 6: Royal fork with check**

- Source: Textbook pattern, Steps Method Step 1 ("double attack") and Seirawan, Winning Chess Tactics, chapter on knight forks.
- Board: `2q1k3/8/8/1N6/8/8/5PPP/6K1 w - - 0 1` (White to move)
- Solution / moves to show: 1.Nd6+ Kd7 2.Nxc8
- Why it illustrates the idea: The knight on d6 attacks e8 (check) and c8. Black must move the king and loses the queen for nothing. Train your eye: a knight attacks squares of the opposite colour from the one it stands on, so to fork two pieces they must stand on the same colour.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**Example 7: Skewer along a diagonal**

- Source: Textbook pattern, Seirawan, Winning Chess Tactics, chapter on skewers.
- Board: `6q1/8/8/3k4/8/8/8/1B2K3 w - - 0 1` (White to move)
- Solution / moves to show: 1.Ba2+ Kc5 2.Bxg8
- Why it illustrates the idea: 1.Ba2+ checks along the a2-g8 diagonal. The king must leave the diagonal, and 2.Bxg8 wins the queen. 1.Bb3+ works the same way.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**Example 8: Legall's mate: when a pin is not a pin**

- Source: Legall de Kermeur vs Saint Brie, Paris 1750 (Wikipedia, "Legall's Mate"; Chernev, Logical Chess).
- Board: `rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5` (White to move)
- Solution / moves to show: 5.Nxe5 Bxd1 6.Bxf7+ Ke7 7.Nd5#
- Why it illustrates the idea: Black's bishop on g4 "pins" the knight on f3 to the queen on d1. But it is only a relative pin, and 5.Nxe5! breaks it. If 5...dxe5 6.Qxg4 White wins a pawn. Black greedily took the queen: 5...Bxd1?? 6.Bxf7+ Ke7 7.Nd5#. Before relying on a relative pin, ask what the pinned piece can do if it moves anyway.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

### 3. Notes

**The six basic tactics**

- Fork (double attack): one piece attacks two targets. Knight, pawn and queen forks are the most common.
- Pin: a piece cannot (absolute) or should not (relative) move because of what stands behind it.
- Skewer: the valuable piece is in front and must move; the piece behind is taken.
- Discovered attack: a piece moves and uncovers an attack from the piece behind it; discovered check if it uncovers check.
- Double check: two pieces give check; only a king move helps.
- Removing the defender: capture, chase or distract the guard, then take what it guarded.

**How strong players find tactics**

- Checks, captures, threats (CCT): look at them in that order, for both sides, every move (Heisman; Bartholomew).
- Look for targets first: loose pieces, an exposed king, pieces on the same line, pieces a knight's jump apart.
- Count attackers and defenders before any capture.
- Forcing moves first: a check or capture limits the opponent's replies and makes calculation easy.
- Solve many easy puzzles: pattern recognition comes from repetition (the Steps Method and Woodpecker-style training are built on this).

**Defending against tactics**

- Ask "what does my opponent want?" after every move (Heisman calls ignoring this "hope chess").
- Keep pieces protected; LPDO.
- Do not leave king and queen on the same line or a knight's fork apart.
- When pinned, unpin early by moving the piece behind or putting something in between.

**Common beginner mistakes**

- Grabbing a pinned piece immediately instead of attacking it again.
- Forgetting that a relative pin can be broken with a check (Elephant Trap).
- Missing backward knight moves and backward queen moves.
- Stopping after one forcing line and not checking the opponent's best reply.

**Sources**

- Yasser Seirawan, Winning Chess Tactics.
- Dan Heisman, "Is it safe?" articles and Back to Basics: Tactics.
- John Nunn, Secrets of Practical Chess (LPDO).
- Brunia and van Wijgerden, Steps Method, Steps 1-2.
- Reuben Fine, Ideas Behind the Chess Openings (Elephant Trap).
- IM John Bartholomew, Chess Fundamentals series; GM Daniel Naroditsky speedrun commentary on traps.

### 4. Practice

**TA-P1 (easy): White to move. Win material with a fork.**

- Board: `2r3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1` (White to move)
- Solution: 1.Ne7+ Kf8 2.Nxc8
- Hint: Which square attacks both g8 and c8?
- Explanation: Royal-style fork: 1.Ne7+ hits the king and the rook. Black must move the king and 2.Nxc8 wins the rook.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**TA-P2 (easy): White to move. Win a piece with a pawn.**

- Board: `4k3/8/2n1n3/8/3P4/8/8/6K1 w - - 0 1` (White to move)
- Solution: 1.d5
- Hint: Pawns fork too.
- Explanation: 1.d5 attacks both knights. Neither can take the pawn or escape with check, so one of them is lost for a pawn. (With a rook on e6 instead of a knight, the fork would fail: the rook escapes with check, for example ...Rg6+, and then the knight escapes too. Always check whether a forked piece can run away with tempo.)
- Verification: Engine-checked (depth 4): the only move that wins clearly.

**TA-P3 (easy): White to move. The black knight is pinned. Exploit it.**

- Board: `4k3/1p6/2n5/1B6/3P4/8/8/4K3 w - - 0 1` (White to move)
- Solution: 1.d5
- Hint: Attack the pinned piece with the cheapest unit.
- Explanation: The knight cannot move (absolute pin to the king). 1.d5 attacks it again with the cheapest unit, and after 2.dxc6 bxc6 White has won a knight for a pawn. (1.Bxc6+ bxc6 only trades bishop for knight.)
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**TA-P4 (easy): White to move. Win the queen.**

- Board: `6k1/1n4pp/8/8/8/8/6PP/3Q2K1 w - - 0 1` (White to move)
- Solution: 1.Qd5+ Kh8 2.Qxb7
- Hint: A queen check can also attack something else.
- Explanation: 1.Qd5+ checks along the diagonal to g8 and attacks the loose knight on b7. After the king moves, 2.Qxb7. 1.Qb3+ does the same job along the b-file.
- Verification: Engine-checked (depth 3): best move. Also nearly as good: Qb3+, Qd7.

**TA-P5 (medium): White to move. Win the queen with a skewer.**

- Board: `7R/8/8/1k6/8/8/1q6/4K3 w - - 0 1` (White to move)
- Solution: 1.Rb8+ Ka4 2.Rxb2
- Hint: King and queen are on the same file.
- Explanation: 1.Rb8+ checks along the b-file; the king must leave it and 2.Rxb2 takes the queen behind it.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**TA-P6 (medium): White to move. Win the queen with a discovered attack.**

- Board: `3q2k1/5pp1/8/8/8/3B4/5PPP/3R2K1 w - - 0 1` (White to move)
- Solution: 1.Bh7+ Kxh7 2.Rxd8
- Hint: Move the bishop with check and the rook does the rest.
- Explanation: 1.Bh7+! uncovers the rook's attack on the queen, and Black must answer the check. Even after 1...Kxh7 2.Rxd8, White has rook for bishop and a queen more.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**TA-P7 (medium): White to move. Remove the defender.**

- Board: `6k1/5ppp/5n2/3b4/6P1/8/3R1P1P/6K1 w - - 0 1` (White to move)
- Solution: 1.g5
- Hint: Which black piece guards the bishop on d5? Chase it.
- Explanation: 1.g5! attacks the knight, the only defender of d5. Wherever it goes, 2.Rxd5 wins the bishop. The best Black can do is 1...Ne4 (hitting the rook) 2.Rxd5 Nxg5, and White is still a piece for a pawn up.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**TA-P8 (medium): Black to move. White has just taken your queen with 7.Bxd8. Win material back and more.**

- Board: `r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 7` (Black to move)
- Position from: Elephant Trap, Queen's Gambit Declined
- Solution: 7...Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8
- Hint: A check first, then the white queen is pinned.
- Explanation: Elephant Trap: 7...Bb4+! 8.Qd2 (the only way to block) Bxd2+ 9.Kxd2 Kxd8. Black has won queen and knight for queen: a piece up.
- Verification: Engine-checked (depth 4): the only move that wins clearly.

**TA-P9 (medium): Black to move. White's 4.Qe2 set a trap. Find the safe move.**

- Board: `rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq - 1 4` (Black to move)
- Position from: Petrov Defence trap
- Solution: 4...Qe7
- Hint: Block the e-file before your knight moves.
- Explanation: 4...Qe7 blocks the line between the white queen and your king. 4...Nf6?? loses the queen to 5.Nc6+ (discovered check). Moves that keep the knight on e4 (4...d5, 4...d6) also hold for now, but 4...Qe7 is the standard answer because it removes the danger for good.
- Verification: Engine-checked (depth 4): best move. Also nearly as good: d6, d5, f5.

**TA-P10 (hard): White to move. Mate in two with a discovered check.**

- Board: `r1bq1r2/pp2n1p1/4p2k/3pPpNP/1b1n2Q1/2N5/PP3PP1/R1B1K2R w KQ - 1 14` (White to move)
- Position from: Gunnar Gundersen vs A. H. Faul, Melbourne (Pietzcker Christmas tournament) 1928
- Solution: 14.Nxe6+ g5 15.hxg6#
- Hint: What stands between your bishop on c1 and the black king?
- Explanation: Gundersen vs Faul, 1928: 14.Nxe6+ (discovered check from c1) g5 15.hxg6 e.p. mate.
- Verification: Engine-checked: forced mate in 2; the first move is unique.

**TA-P11 (hard): Black to move. White has just played 9.h3. Win the queen or mate.**

- Board: `r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N1P/PP2QPP1/R1B2RK1 b kq - 0 9` (Black to move)
- Position from: Siberian Trap, Smith-Morra Gambit
- Solution: 9...Nd4
- Hint: Your queen and knight are aiming at h2.
- Explanation: Siberian Trap: 9...Nd4! attacks the queen. Any queen move that leaves the second rank allows ...Qh2#, so White loses the queen.
- Verification: Engine-checked (depth 4): the only move that wins clearly.

**TA-P12 (hard): White to move. Win the rook (rook endgame).**

- Board: `3qr1k1/pp3p1p/6p1/3N4/8/8/PP3PPP/4R1K1 w - - 0 1` (White to move)
- Solution: 1.Rxe8+ Qxe8 2.Nf6+ Kg7 3.Nxe8+
- Hint: Lure the queen to a square where a knight can fork it with the king.
- Explanation: 1.Rxe8+! Qxe8 2.Nf6+ forks king and queen, and 3.Nxe8 wins the queen. White ends a whole rook up. Starting with 1.Nf6+ also works (1...Kg7 2.Nxe8+ Qxe8 3.Rxe8), because the same squares are involved. The idea to remember: a sacrifice that drags a piece onto a fork square (a decoy).
- Verification: Engine-checked (depth 4): the only move that wins clearly.

### 5. Checkpoint (test)

Pass mark suggestion: 80 percent.

**Q1 (concept).** Which pieces can pin?

- A) Only the queen
- B) Bishop, rook and queen
- C) Any piece
- D) Knight and pawn
- Correct: B
- Why: Only long-range pieces create a line with something behind the target. A knight or pawn can fork but never pin.

**Q2 (concept).** A knight on e5 is pinned to a queen (not the king) by a bishop. Which is true?

- A) The knight cannot legally move
- B) The knight may move, but the queen will be captured
- C) The pin does not matter
- D) The bishop is pinned
- Correct: B
- Why: That is a relative pin. It can still be broken, for example by a move with check (Elephant Trap).

**Q3 (concept).** What is the difference between a pin and a skewer?

- A) There is none
- B) In a pin the more valuable piece is behind; in a skewer it is in front
- C) A skewer needs a knight
- D) A pin always gives check
- Correct: B
- Why: Pin: the front piece is stuck because of the valuable piece behind it. Skewer: the valuable front piece must move and exposes the one behind.

**Q4 (concept).** Your opponent gives double check. What can you do?

- A) Block one check
- B) Capture one checking piece
- C) Only move the king
- D) Castle
- Correct: C
- Why: A block or capture can only deal with one of the two checks. (The king may capture a checking piece itself if it is unprotected, which is still a king move.)

**Q5 (concept).** In what order do coaches tell you to scan the position every move?

- A) Threats, captures, checks
- B) Checks, captures, threats
- C) Captures only
- D) Development, centre, king
- Correct: B
- Why: Checks are the most forcing, then captures, then threats. Do it for both sides.

**Q6 (concept).** A knight stands on a light square. Which two enemy pieces can it fork next move?

- A) Two pieces on light squares
- B) Two pieces on dark squares
- C) One on each colour
- D) Any two pieces
- Correct: B
- Why: A knight always moves to the opposite colour, so from a light square it attacks only dark squares.

**Q7 (concept).** What does LPDO stand for?

- A) Lose Pawns, Defend Others
- B) Loose Pieces Drop Off
- C) Long Pins Decide Openings
- D) Lines, Pins, Diagonals, Openings
- Correct: B
- Why: GM John Nunn's reminder: unprotected pieces are where tactics happen.

**Q8 (concept).** Your bishop is pinned against your queen. Which is the best way to escape?

- A) Ignore it
- B) Move the queen off the line, or put a protected piece in between
- C) Move the pinned bishop anyway
- D) Offer a draw
- Correct: B
- Why: Unpinning takes away the opponent's target. Waiting lets them attack the pinned piece again.

**Q9 (position).** White to move. Win the queen.

- Board: `2q1k3/8/8/1N6/8/8/5PPP/6K1 w - - 0 1` (White to move)
- Answer: 1.Nd6+ and 2.Nxc8.
- Key line: 1.Nd6+ Ke7 2.Nxc8+
- Explanation: Royal fork: the knight on d6 attacks both e8 and c8.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**Q10 (position).** Black to move. Which pieces can legally move? Can the knight on d7 move?

- Board: `4k3/3n4/8/1B6/8/8/8/4K3 b - - 0 1` (Black to move)
- Answer: Only the king can move. The knight on d7 is pinned to the king by the bishop on b5 (absolute pin), so every knight move is illegal.
- Key line: 1...Ke7
- Explanation: Moving the knight would expose the king to the bishop.
- Verification: Engine-checked: Ke7, Kd8 legal; Nf6, Nb6, Ne5, Nc5 illegal here.

**Q11 (position).** Black to move after 6.Nxd5? in the Elephant Trap. What is best?

- Source: Elephant Trap, Queen's Gambit Declined
- Board: `r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6` (Black to move)
- Answer: 6...Nxd5! because after 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8 Black is a piece up.
- Key line: 6...Nxd5 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8
- Explanation: The knight on f6 only looked pinned. The check on b4 breaks the relative pin.
- Verification: Engine-checked (depth 4): the only move that wins clearly.

**Q12 (position).** White to move. Win the queen.

- Board: `8/5q2/8/8/2k5/8/8/1B2K3 w - - 0 1` (White to move)
- Answer: 1.Ba2+ and 2.Bxf7 (skewer).
- Key line: 1.Ba2+ Kd4 2.Bxf7
- Explanation: The king and queen are on the same diagonal; check the king and take the queen behind it.
- Verification: Engine-checked (depth 3): the only move that wins clearly.


## Topic: Opening Principles  (Level 1 Beginner, site id l1m5)

Beginners do not need to memorise openings. They need to understand what every good opening is trying to do. Capablanca, Reuben Fine (Ideas Behind the Chess Openings), Seirawan and modern coaches like IM John Bartholomew all teach the same three goals: fight for the centre, develop your pieces quickly, and get your king safe. Everything else in this topic follows from those three, including when it is right to break the rules.

### 1. Lesson

**Part 1: The three goals of the opening**

- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Moves to show: 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.O-O Nf6

In the first 10 to 12 moves both players race to do three things: control the centre (the squares d4, d5, e4, e5), develop the knights and bishops off the back rank, and castle so the king is safe and the rooks can come into play.

The Italian Game in the diagram (1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.O-O Nf6) is a model: every move does one of the three jobs, many do two. 1.e4 takes centre space and opens lines for the queen and bishop. 2.Nf3 develops and attacks e5. 3.Bc4 develops and aims at f7. 4.O-O makes the king safe.

A useful test from Bartholomew's Chess Fundamentals: for each opening move, ask "does it help the centre, development or king safety?" If the answer is no, you need a very concrete reason to play it.

Remember:
- Centre, development, king safety.
- Every opening move should serve at least one of them.
- Count your developed pieces against your opponent's.

**Part 2: Why the centre matters**

- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Moves to show: 1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4

Pieces in the centre control more squares and can reach either side of the board quickly. A knight on d5 attacks 8 squares; on a1 it attacks only 2. Tarrasch's saying "a knight on the rim is dim" is about exactly this.

You fight for the centre in two ways: occupy it with pawns (e4 and d4), and control it with pieces (Nf3, Nc3, bishops aiming at it). In the Scotch Game in the diagram, White opens the centre with 3.d4 and after 3...exd4 4.Nxd4 has a knight on a strong central square.

Hypermodern players (Nimzowitsch, My System) showed you can also control the centre from a distance, for example with a fianchettoed bishop on g2. But even they fight for the centre; they just do it differently.

Remember:
- Central pieces are more active.
- Occupy the centre with pawns, control it with pieces.
- Knights belong near the centre, not on the edge.

**Part 3: Develop quickly: time (tempo) is material in the opening**

- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Moves to show: 1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3

A tempo is one move. In the opening, wasting tempi (moving the same piece twice, early pawn moves on the edge, early queen trips) lets the opponent get ahead in development, and the side that is ahead in development usually gets the first attack.

The diagram is the start of Morphy's Opera Game (Paris 1858). Black gave up the bishop pair with 3...Bg4 and 4...Bxf3, and the black pieces are slow. After 7.Qb3 White already threatens f7 (with the bishop on c4) and b7 at the same time. A few moves later Morphy had every piece in play while Black's kingside pieces had not moved, and he won in 17 moves.

Practical rules from Seirawan and Pandolfini: knights usually before bishops (we know where knights belong, bishops can wait), do not move a piece twice without a reason, and connect your rooks by move 10 to 12.

Remember:
- One move = one tempo; do not waste them.
- Knights out first, then bishops.
- Do not move the same piece twice without a reason.
- Aim to connect the rooks early.

**Part 4: King safety and the f7 / f2 weak point**

- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Moves to show: 1.e4 e5 2.Bc4 Nc6 3.Qh5 g6 4.Qf3 Nf6

At the start, the weakest point in each camp is f7 (for Black) and f2 (for White): defended only by the king. Scholar's Mate (Bc4 and Qh5 or Qf3, then Qxf7#) is aimed at it. Most quick wins in beginner games hit f7.

The defence is simple once you see it. In the diagram, after 3.Qh5 Black plays 3...g6 (attacking the queen and covering f7 indirectly), then develops with ...Nf6. Now White's queen has moved twice and Black is ahead in development. 3...Qe7 is also good. 3...Nf6?? loses to 4.Qxf7#.

Castle early, usually kingside, and do not push the pawns in front of your castled king without a reason. Fool's Mate (1.f3 e5 2.g4 Qh4#) is the extreme example of what weakening pawn moves do.

Remember:
- f7 and f2 are the weak points at the start.
- Against an early queen, defend calmly and develop with tempo.
- Castle early; keep the pawns in front of your king.

**Part 5: Do not bring the queen out early; do not grab pawns at the cost of development**

- Board: `r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2p2N2/P4PPP/RNBQ1RK1 w kq - 0 8` (White to move)
- Position from: Robert J. Fischer vs Reuben Fine, New York 1963 (offhand game)
- Moves to show: 8.Qb3 Qe7 9.Nxc3 Nf6 10.Nd5 Nxd5 11.exd5 Ne5 12.Nxe5 Qxe5 13.Bb2 Qg5 14.h4 Qxh4 15.Bxg7 Rg8 16.Rfe1+ Kd8 17.Qg3

The queen is the most valuable piece, so when it comes out early it can be chased by lower pieces, and every chase gives the opponent a free developing move.

Pawn grabbing is the other classic mistake. In Fischer vs Fine (New York 1963, a casual game Fischer included in My 60 Memorable Games) Black accepted White's gambit pawns in the Evans Gambit, then used his queen to take more pawns. In the diagram line, the black queen moves e7, e5, g5 and h4 while White develops with threats. By move 17 the black king is stuck on d8, Black's queenside pieces are undeveloped, and Fine resigned.

A gambit is a pawn offered for time. Accepting is fine if you then catch up in development and get your king safe. Grabbing more instead is how gambits win.

Remember:
- An early queen gets chased; every chase is a tempo for the opponent.
- A pawn is not worth three tempi in an open position.
- Against a gambit: take, then develop and castle, or decline and develop.

**Part 6: Rules of thumb, and when to break them**

- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Moves to show: 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4

Opening principles are guidelines, not laws. They are broken when there is a concrete reason: a tactic, a direct threat, or a strong positional gain. That is why Bartholomew calls them "principles, not rules".

The diagram shows the Blackburne Shilling Gambit: 3...Nd4 moves a knight twice and leaves e5 hanging. By principle it is bad, and against 4.Nxd4 or 4.O-O it is. But it sets a trap: 4.Nxe5? Qg5! and if 5.Nxf7? Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3#. Principles tell you what is usually right; calculation tells you when the exception applies.

A short checklist for every opening move: (1) Is something of mine attacked or is there a threat? (2) Can I win material or attack the king safely? (3) If not, which move best helps centre, development or king safety?

Remember:
- Principles first, but always check tactics.
- Do not take free material without checking why it is free.
- Threats beat principles; principles beat random moves.

### 2. Examples

**Example 1: The Opera Game: development beats material**

- Source: Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris 1858. Annotated in Chernev, Logical Chess: Move by Move, and in nearly every beginner course.
- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Solution / moves to show: 1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3 Qe7 8.Nc3 c6 9.Bg5 b5 10.Nxb5 cxb5 11.Bxb5+ Nbd7 12.O-O-O Rd8 13.Rxd7 Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8#
- Why it illustrates the idea: Morphy develops a new piece with almost every move, gives up material (10.Nxb5, 13.Rxd7) to keep the initiative, and mates with the last pieces he brought into play. At move 12 White has castled and brought queen, both bishops, knight and rook into the game; Black's kingside bishop and rook have never moved. The textbook example of tempo over material.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 2: Fischer vs Fine: punishing pawn grabbing**

- Source: Robert J. Fischer vs Reuben Fine, New York 1963 (casual game), Fischer, My 60 Memorable Games.
- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Solution / moves to show: 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.c3 Ba5 6.d4 exd4 7.O-O dxc3 8.Qb3 Qe7 9.Nxc3 Nf6 10.Nd5 Nxd5 11.exd5 Ne5 12.Nxe5 Qxe5 13.Bb2 Qg5 14.h4 Qxh4 15.Bxg7 Rg8 16.Rfe1+ Kd8 17.Qg3
- Why it illustrates the idea: Black accepts the Evans Gambit and then a second pawn (7...dxc3), and later grabs with the queen (14...Qxh4). Each capture costs time. White uses the time for 13.Bb2, 15.Bxg7 and 16.Rfe1+, all with tempo, and Black resigned after 17.Qg3 with the king stuck in the centre and the queenside undeveloped.
- Verification: Game score replayed move by move from the start position and checked legal.

**Example 3: Reti vs Tartakower: the early queen and the king in the centre**

- Source: Richard Reti vs Savielly Tartakower, Vienna 1910 (offhand game); Edward Winter, Chess Notes.
- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Solution / moves to show: 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Qd3 e5 6.dxe5 Qa5+ 7.Bd2 Qxe5 8.O-O-O Nxe4 9.Qd8+ Kxd8 10.Bg5+ Kc7 11.Bd8#
- Why it illustrates the idea: Black's queen moves on moves 6 and 7 (6...Qa5+, 7...Qxe5) while the black king stays on e8. White castles queenside, putting a rook on the open d-file. When Black grabs a knight with 8...Nxe4??, 9.Qd8+!! Kxd8 10.Bg5+ (double check) Kc7 11.Bd8# ends the game. Open lines plus an uncastled king equals danger.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 4: Legall's mate: development against greed**

- Source: Legall de Kermeur vs Saint Brie, Paris 1750.
- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Solution / moves to show: 1.e4 e5 2.Bc4 d6 3.Nf3 Bg4 4.Nc3 g6 5.Nxe5 Bxd1 6.Bxf7+ Ke7 7.Nd5#
- Why it illustrates the idea: White develops naturally (2.Nf3, 3.Bc4, 4.Nc3) while Black spends a move on 4...g6. 5.Nxe5! offers the queen; 5...Bxd1?? takes it and 6.Bxf7+ Ke7 7.Nd5# follows with three developed minor pieces. The side with more developed pieces near the enemy king can afford sacrifices.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 5: Canal vs NN: castling into an open file**

- Source: Esteban Canal vs NN, simultaneous display, Budapest 1934 (the "Peruvian Immortal").
- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Solution / moves to show: 1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5 4.d4 c6 5.Nf3 Bg4 6.Bf4 e6 7.h3 Bxf3 8.Qxf3 Bb4 9.Be2 Nd7 10.a3 O-O-O 11.axb4 Qxa1+ 12.Kd2 Qxh1 13.Qxc6+ bxc6 14.Ba6#
- Why it illustrates the idea: Black brings the queen out on move 2, then castles queenside with 10...O-O-O?? into a position where the bishop on b4 hangs and the b-file and long diagonals are open. 11.axb4 Qxa1+ 12.Kd2 Qxh1 lets the black queen grab two rooks far from the king, and 13.Qxc6+!! bxc6 14.Ba6# shows why: castling is only safe if the pawns and pieces around the king can defend it.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 6: Scholar's Mate and how to stop it**

- Source: Standard pattern; GothamChess, "How to stop Scholar's Mate"; Pandolfini, The Chess Doctor.
- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Solution / moves to show: 1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6 4.Qxf7#
- Why it illustrates the idea: 1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6?? 4.Qxf7#. The queen and bishop both hit f7, defended only by the king. Correct is 3...g6 or 3...Qe7; afterwards Black develops with gain of time by hitting the queen (...Nf6, ...Nd4). Against good defence, the early queen sortie just loses time.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

**Example 7: Fool's Mate: what weakening pawn moves do**

- Source: Standard pattern, shortest possible checkmate.
- Board: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1` (White to move)
- Solution / moves to show: 1.f3 e5 2.g4 Qh4#
- Why it illustrates the idea: 1.f3 e5 2.g4?? Qh4#. Moving the f- and g-pawns opens the e1-h4 diagonal to the king. The lesson for beginners: do not push the pawns in front of your king in the opening, and especially not the f-pawn.
- Verification: Game score replayed move by move from the start position and checked legal; final position is checkmate.

### 3. Notes

**The ten classic opening guidelines**

- Open with a centre pawn (e4 or d4; c4 and Nf3 are also fine).
- Develop knights before bishops in most openings.
- Develop with a purpose: towards the centre, ideally with a threat.
- Do not move the same piece twice in the opening unless there is a concrete reason.
- Do not bring the queen out early.
- Castle early, usually by move 10.
- Connect your rooks and put them on open or half-open files.
- Do not grab pawns if it costs several tempi or your king's safety.
- Avoid unnecessary pawn moves, especially on the edges and in front of your king.
- Every move, check the opponent's threats first.
- Sources: Capablanca, Chess Fundamentals; Fine, Ideas Behind the Chess Openings; Seirawan, Play Winning Chess; Pandolfini, Pandolfini's Ultimate Guide to Chess; Bartholomew, Chess Fundamentals videos.

**Counting tempi**

- Count how many pieces each side has developed after move 8 or 10. A lead of two or three tempi usually means the side ahead can open the position and attack.
- A tempo gained by attacking an enemy piece (developing a knight with an attack on the queen) counts double: you develop and the opponent wastes a move.
- The side behind in development should keep the position closed and catch up; the side ahead should open lines (Morphy's method).

**Which openings to learn first**

- With White: 1.e4 with the Italian Game or Scotch Game, or 1.d4 with the Queen's Gambit or London System. These teach central play and quick development.
- With Black against 1.e4: 1...e5 (symmetrical, classical). Against 1.d4: 1...d5 with ...e6 and ...Nf6.
- Learn ideas and plans, not long move lists. Coaches agree that under about 1600 rating, memorised theory wins far fewer points than solid principles and tactics.

**Traps to know (both to use and to avoid)**

- Scholar's Mate (Qh5/Qf3 + Bc4 vs f7).
- Fool's Mate (weakened e1-h4 diagonal).
- Legall's Mate (relative pin ignored).
- Blackburne Shilling Gambit (4.Nxe5? Qg5!).
- Petrov trap (discovered check on the e-file).
- Elephant Trap (Queen's Gambit Declined).
- Know them so you do not fall for them; do not build your opening on hoping for them.

**Common beginner mistakes**

- Moving many pawns and few pieces.
- Early queen raids that get chased back.
- Not castling, or castling into an attack.
- Taking every offered pawn without counting development.
- Ignoring what the opponent's last move threatens.

### 4. Practice

**OP-P1 (easy): White to move after 1.e4 e5 2.Nf3 Nc6. Which move best follows the opening principles: a) a3, b) Bc4, c) h3, d) Qe2?**

- Board: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3` (White to move)
- Solution: 3.Bc4
- Hint: Which answer develops a piece towards the centre and prepares castling?
- Explanation: 3.Bc4 develops, aims at f7 and prepares O-O. a3 and h3 waste time; Qe2 blocks the f1 bishop.
- Verification: Principle-based question (the engine is not used to judge quiet opening moves). Bc4 is a main line; Bb5, d4 and Nc3 are equally good.

**OP-P2 (easy): Black to move after 1.e4 e5 2.Bc4 Nc6 3.Qh5. Defend.**

- Board: `r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3` (Black to move)
- Solution: 3...g6
- Hint: Two things are attacked: f7 and e5.
- Explanation: 3...g6 attacks the queen and blocks the h5-f7 line; then ...Nf6 with tempo. 3...Qe7 also defends f7 and e5, and 3...Qf6 holds too, though it puts the queen where the white pieces can hit it. Never 3...Nf6?? 4.Qxf7#.
- Verification: Engine-checked (depth 3): best move. Also nearly as good: Qe7, Qf6, Nh6.

**OP-P3 (easy): Black to move after 1.f3 e5 2.g4. Punish White's pawn moves.**

- Board: `rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 2` (Black to move)
- Position from: Fool's Mate (pattern)
- Solution: 2...Qh4#
- Hint: Look at the diagonal from your queen to the white king.
- Explanation: Fool's Mate: the f- and g-pawns have left the e1-h4 diagonal open.
- Verification: Engine-checked: forced mate in 1; the first move is unique.

**OP-P4 (easy): White to move after 1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6??.**

- Board: `r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4` (White to move)
- Position from: Scholar's Mate (pattern)
- Solution: 4.Qxf7#
- Hint: f7 is defended only by the king.
- Explanation: Scholar's Mate: queen and bishop hit f7 together.
- Verification: Engine-checked: forced mate in 1; the first move is unique.

**OP-P5 (medium): White to move (Opera Game, move 7). Use your lead in development.**

- Board: `rn1qkb1r/ppp2ppp/5n2/4p3/2B1P3/5Q2/PPP2PPP/RNB1K2R w KQkq - 2 7` (White to move)
- Position from: Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris (Italian Opera House) 1858
- Solution: 7.Qb3
- Hint: One queen move can attack two weak pawns.
- Explanation: Morphy's 7.Qb3! attacks f7 (with the bishop on c4) and b7 at once. Black cannot defend both easily and had to play 7...Qe7, blocking his own bishop.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**OP-P6 (medium): White to move after 4...g6 (Legall). The bishop on g4 pins your knight to the queen. Is the pin real?**

- Board: `rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5` (White to move)
- Position from: Kermur de Legall vs Saint Brie, Paris (Cafe de la Regence) 1750
- Solution: 5.Nxe5 Bxd1
- Hint: It is only a relative pin.
- Explanation: 5.Nxe5! If 5...Bxd1?? 6.Bxf7+ Ke7 7.Nd5#. If 5...dxe5 6.Qxg4 and White has won a pawn with the better position.
- Verification: Engine-checked: after Bxd1 the opponent forces mate in 2 against every defence.

**OP-P7 (medium): White to move after 2...f6?! (1.e4 e5 2.Nf3 f6). Punish the weakening move.**

- Board: `rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3` (White to move)
- Solution: 3.Nxe5 fxe5 4.Qh5+ g6 5.Qxe5+ Qe7 6.Qxh8
- Hint: 2...f6 weakens the e8-h5 diagonal.
- Explanation: 3.Nxe5! If 3...fxe5? 4.Qh5+ g6 5.Qxe5+ forks king and rook, and 6.Qxh8. (4...Ke7 5.Qxe5+ Kf7 6.Bc4+ is also crushing.) Black's best is 3...Qe7, but after 4.Nf3 Qxe4+ 5.Be2 White is well ahead in development.
- Verification: Line checked legal move by move. This is standard theory of the Damiano Defence (Fine, Ideas Behind the Chess Openings); the engine depth used here is too shallow to judge the knight sacrifice by itself.

**OP-P8 (medium): White to move (Fischer vs Fine, move 15). Black's queen has just taken a pawn on h4. Punish it.**

- Board: `r1b1k2r/pppp1ppp/8/b2P4/2B4q/1Q6/PB3PP1/R4RK1 w kq - 0 15` (White to move)
- Position from: Robert J. Fischer vs Reuben Fine, New York 1963 (offhand game)
- Solution: 15.Bxg7
- Hint: Open lines towards the king that has not castled.
- Explanation: 15.Bxg7! Rg8 16.Rfe1+ Kd8 17.Qg3 and Black resigned: the king is stuck in the centre and every white piece is active.
- Verification: Engine-checked (depth 3): the only move that wins clearly.

**OP-P9 (hard): White to move after 10...O-O-O?? (Canal vs NN, Budapest 1934). Find the winning plan, even if Black grabs both your rooks.**

- Board: `2kr2nr/pp1n1ppp/2p1p3/q7/1b1P1B2/P1N2Q1P/1PP1BPP1/R3K2R w KQ - 1 11` (White to move)
- Position from: Esteban Canal vs NN, simultaneous exhibition, Budapest 1934 ("Peruvian Immortal")
- Solution: 11.axb4 Qxa1+ 12.Kd2 Qxh1 13.Qxc6+ bxc6 14.Ba6#
- Hint: Take the free bishop. Where is the black king, and which diagonals point at it?
- Explanation: 11.axb4! Qxa1+ 12.Kd2 Qxh1 13.Qxc6+!! bxc6 14.Ba6#. Black castled into lines opened by his own pieces; White's developed bishops do the rest.
- Verification: Line replayed from the game; every move is legal and the final position is checkmate. The rook sacrifices are too deep for the engine depth used here to judge on its own.

**OP-P10 (hard): Black to move (Reti vs Tartakower, move 8). The knight on e4 looks free. Is it?**

- Board: `rnb1kb1r/pp3ppp/2p2n2/4q3/4N3/3Q4/PPPB1PPP/2KR1BNR b kq - 1 8` (Black to move)
- Position from: Richard Reti vs Savielly Tartakower, Vienna 1910 (offhand game)
- Solution: 8...Nxe4
- Hint: Count how many black pieces protect the king, and look at the d-file.
- Explanation: No! 8...Nxe4?? (the game move) allows 9.Qd8+!! Kxd8 10.Bg5+ Kc7 11.Bd8# (or 10...Ke8 11.Rd8#). Black should first get the king safe, for example with 8...Be7 and ...O-O. The "solution" here is the mistake, so you learn to recognise it.
- Verification: Engine-checked: after Nxe4 the opponent forces mate in 3 against every defence.

### 5. Checkpoint (test)

Pass mark suggestion: 80 percent.

**Q1 (concept).** What are the three main goals of the opening?

- A) Win material, trade queens, push pawns
- B) Control the centre, develop pieces, king safety
- C) Attack f7, bring the queen out, castle queenside
- D) Fianchetto both bishops
- Correct: B
- Why: Every classical source agrees on these three.

**Q2 (concept).** Why are knights usually developed before bishops?

- A) Knights are worth more
- B) We usually know the knight's best square (f3/c3, f6/c6), while the bishop's best diagonal depends on the pawns
- C) Bishops cannot move until move 10
- D) It is a rule of chess
- Correct: B
- Why: A guideline from Lasker and Capablanca: commit pieces whose best square is already clear.

**Q3 (concept).** After 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6, which White move goes against the opening principles?

- A) 4.d3
- B) 4.Nc3
- C) 4.O-O
- D) 4.Ng5
- Correct: D
- Why: 4.Ng5 moves the same knight twice to attack f7. It is playable (the Fried Liver lines) but it breaks the "do not move a piece twice" guideline and needs exact knowledge; the other three just develop or castle.

**Q4 (concept).** Your opponent offers a pawn (a gambit). What is the principled way to accept it?

- A) Take it and then take more pawns with your queen
- B) Take it, then catch up in development and castle
- C) Never take gambits
- D) Take it and attack with the queen immediately
- Correct: B
- Why: The gambit player gets time for the pawn. Give back time by developing, and the pawn can be worth it (Fischer vs Fine shows the opposite).

**Q5 (concept).** Why is the f7 pawn the target of so many early attacks?

- A) It is the weakest pawn because only the king defends it
- B) It is a passed pawn
- C) It blocks the queen
- D) It is protected by the queen
- Correct: A
- Why: Scholar's Mate, Legall's Mate and the Fried Liver all aim at f7 (f2 for White).

**Q6 (concept).** When is it right to break an opening principle?

- A) Never
- B) Whenever you feel like it
- C) When there is a concrete reason: a tactic, a threat, or a clear gain
- D) Only after move 20
- Correct: C
- Why: Principles guide you when nothing concrete is happening. When there is a tactic, calculate.

**Q7 (concept).** You are three tempi ahead in development and your opponent's king is still in the centre. What should you usually do?

- A) Close the position
- B) Trade queens
- C) Open lines in the centre, even at the cost of a pawn
- D) Push your edge pawns
- Correct: C
- Why: Development is a temporary advantage. Use it by opening lines before the opponent castles (Morphy's method).

**Q8 (concept).** Which is the best reason to castle early?

- A) To protect the king and connect the rooks
- B) To win a pawn
- C) Because castling is check
- D) Because the queen cannot move until you castle
- Correct: A
- Why: Castling does two jobs in one move: safety for the king and activity for the rook.

**Q9 (position).** Black to move after 1.e4 e5 2.Bc4 Nc6 3.Qh5. One natural developing move loses at once. Which one, and what is a good move instead?

- Board: `r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3` (Black to move)
- Answer: 3...Nf6?? loses to 4.Qxf7#. Good: 3...g6 or 3...Qe7.
- Key line: 3...Nf6
- Explanation: Developing is right, but first check the threat on f7.
- Verification: Engine-checked: after Nf6 the opponent forces mate in 1 against every defence.

**Q10 (position).** Black to move (Reti vs Tartakower, Vienna 1910). Black played 8...Nxe4. What happens?

- Source: Richard Reti vs Savielly Tartakower, Vienna 1910 (offhand game)
- Board: `rnb1kb1r/pp3ppp/2p2n2/4q3/4N3/3Q4/PPPB1PPP/2KR1BNR b kq - 1 8` (Black to move)
- Answer: 9.Qd8+!! Kxd8 10.Bg5+ Kc7 11.Bd8# (10...Ke8 11.Rd8#). Black should castle first.
- Key line: 8...Nxe4
- Explanation: An uncastled king on an open file plus a queen that has moved three times: a recipe for disaster.
- Verification: Engine-checked: after Nxe4 the opponent forces mate in 3 against every defence.

**Q11 (position).** Black to move after 1.e4 e5 2.Bc4 Bc5 3.Qf3. Black plays the natural developing move 3...Nc6. What happens, and what should Black play instead?

- Board: `rnbqk1nr/pppp1ppp/8/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 3 3` (Black to move)
- Answer: 3...Nc6?? allows 4.Qxf7#. Correct is 3...Nf6!, which develops and blocks the queen's path to f7.
- Key line: 3...Nc6
- Explanation: Developing is right, but only after you have answered the threat. The best defence is a developing move that blocks the attack.
- Verification: Engine-checked: after Nc6 the opponent forces mate in 1 against every defence.

---

# Pawnsposes Learn: Level 2 Intermediate (full rewrite)

For the developer: this file holds the new content for all five Level 2 topics (players rated about 900 to 1400), in the order the site shows them: Advanced Tactics (l2m1), Positional Chess (l2m2), Essential Endgames (l2m3), Opening Foundations (l2m4), Calculation Technique (l2m5). Each topic has the same five tabs as the site today: Lesson, Examples, Notes, Practice, Checkpoint. Nothing on the live site has been changed.

How to read each item
- Board (the line starting "FEN"): a full FEN string (side to move is inside it and is also written out). Load it into the site's board component as is.
- Solution / Moves to show: standard algebraic notation (SAN) from that position, with move numbers. "Check: none" marks a board whose answer is a plan or an evaluation, not a move.
- Source: the real game (players, event, year, and the move before which the position arises), a named theory position, or "teaching position" for a position built for the lesson.
- Engine notes: every board was checked for legality with python-chess, and every solution was checked move by move with Stockfish 16 (depth 18 to 22). Where another move is about as good, the item says so.
- Practice items run from easy to hard and carry a task, a solution and an explanation (usable for the site's Hint and Show answer buttons).
- Checkpoint: one section per sub-topic, with multiple-choice questions (four options, correct answer, reason) and position questions (board, task, solution, explanation).

Each topic's Notes tab lists the books, coaches and articles it draws on, and where they agree or differ. Every game is a real, recorded game; no game was invented.

Checked with care, but please note: game scores were taken from published sources and checked for legality and with the engine; they were not compared one by one against an online database. Endgame results rest on known theory plus the engine, without tablebases. Teaching material was drawn from books and from coaches' written articles and course pages; videos were not watched frame by frame.

---

## Topic: Advanced Tactics  (Level 2 Intermediate, site id l2m1)

Who this is for: players rated about 900-1400 who already know forks, pins, skewers and discovered attacks, and who now want to see the deeper combinations that strong players find: the moves that win because a defender is captured, cut off, lured away, given too much work, or caught in a windmill.

The big idea in one paragraph. Every advanced tactic in this topic attacks the same thing: the defence. A piece or a square is safe only while something guards it. Strong players do not first ask "what can I attack?"; they ask "what is guarding what?" and then "how can I make that guard stop working?". There are only a few ways to do it. You can capture the guard or chase it away (removing the defender). You can put a piece on the line between the guard and what it guards (interference). You can lure the guard away from its post, or lure an enemy piece, usually the king, onto a bad square (deflection and decoy). You can notice that one guard has two jobs and make it choose (overloading). And when your rook and bishop line up against a cornered king, you can give check after check while the rook eats everything on the seventh rank (the windmill). The Russian school (Neishtadt, Yusupov) and the American teacher Michael Farnsworth (chesstactics.org) both teach these as variations of one idea; Farnsworth puts them all under "removing the guard". Every position below comes from a real game or is clearly labelled as a teaching position, and every move was checked with Stockfish 16.

The five parts:
1. Removing the defender (capture the guard, chase it away, or undermine it)
2. Interference (cut the guard's line by putting a piece on it)
3. Deflection and decoy (pull the guard away from its duty; pull a piece, usually the king, to a bad square)
4. Overloading (one guard, two jobs: the diagnosis that deflection exploits)
5. Windmill (discovered check, direct check, discovered check again, while a rook collects material)

---

### 1. Lesson

**Part 1: Removing the defender**

Board: Morphy vs Duke Karl of Brunswick and Count Isouard, Paris (Opera House) 1858. Position after 12...Rd8.
FEN: 3rkb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 3 13
Solution: 13.Rxd7! Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+!! Nxb8 17.Rd8#
Side to move: White
Moves to show: 13.Rxd7! Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+!! Nxb8 17.Rd8# (Stockfish: 13.Rxd7 is best, about +5.8; the next best move, 13.Rd3, is about +4.3 and much slower).

Text:
A defender is a piece whose job is to protect another piece or a square. Removing the defender means taking that job away from it: you capture it, you chase it away with a threat, or you capture the pawn or piece that supports it (English books often call this last version undermining). After the defender is gone, the thing it was protecting is loose and you win it, or the square it covered becomes a mating square. The method is simple to say and hard to do in a game: before you look for your own moves, go through the opponent's pieces one by one and say aloud what each one is guarding. The English Chess Federation's Chess Skills worksheets and the ChessKid lesson "Many Ways to Remove the Guard" (Prescott) both teach exactly this "job list" first, and only then the capture.

Morphy's famous Opera game is a chain of removals. On the board, Black's knight on d7 is pinned against the king by the bishop on b5, and it is defended by the rook d8, the queen e7 and the knight f6. Morphy simply takes it: 13.Rxd7! gives up a rook for a knight to remove the d7 knight and, more importantly, to bring the second rook to d1 with the pin still alive. After 14.Rd1 the new d7 piece (Black's rook) is again pinned and attacked twice. 15.Bxd7+ removes that rook too, and Black must recapture with the f6 knight. Now the knight on d7 is the last guard of the d8 square, and 16.Qb8+!! pulls it away (that last move is a deflection, Part 3). Three captures of defenders, one deflection, mate.

Notice what Morphy gave: a rook, a bishop and a queen. Removing the defender is often a sacrifice, because the defender is usually worth less than what it protects. That is fine: you are not trading pieces, you are trading a piece for a job. The question is never "is my piece worth more than his?" but "what falls once his piece is gone?"

There are three ways to remove a guard, and coaches teach all three. Capture it, as Morphy did; capture it with check if possible, so the opponent has no time to answer your threat with one of his own (Example 2). Chase it with a pawn or a piece that attacks it, so it must move and abandon its post (Example 4, 1.e5 against the knight on f6). Or capture the piece that defends the defender, so that the defender itself becomes loose. In every case finish the calculation: after the guard is gone, check every recapture and every check the opponent has before you play it.

Remember:
- Make a job list: for each enemy piece, say what it guards. The pieces with an important job are your targets.
- Capture, chase or undermine the guard; then the piece or square it guarded falls.
- Removing the defender is often a sacrifice: you give material for the guard's job, not for its value.
- Capture with check when you can, so the opponent gets no counter-attack (an in-between move).
- After the guard is gone, check his checks and recaptures before you play it.

**Part 2: Interference**

Board: Teaching position (constructed to show the pattern; engine-checked).
FEN: r4rk1/pp3ppp/3R3B/7N/6Q1/2q5/P4PPP/6K1 w - - 0 1
Solution: 1.Nf6+! Qxf6 2.Rxf6
Side to move: White
Moves to show: 1.Nf6+! Qxf6 2.Rxf6 (Stockfish: mate in 5 after 1.Nf6+; the only move that wins at once).

Text:
Interference means putting one of your pieces on the line between a defender and the square or piece it defends. The defender has not been captured and has not moved, but its line is cut, so it no longer guards anything on the far side. Only long-range pieces can be interfered with: queens, rooks and bishops. Knights, pawns and kings do not defend along lines, so you cannot cut them off.

On the board, White threatens Qxg7 mate (queen g4 plus bishop h6). The only Black defender of g7 is the queen on c3, along the long diagonal c3-d4-e5-f6-g7. 1.Nf6+! lands exactly on that diagonal. Look at Black's answers. 1...gxf6 is illegal, because the g7 pawn is pinned by the queen on g4 against the king. 1...Kh8 allows 2.Qxg7 mate, because the knight has cut the diagonal. 1...Qxf6 is the only way to keep guarding g7, but then 2.Rxf6 wins the queen for a knight. That is the whole art of interference: the interposed piece must either give check, or be protected, or both, so that the defender cannot simply capture it and stay on the line.

This is why Farnsworth (chesstactics.org) warns that interference usually only works with check or a very big threat: without force, the opponent just takes the intruding piece, or moves the defender to another square on the same line, or brings a second defender. Keep that test in mind: "after I put my piece on his line, can he capture it and still guard the square?" If yes, it is not interference, it is a gift.

Two special forms appear in books. Neishtadt calls the general idea "interference and shutting-off". The Novotny is a piece placed on the square where a rook's line and a bishop's line cross, so that whichever of the two captures it blocks the other; the Grimshaw is the same crossing between two pieces of the same side that block each other. These are common in composed problems and rare in real games (GM Jonathan Speelman, ChessBase "Patterns of interference"; Edward Winter's Chess Notes discuss the definitions). For club players, the normal form is the one on the board: a protected piece, often with check, landing on the defender's line.

Remember:
- Interference cuts the defender's line; it works only against queens, rooks and bishops.
- The interposed piece must be protected or give check (Farnsworth: it usually needs a check or a big threat).
- Test it: if he can capture the intruder and still guard the square, it fails.
- Look for pins: a pinned pawn or piece cannot capture the intruder (1...gxf6 was illegal).
- Novotny and Grimshaw are the composer's versions; in games you meet the simple version.

**Part 3: Deflection and decoy**

Board: Botvinnik vs Capablanca, AVRO tournament, Netherlands 1938. Position after 29...Qe7.
FEN: 8/p3q1kp/1p2Pnp1/3pQ3/2pP4/1nP3N1/1B4PP/6K1 w - - 5 30
Solution: 30.Ba3!! Qxa3 31.Nh5+! gxh5 32.Qg5+ Kf8 33.Qxf6+ Kg8 34.e7
Side to move: White
Moves to show: 30.Ba3!! Qxa3 31.Nh5+! gxh5 32.Qg5+ Kf8 33.Qxf6+ Kg8 34.e7 (Stockfish: 30.Ba3 is clearly best, about +3.8 to +4.0, against about +2.6 for the next move, 30.h4; at move 34 Stockfish rates 34.Qf7+ as equally winning).

Text:
Deflection means forcing a defender to leave the square or line where it does its job. The usual weapon is a sacrifice or a threat that the defender must answer: it captures, or it is attacked and must move, and in doing so it abandons its post. Decoy (also called attraction) is the mirror image: instead of pulling a piece away from somewhere, you pull it to somewhere, onto a square where it will be mated, forked, skewered or blocked. The decoyed piece is very often the king. Russian authors (Neishtadt's "Improve Your Chess Tactics", Yusupov's "Build Up Your Chess 2" with separate chapters "Deflection" and "Decoying", Umnov's 1950 list of tactical ideas) keep the two apart; many English sources call both "deflection". The distinction helps you think: deflection asks "what is this piece guarding, and can I make it leave?"; decoy asks "which square would be a disaster for his king (or queen), and can I force it there?"

Botvinnik's move is the most famous deflection in chess history. Black's queen on e7 has two vital jobs: it blockades the passed e-pawn and it guards the f6 knight and the dark squares around the king. White's queen on e5 already attacks f6, and the e-pawn is one step from e7. 30.Ba3!! offers the bishop to the queen. If Black declines, the bishop takes the queen's squares away; if the queen leaves e7 the pawn runs. Capablanca took: 30...Qxa3. Now the queen is far away. 31.Nh5+! is a second sacrifice, a decoy of the g6 pawn: after 31...gxh5 the g-file is open and 32.Qg5+ drives the king from g7, the last defender of f6. 33.Qxf6+ and 34.e7 leave the pawn unstoppable. The game ended 34...Qc1+ 35.Kf2 Qc2+ 36.Kg3 Qd3+ 37.Kh4 Qe4+ 38.Kxh5 Qe2+ 39.Kh4 Qe4+ 40.g4 Qe1+ 41.Kh5, and Black resigned.

The classic decoy is Reti vs Tartakower, Vienna 1910 (Example 6): 9.Qd8+!! Kxd8 pulls the king onto d8, where 10.Bg5+ is a double check from the bishop and the rook on d1. The king did not leave a post; it was dragged into a trap. Recognising decoys means seeing a mating or forking pattern that would work "if only his king were on that square", and then asking what you can sacrifice on that very square.

Remember:
- Deflection: pull the guard AWAY from its job. Decoy (attraction): pull a piece TO a bad square, usually the king.
- Find the guard first: "which single piece is holding his position together?" Then attack it or offer it something it must take.
- A deflection must be forcing: a check, a capture, or a threat bigger than what the guard protects.
- For decoys, picture the mate or fork you want, then sacrifice on the square his king must step onto.
- Russian books separate deflection and decoy; many English books lump them. The idea matters, not the name.

**Part 4: Overloading**

Board: Bernstein vs Capablanca, Moscow 1914. Position after 29.Rxc3.
FEN: 3r2k1/p4ppp/1q6/8/8/2R1P3/P3QPPP/6K1 b - - 0 29
Solution: 29...Qb2!
Side to move: Black
Moves to show: 29...Qb2! and White resigned (30.Qxb2 Rd1#; 30.Qe1 Qxc3!; 30.Rc2 Qb1+ 31.Qf1 Qxc2; 30.Rc8 Qb1+ 31.Qf1 Qxf1+ 32.Kxf1 Rxc8). Stockfish: the only winning move, about +5.5.

Text:
A piece is overloaded when it has two defensive jobs at the same time and cannot do both. Overloading is not a move, it is a condition, a diagnosis. Yusupov's way of putting it is the clearest: "overloaded" is the diagnosis, the deflecting move is the weapon. You spot that one defender is doing two jobs, then you play a move that forces it to do one of them, and the other collapses.

Capablanca's move is the classic. White's queen on e2 has two jobs. First, it guards White's back rank: Black's rook on d8 threatens ...Rd1+ and only the queen covers d1 and e1. Second, the rook on c3 has no defender except the queen's ability to cover it from e1 or c2. 29...Qb2! attacks both the queen and the rook, and the Black queen is not even protected. Every capture or defence fails: 30.Qxb2 Rd1 is mate (the queen left the back rank); 30.Qe1 defends both d1 and c3, but 30...Qxc3! wins the rook anyway, because 31.Qxc3 Rd1+ forces mate; 30.Rc2 (moving the rook to defend the queen) runs into 30...Qb1+ 31.Qf1 Qxc2. Bernstein resigned at once.

How to find overloading in your games: count. For each important square or piece, count attackers and defenders, then check whether any defender appears in two of your counts. That defender is overloaded. The back rank is the most common second job: a rook or queen that defends both the back rank and something else is a standing invitation (see Example 16 and Checkpoint 4-A).

Sources classify this differently. Lichess puzzle themes have no separate overloading theme and file these puzzles under deflection. Farnsworth puts overloading (he says "overworked") under removing the guard. Chess.com's terms and Lakdawala's "Tactical Training" keep overloading as its own pattern. Umnov's 1950 list of six tactical ideas has no separate overloading category. All of them describe the same mechanism: one guard, two jobs, and a forcing move that makes it choose.

Remember:
- Overloaded = one defender, two jobs. It is the diagnosis; deflection is the usual weapon.
- Count attackers and defenders for each key target; a defender counted twice is overloaded.
- The back rank is the most common second job of a rook or queen.
- Attack the overloaded piece directly, or capture the first thing it guards and let it choose.
- Defence: give one of the two jobs to another piece (a second defender, or luft for your king) before the opponent strikes.

**Part 5: Windmill**

Board: Carlos Torre vs Emanuel Lasker, Moscow 1925. Position after 24...Qb5.
FEN: r3rnk1/pb3pp1/3pp2p/1q4BQ/1P1P4/4N1R1/P4PPP/4R1K1 w - - 4 25
Solution: 25.Bf6!! Qxh5 26.Rxg7+ Kh8 27.Rxf7+ Kg8 28.Rg7+ Kh8 29.Rxb7+ Kg8 30.Rg7+ Kh8 31.Rg5+ Kh7 32.Rxh5
Side to move: White
Moves to show: 25.Bf6!! Qxh5 26.Rxg7+ Kh8 27.Rxf7+ Kg8 28.Rg7+ Kh8 29.Rxb7+ Kg8 30.Rg7+ Kh8 31.Rg5+ Kh7 32.Rxh5 (25.Bf6 is the only winning move, about +4.9; later in the windmill Stockfish sometimes rates a different discovered check as equal, for example 27.Rg4+ or 29.Rg3+, which only shows that White has several ways to keep the machine turning).

Text:
A windmill (also called a seesaw; German "Zwickmühle") is a series of checks that alternate between a discovered check and a direct check. One piece, usually a rook, moves away with discovered check and grabs something; the king has only one square to go to; then the rook comes back with a direct check, the king returns, and the rook is free to grab again. The basic machine is a rook on the seventh rank and a bishop on the long diagonal (or another rook or bishop behind it), with the enemy king shuttling between g8 and h8.

Torre's position shows how the machine is built. White's queen on h5 is attacked by Black's queen on b5. Torre does not save his queen: 25.Bf6!! puts the bishop on the long diagonal and threatens Qxh6 and Rxg7+. Black's g7 pawn cannot take the bishop because it is pinned by the rook on g3 against the king on g8. Lasker took the queen: 25...Qxh5. Now the windmill starts. 26.Rxg7+ Kh8 (the only move) and the rook on g7 sits in front of the bishop. Every rook move along the seventh rank is now a discovered check from f6 to h8: 27.Rxf7+ Kg8 28.Rg7+ (direct check) Kh8 29.Rxb7+ (discovered check, collecting the bishop) Kg8 30.Rg7+ Kh8 31.Rg5+ (discovered check that also attacks the queen on h5) Kh7 32.Rxh5. White has given a queen and won back a queen, a bishop and two pawns. Torre won the game.

The defender's ways out are worth learning, because they tell you when a windmill will not work. The king needs a square that is not attacked after the discovered check (Lasker's king escaped to h7 only once the rook left the g-file). A piece that can capture the checking bishop or block the check stops it at once (that is why Black's knight on f8, not a rook, made Torre's windmill work: a rook on f8 could take the bishop on f6 once the f7 pawn was gone). And the order matters: collect everything you can on the seventh rank first, and cash in the big piece last, with the discovered check that attacks it.

History note: Edward Winter (chesshistory.com) traces the word "seesaw" to a note on a Bird vs Williams game of 1849. The famous "Adams vs Torre, New Orleans 1920" (with 18.Qg4!) is very probably not a genuine game, Winter concludes, so this topic uses Torre vs Lasker instead. Sources also disagree about White's 33rd move in Torre vs Lasker (33.Rh3 or 33.Rh4), so the line above stops at move 32.

Remember:
- Windmill = discovered check, direct check, discovered check again; each discovered check grabs material.
- The kernel: rook on the 7th plus bishop on the long diagonal (or a rook-bishop battery), king shuttling g8-h8.
- Check the escape squares and pieces: if the king can step out, or a piece can capture or block the bishop, the windmill stops.
- Collect the small things first, then cash in the big piece with the discovered check that attacks it.
- Pins help build it: in Torre's game the pinned g7 pawn could not capture the bishop.

---

### 2. Examples

**Part 1 examples: removing the defender**

Example 1 (capture the guard of a mating square). Teaching position (constructed, engine-checked).
FEN: r2q1rk1/ppp2ppp/5n2/6B1/8/3B3Q/PPP2PPP/R5K1 w - - 0 1
Solution: 1.Bxf6!
Side to move: White
What to notice: The knight on f6 has the most important job in Black's camp: it guards h7 against Qxh7 mate (queen h3 plus bishop d3). 1.Bxf6! removes it and at the same time attacks Black's queen on d8. Black cannot meet both threats: 1...gxf6 or 1...Qxf6 allow 2.Qxh7 mate, and after 1...h6 White takes the queen with 2.Bxd8 (Stockfish rates 2.Qf5 equally). Unique: 1.Bxf6 is about +5.6; the flashy 1.Bxh7+ Nxh7 2.Bxd8 only wins the queen for two bishops (about +3.7).

Example 2 (remove the guard with check). Teaching position (constructed, engine-checked).
FEN: r7/p4pkp/5np1/3q4/7B/8/P4PPP/3Q2K1 w - - 0 1
Solution: 1.Bxf6+! Kxf6 2.Qxd5
Side to move: White
What to notice: The queens face each other on the d-file and each is defended once: White's by nothing but its own threat, Black's by the knight on f6. If White plays 1.Qxd5? Nxd5 there is nothing. 1.Bxf6+! captures the guard with check, so Black has no time for ...Qxd1+; after 1...Kxf6 2.Qxd5 White is a queen up. The check is what makes it work. Unique: +5.2, every other move loses.

Example 3 (capture the guard of a key square, then deflect the next one). Source: Rotlewi vs Rubinstein, Lodz 1907. Position after 22.g3.
FEN: 2rr2k1/1b3ppp/pb2p3/1p2P3/1P2BPnq/P1N3P1/1B2Q2P/R4R1K b - - 0 22
Solution: 22...Rxc3!! 23.gxh4 Rd2!! 24.Qxd2 Bxe4+ 25.Qg2 Rh3!!
Side to move: Black
What to notice: Black's queen is attacked, but Rubinstein ignores it. White's bishop on e4 blocks the long diagonal to the White king on h1; it is defended by the knight on c3 and the queen on e2. 22...Rxc3!! removes the first guard (23.Bxc3 Bxe4+ 24.Qxe4 Qxh2 is mate). After 23.gxh4, 23...Rd2!! attacks the queen and deflects it from the e4 bishop (Part 3), 24.Qxd2 Bxe4+ 25.Qg2 Rh3!! and mate on h2 follows; White resigned. Unique: 22...Rxc3 about +5.9 for Black; 23...Rd2 is a forced mate.

Example 4 (chase the guard away with a pawn: undermining). Teaching position (constructed, engine-checked).
FEN: r1bq1rk1/pp2bppp/4pn2/8/3PP3/2NQ4/PPB2PPP/R1B2RK1 w - - 0 1
Solution: 1.e5! g6 2.exf6 Bxf6
Side to move: White
What to notice: White's queen on d3 and bishop on c2 form a battery aimed at h7, but the e4 pawn blocks it and the f6 knight guards h7. 1.e5! does two things: it opens the battery and it attacks the guard. The knight cannot stay (2.exf6) and cannot leave (Qxh7 mate). Black must weaken with 1...g6, and after 2.exf6 Bxf6 White is a piece for a pawn up. Unique: +5.4, the next move about +3.4.

Example 5 (remove the defender of the back-rank square). Source: Morphy vs Duke Karl of Brunswick and Count Isouard, Paris 1858. Position after 14...Qe6.
FEN: 4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 2 15
Solution: 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8#
Side to move: White
What to notice: The rook on d7 guards d8, the square where White wants to mate. 15.Bxd7+ captures it with check, so the f6 knight must recapture, and that knight becomes the last guard of d8, which 16.Qb8+!! deflects. Engine: 15.Bxd7+ is best (mate in 3); 15.Bxf6 also wins easily (about +6.1), but Morphy's move is the direct kill.

**Part 2 examples: interference**

Example 6 (interference with a mating threat, in a modern game). Source: Jakovenko vs Nepomniachtchi, Russian Team Championship 2011. Position after 30...Qe5.
FEN: 2B4k/4bQ1p/6p1/3rq3/p6P/8/5PP1/5RK1 w - - 1 31
Solution: 31.Be6!
Side to move: White
What to notice: Black's bishop on e7 is attacked by White's queen and defended by Black's queen along the e-file (e5-e6-e7). 31.Be6! lands on that file and cuts it. It also threatens 32.Qg8 mate (the bishop now covers g8 through f7 once the queen moves there) and attacks the rook on d5. Black cannot do everything: the game went 31...Rd8 32.Qxe7 Rb8 33.Rd1 and Black resigned. Chess.com's interference article (Pedro Pinhata) uses this game as its main example. Unique: +5.2; the next move is about equal.

Example 7 (knight interposes on the defender's diagonal). Teaching position (constructed, engine-checked).
FEN: r4rk1/pp3ppp/7B/8/6Q1/5N2/Pq3PPP/3R2K1 w - - 0 1
Solution: 1.Nd4!
Side to move: White
What to notice: Again White threatens Qxg7 mate, and the only defender is Black's queen on b2 along the long diagonal b2-c3-d4-e5-f6-g7. 1.Nd4! cuts it on d4. The knight is protected by the rook on d1, so 1...Qxd4 2.Rxd4 costs Black the queen. Black must block with 1...g6, and White wins at least the exchange (2.Bxf8; Stockfish prefers to keep the pressure first with 2.Qf4 and take on f8 later). No check this time, but the threat (mate) is big enough. Unique: about +4.5, next best +2.2.

Example 8 (a pawn interferes). Teaching position (constructed, engine-checked).
FEN: r2q1rk1/5ppp/7B/8/4P1Q1/5N2/Pb3PPP/4R1K1 w - - 0 1
Solution: 1.e5! g6 2.Bxf8
Side to move: White
What to notice: The same diagonal, a different intruder. Black's bishop on b2 guards g7. 1.e5! puts a pawn on e5. If 1...Bxe5, the bishop is still on the diagonal but 2.Rxe5 removes it (or 2.Nxe5), and g7 is defenceless again. So Black blocks with 1...g6 and loses the exchange to 2.Bxf8. Lesson: when the intruder is captured, the capturing piece can itself become the target of "removing the defender". Unique: about +2.4, everything else is worse by more than 3 pawns.

**Part 3 examples: deflection and decoy**

Example 9 (decoy of the king into a double check). Source: Reti vs Tartakower, Vienna 1910 (a casual game played with a clock; Edward Winter, chesshistory.com). Position after 8...Nxe4.
FEN: rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9
Solution: 9.Qd8+!! Kxd8 10.Bg5+ Kc7 11.Bd8#
Side to move: White
What to notice: Black has just won a knight and threatens White's d2 bishop. 9.Qd8+!! offers the queen on the one square where the Black king, once it captures, stands in line with both the rook on d1 and the bishop that is about to move. After 9...Kxd8 10.Bg5+ is a double check (bishop and rook), so the king must move: 10...Ke8 11.Rd8 mate or 10...Kc7 11.Bd8 mate. This is pure decoy: the king is pulled to a square, not away from one. Unique: mate in 3.

Example 10 (decoy of a knight onto a square where it will be captured with mate). Source: Anderssen vs Dufresne, Berlin 1852 (the "Evergreen Game"). Position after 19...Qxf3.
FEN: 1r2k1r1/pbppnp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3RR1K1 w - - 0 20
Solution: 20.Rxe7+! Nxe7 21.Qxd7+!! Kxd7 22.Bf5+ Ke8 23.Bd7+ Kf8 24.Bxe7#
Side to move: White
What to notice: Two decoys in a row. 20.Rxe7+! forces the c6 knight to e7 (20...Nxe7), where it will block its own king and be captured with mate. 21.Qxd7+!! decoys the king to d7, where 22.Bf5+ is a double check from bishop and rook. Note the earlier move 19.Rad1: Lasker called it one of the most subtle moves on record, and later analysis (Lipke) showed that 19...Rg4 instead of 19...Qxf3 gives Black drawing chances, as the Wikipedia article on the game records. Unique: 20.Rxe7+ about +3.2 and then mate in 4.

Example 11 (decoy of the king, then a second double check). Source: Anderssen vs Dufresne, Berlin 1852. Position after 20...Nxe7.
FEN: 1r2k1r1/pbppnp1p/1b3P2/8/Q7/B1PB1q2/P4PPP/3R2K1 w - - 0 21
Solution: 21.Qxd7+!! Kxd7 22.Bf5+ Ke8 23.Bd7+ Kf8 24.Bxe7#
Side to move: White
What to notice: 21.Qxd7+ is a double check from queen and rook: Black must move the king, and capturing is the only move. On d7 the king is on the d-file with White's rook and in line with the d3 bishop, so 22.Bf5+ is another double check. Every Black move is forced to the end. Unique: mate in 4.

Example 12 (decoy a rook onto the king's escape square: smothered mate). Teaching position, the classic "Philidor's legacy" pattern (constructed, engine-checked).
FEN: 4r2k/pp4pp/1q6/6N1/2Q5/8/PP3PPP/6K1 w - - 0 1
Solution: 1.Nf7+ Kg8 2.Nh6+ Kh8 3.Qg8+!! Rxg8 4.Nf7#
Side to move: White
What to notice: 2.Nh6+ is a double check (knight and queen on the a2-g8 diagonal), so the king must go back to h8. Then 3.Qg8+!! decoys the rook onto g8, the king's only flight square, and the knight mates on f7 because the king is now smothered by its own pieces. Unique: mate in 4; every other first move loses, because Black is threatening ...Qxb2 and ...Qxf2+.

Example 13 (deflection of the queen from the defence of a bishop). Source: Rotlewi vs Rubinstein, Lodz 1907. Position after 23.gxh4.
FEN: 3r2k1/1b3ppp/pb2p3/1p2P3/1P2BPnP/P1r5/1B2Q2P/R4R1K b - - 0 23
Solution: 23...Rd2!! 24.Qxd2 Bxe4+ 25.Qg2 Rh3!!
Side to move: Black
What to notice: White's queen guards the e4 bishop, which blocks the long diagonal to the king. 23...Rd2!! attacks the queen, and every answer fails: 24.Qxd2 deflects the queen from e4, 24...Bxe4+ 25.Qg2 Rh3!! and ...Rxh2 mate cannot be stopped. Compare Example 3: first a capture removed one defender (the c3 knight), now a deflection removes the other. Unique: forced mate.

**Part 4 examples: overloading**

Example 14 (a queen guarding the back rank and a bishop). Teaching position (constructed, engine-checked).
FEN: 3q2k1/p4ppp/8/8/7b/r7/P4QPP/2R1R1K1 w - - 0 1
Solution: 1.Qxh4!
Side to move: White
What to notice: Black's queen on d8 has two jobs: it guards e8 against Re8 mate and it defends the bishop on h4 along the diagonal d8-h4. 1.Qxh4! takes the bishop, and 1...Qxh4 allows 2.Re8 mate. Black stays a piece down. Unique: about +5.4, the next best +3.3.

Example 15 (a knight guarding a mating square and a piece). Teaching position (constructed, engine-checked).
FEN: 5rk1/pp1b1ppp/5n2/q7/8/2N4Q/PP3PPP/1B1R2K1 w - - 0 1
Solution: 1.Rxd7!
Side to move: White
What to notice: The knight on f6 guards h7 (against Qxh7 mate, queen h3 plus bishop b1) and the bishop on d7. One knight, two jobs. 1.Rxd7! takes the bishop: 1...Nxd7 2.Qxh7 is mate. Unique: about +4.8; 1.Bxh7+ only about +1.8.

Example 16 (a rook guarding a bishop and the back rank). Teaching position (constructed, engine-checked).
FEN: 3r2k1/pp3ppp/3b4/2p5/1p6/8/P4PPP/3RR1K1 w - - 0 1
Solution: 1.Rxd6!
Side to move: White
What to notice: Black's rook on d8 defends the bishop on d6 and the back rank (e8). 1.Rxd6! Rxd6 2.Re8 is mate, so Black must leave White a piece up. Unique: about +4.2; anything else is worse than equal for White.

Example 17 (every defender already has a job). Source: Levitsky vs Marshall, Breslau 1912. Position after 23.Rc5.
FEN: 5rk1/pp4pp/4p3/2R3Q1/3n4/2q4r/P1P2PPP/5RK1 b - - 1 23
Solution: 23...Qg3!!
Side to move: Black
What to notice: The queen goes to a square where three White units can take it, and every capture abandons a job. 24.hxg3 Ne2 is mate (the h2 pawn was shielding h1 and h2 from the rook on h3; once it captures, the king has no square). 24.fxg3 Ne2+ 25.Kh1 Rxf1 is mate (the f2 pawn was shielding the f1 rook from Black's rook on f8). 24.Qxg3 Ne2+ 25.Kh1 Nxg3+ 26.Kg1 Nxf1 and Black is a piece up. White resigned at once; the story that spectators showered the board with gold coins is a legend. Engine note: 23...Qg3 is best (about +5.4), but 23...Qa3 and 23...Qb4 are almost as strong (about +5.1), so this is the most beautiful win, not the only one.

**Part 5 examples: windmill**

Example 18 (the basic machine). Teaching position (constructed, engine-checked).
FEN: r4nk1/pbp2pp1/1p1p1B1p/3q4/8/6R1/PP3PPP/6K1 w - - 0 1
Solution: 1.Rxg7+ Kh8 2.Rxf7+ Kg8 3.Rg7+ Kh8 4.Rxc7+ Kg8 5.Rg7+ Kh8 6.Rxb7+ Kg8 7.Rg7+ Kh8 8.Rxa7+ Kg8 9.Rg7+ Kh8 10.Rg5+ Kh7 11.Rxd5
Side to move: White
What to notice: White is a queen and a rook down, but has the kernel: rook on the g-file, bishop on f6, and a Black knight (not a rook) on f8 blocking the king's escape. 1.Rxg7+ (the rook simply captures the g7 pawn with check) Kh8 and then every rook move along the seventh rank is a discovered check. The rook collects f7, c7, b7 and a7, then 10.Rg5+ discovers check while attacking the queen on d5, and 11.Rxd5. Engine: +4.5 at move 1 (unique); during the windmill Stockfish often rates another discovered check as equal (for example 8.Rg4+), which is normal: several rook moves keep the machine turning.

Example 19 (the windmill in motion). Source: Carlos Torre vs Emanuel Lasker, Moscow 1925. Position after 26...Kh8.
FEN: r3rn1k/pb3pR1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 w - - 1 27
Solution: 27.Rxf7+ Kg8 28.Rg7+ Kh8 29.Rxb7+ Kg8 30.Rg7+ Kh8 31.Rg5+ Kh7 32.Rxh5
Side to move: White
What to notice: The pattern of Example 18 in a real game. Black's knight on f8 blocks f8, and Black's h6 pawn gives the king the h7 square only when White's rook leaves the g-file, which White does on purpose at move 31 with a discovered check that attacks the queen. Engine: 27.Rxf7+ is winning (about +5); Stockfish rates other discovered checks along the g-file about the same. Torre's order collects material first.

Example 20 (cashing in). Source: Torre vs Lasker, Moscow 1925. Position after 30...Kh8.
FEN: r3rn1k/p5R1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 w - - 3 31
Solution: 31.Rg5+ Kh7 32.Rxh5
Side to move: White
What to notice: There is nothing left on the seventh rank worth taking except a7, so Torre chooses the discovered check that also attacks the queen. Engine: another discovered check along the seventh rank (for example 31.Rd7+) is rated the same; both win. The point is the order: small material first, the big piece last.

Example 21 (a windmill with knight and bishop). Source: Donald Byrne vs Robert Fischer, Rosenwald Memorial, New York 1956 ("The Game of the Century"). Position after 17.Kf1.
FEN: r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17
Solution: 17...Be6!! 18.Bxb6 Bxc4+
Side to move: Black
What to notice: Fischer leaves his queen en prise. After 18.Bxb6 Bxc4+ the White king on f1 is in a seesaw: the knight checks directly from e2, then moves away with a discovered check from the c4 bishop, grabbing material each time: 19.Kg1 Ne2+ 20.Kf1 Nxd4+ 21.Kg1 Ne2+ 22.Kf1 Nc3+ 23.Kg1 axb6, and Black has two bishops and a pawn for the queen, while White's rook on d1 is still attacked by the c3 knight (Fischer won it soon after). It is the same alternating-check engine as the rook windmill, built with a knight and a bishop. Unique: 17...Be6 is the only good move (+2.1); later in the sequence Stockfish rates other knight checks equal.

---

### 3. Notes

**A. The common root: every one of these tactics attacks a defence**
- Before looking for your own moves, make the job list: for each enemy piece, what does it guard? Which squares near his king are guarded only once? Which pieces are loose (not guarded at all)?
- Then ask the five questions of this topic: Can I capture or chase the guard (removing the defender)? Can I put a piece on its line (interference)? Can I force it away, or force his king onto a bad square (deflection, decoy)? Does one guard have two jobs (overloading)? Do I have a rook and bishop lined up against his king (windmill)?
- Dan Heisman (Novice Nook, ChessCafe) calls loose pieces, unprotected squares next to the king and overworked defenders the "seeds of tactical destruction", and quotes the phrase "LPDO: loose pieces drop off" (usually credited to John Nunn). Advanced tactics grow from those seeds.
- Farnsworth (chesstactics.org) teaches four ways to remove a guard: capture it, attack it so it must move, distract or overwork it, and interfere with it. That single heading covers Parts 1-4 of this topic. Chess.com terms (Pedro Pinhata) and Lakdawala's "Tactical Training" (with a separate Windmill chapter) keep each pattern separate. Neishtadt's "Improve Your Chess Tactics" (New in Chess) has separate chapters on Deflection, Decoying, Eliminating Defenders, and Interference and Shutting-off. The names differ; the mechanism is the same.
- Sources: Farnsworth, chesstactics.org: https://www.chesstactics.org ; Neishtadt sample chapters: https://www.newinchess.com/media/wysiwyg/product_pdf/949.pdf ; Lichess puzzle themes: https://lichess.org/training/themes ; chess.com "38 chess tactics" article and Terms pages (Pedro Pinhata), including https://www.chess.com/terms/interference-chess

**B. Removing the defender**
- Definition: capture, chase away or undermine the piece that guards a piece or a square, so that the guarded thing falls. Wikipedia's article "Undermining (chess)" treats "removal of the guard" and "undermining" as names for the same tactic.
- How to spot it: a piece or mating square that is guarded exactly once; that guard is capturable, attackable by a pawn, or itself defended only once.
- Trigger questions coaches teach: "What does this piece guard?" (ECF Chess Skills "guard" worksheet, englishchess.org.uk; ChessKid, Prescott, "Many Ways to Remove the Guard"); "If this piece disappeared, what would I win?"; "Can I capture it with check?"
- Typical patterns: Bxf6 against the knight that guards h7 (Examples 1 and 4); capturing a guard with check so there is no counter-attack (Example 2); exchange sacrifices that remove a key minor piece (Morphy's 13.Rxd7, Rubinstein's 22...Rxc3).
- Common mistakes: trading the guard when the opponent can recapture with another defender (count defenders first); removing the guard but forgetting his in-between check (in Example 2, 1.Qxd5? fails, 1.Bxf6+! works); stopping the calculation one move too early.
- Defence: keep two defenders on key squares, especially h7/h2 and the back rank; do not let a single minor piece be the only guard of your king; when your guard is attacked, look for a counter-threat before you move it.
- Sources: Wikipedia "Undermining (chess)": https://en.wikipedia.org/wiki/Undermining_(chess) ; ChessKid (Prescott), "Many Ways to Remove the Guard"; English Chess Federation Chess Skills worksheets: https://www.englishchess.org.uk ; Yusupov, "Boost Your Chess 2", chapter "Removing the defence"; Neishtadt, chapter "Eliminating Defenders" (PDF above).

**C. Interference**
- Definition: placing a piece on the line between a long-range defender and the piece or square it defends (Wikipedia: "the line between an attacked piece and its defender is interrupted"; the Oxford Companion definition quoted there: to place a man so that a line-piece on one side of it cannot attack squares on the other side).
- It works only against queens, rooks and bishops, because only they defend along lines.
- How to spot it: a mating square or loose piece that is guarded only from far away, along one line. Find the squares on that line and ask whether any of your pieces can reach one of them with check, with a big threat, or protected.
- The key test (Farnsworth): if the defender can capture the intruder and still guard the square, it fails. It succeeds when the intruder gives check, when it is protected and the defender is worth more than it (1.Nf6+ Qxf6 2.Rxf6), when the capturing piece can itself be removed (Example 8), or when the natural capturing piece is pinned (1...gxf6 was illegal in the Part 2 board).
- Forms: interference on a diagonal (the common club case), on a file (Jakovenko's 31.Be6 on the e-file), on a rank; the Novotny (a sacrifice on the crossing square of an enemy rook and bishop, so that each capture blocks the other piece) and the Grimshaw (the same crossing between two pieces of the same side). Wikipedia's Interference article gives a Novotny-type example, 1.Nd5, where 1...Bxd5 is met by 2.Rxd8, 1...R8xd5 by 2.Rh8 mate, and 1...R2xd5 by 2.a8=Q: every capture blocks a different defensive line. Speelman (ChessBase) notes that many "Novotny" examples in games are really deflections, and that such cases are rare in practical play; GM Serper's chess.com article calls interference a rare tactic for the same reason.
- Common mistakes: interposing a piece that is simply captured; forgetting that the defender can move along the same line; forgetting a second defender.
- Defence: give important squares a second, short-range guard (a knight or the king), so that cutting one line is not enough.
- Sources: Wikipedia "Interference (chess)": https://en.wikipedia.org/wiki/Interference_(chess) ; Wikipedia "Novotny" and "Grimshaw" articles; J. Speelman, "Patterns of interference" (ChessBase): https://en.chessbase.com/post/speelman-agony-183 ; GM Serper's chess.com article on interference; Pedro Pinhata, chess.com "Interference": https://www.chess.com/terms/interference-chess ; Jakovenko vs Nepomniachtchi game score: https://audiblechess.com/podcast/dmitry-jakovenko-vs-ian-nepomniachtchi-russian-team-championship-2011-04-20 ; Edward Winter, Chess Notes (chesshistory.com), on the definitions of Novotny and Plachutta interference; Yusupov, "Boost Your Chess 2", chapter "Line blocking"; Neishtadt, chapter "Interference and Shutting-off".

**D. Deflection and decoy (attraction)**
- Deflection: a defender is forced away from the square or line where it does its job (Botvinnik's 30.Ba3, Morphy's 16.Qb8+, Rubinstein's 23...Rd2).
- Decoy or attraction: a piece is forced onto a square where it will be mated, forked, skewered or will block its own king (Reti's 9.Qd8+, Anderssen's 20.Rxe7+ and 21.Qxd7+, Philidor's legacy 3.Qg8+).
- The Russian school separates them (Neishtadt: chapters "Deflection" and "Decoying"; Yusupov, "Build Up Your Chess 2": chapters "Deflection" and "Decoying"; Umnov's 1950 six tactical ideas). Lichess has separate puzzle themes "Deflection" and "Attraction". Many English sources and Wikipedia's articles "Deflection (chess)" and "Decoy (chess)" overlap: one game can contain both (Botvinnik's 30.Ba3 deflects the queen, 31.Nh5+ decoys the g6 pawn).
- How to spot a deflection: find a single guard of something important; look for checks, captures or threats that the guard must answer, especially a sacrifice on a square the guard covers.
- How to spot a decoy: picture the mate or fork you would have if his king (or queen) stood on a particular square, then look for a sacrifice on that square (Reti: Bg5 would be a double check with the king on d8).
- Common mistakes: playing a deflection that the opponent can decline (it must be forcing); deflecting the guard while a second guard remains; forgetting that the decoyed king may be able to escape on the next move.
- Defence: avoid having one piece as the only guard of your back rank or of a key square; keep luft; do not leave your king on a line with the opponent's rook and a bishop that can give double check (Reti's opponent had his king and queen in the open d-file).
- Sources: Wikipedia "Deflection (chess)": https://en.wikipedia.org/wiki/Deflection_(chess) ; Wikipedia "Decoy (chess)": https://en.wikipedia.org/wiki/Decoy_(chess) ; Evergreen Game (Wikipedia, with Lasker's and Lipke's comments): https://en.wikipedia.org/wiki/Evergreen_Game ; Reti vs Tartakower, score and history: https://www.chesshistory.com/winter/extra/retitartakower.html ; chess.com Terms, "Deflection" (Pedro Pinhata).

**E. Overloading**
- Definition: one defender has two (or more) defensive duties and cannot meet both. Yusupov: the overload is the diagnosis, the deflecting sacrifice or attack is the weapon.
- How to spot it: for each key target (back rank, h7, a loose piece), count attackers and defenders; a defender that appears in two counts is overloaded. Rooks and queens guarding the back rank are the usual victims (Bernstein vs Capablanca; Examples 14 and 16).
- Weapons: capture the first thing it guards and let it choose (Example 14, 1.Qxh4); attack it with a piece it cannot take without dropping its other job (29...Qb2); offer a piece on a square it must take (Marshall's 23...Qg3).
- Where sources differ: chess.com (Pinhata) and Lakdawala treat overloading as its own tactic; Lichess merges it into deflection; Farnsworth puts it under removing the guard ("overworked"); Umnov's 1950 list has no separate overloading category. Teach the idea under its own name, because "one guard, two jobs" is the clearest question a club player can ask.
- Common mistakes: seeing the overload but playing the wrong move first (in Example 16, 1.Re8+? Rxe8 just trades and gives the chance away); attacking the overloaded piece with something it can capture for free; forgetting the opponent's checks after your sacrifice.
- Defence: relieve the overloaded piece before the opponent hits it: give luft (h3 or g3), add a second defender, or trade the attacker.
- Sources: Wikipedia "Overloading (chess)": https://en.wikipedia.org/wiki/Overloading_(chess) ; chess.com Terms, "Overloading" (Pedro Pinhata); Dana Mackenzie's blog on Bernstein vs Capablanca; Lichess puzzle themes (link above).

**F. Windmill (seesaw, Zwickmuehle)**
- Definition: alternating discovered checks and direct checks that let one piece, usually a rook, capture material on every discovered check.
- Kernel: rook on the 7th rank (or on the g-file) plus a bishop on the long diagonal, or a rook-bishop battery; the enemy king shuttles between two squares (g8 and h8).
- Conditions: the king must have no escape square after the discovered check, and no enemy piece may capture or block the checking piece. In Torre vs Lasker Black's knight on f8 closed the f8 square but could not capture the f6 bishop; a rook on f8 could have (see Part 5).
- Building it: pins help (Torre's Rg3 pinned g7 so the pawn could not take the bishop on f6); queen sacrifices are common (Torre gave his queen, Fischer gave his).
- Technique: collect the small material first, then take the big piece with the discovered check that attacks it; count at the end, because the opponent may have collected material too.
- History: Edward Winter (chesshistory.com) traces "seesaw" to a note on Bird vs Williams, 1849, and concludes that the famous Adams vs Torre, New Orleans 1920 (with 18.Qg4) is probably not a genuine game; in that position Stockfish gives White only about +0.4 and Black could deviate, so it is not used as a puzzle here. Sources disagree about White's 33rd move in Torre vs Lasker (33.Rh3 or 33.Rh4).
- Sources: Farnsworth, chesstactics.org (windmill lesson); Wikipedia "Windmill (chess)": https://en.wikipedia.org/wiki/Windmill_(chess) ; ChessKid, "Torre's Windmill Attack"; chess.com Terms, "Windmill" (Pedro Pinhata); Lakdawala, "Tactical Training", chapter on the windmill.

**G. How to train these patterns**
- Solve themed sets first (Lichess themes "Capture the defender", "Interference", "Deflection", "Attraction"), then mixed sets, because in a game nobody tells you which theme it is.
- Lakdawala's advice in "Tactical Training": re-solve the same puzzles after about a month; recognition comes from repetition.
- Replay the model games of this topic (Morphy 1858, Rotlewi vs Rubinstein 1907, Levitsky vs Marshall 1912, Bernstein vs Capablanca 1914, Torre vs Lasker 1925, Botvinnik vs Capablanca 1938, Byrne vs Fischer 1956) until you can play them from memory. Strong coaches (for example in Saint Louis Chess Club lectures and GM speedrun commentary) constantly refer back to such games because the patterns repeat.
- In your own games, every time a piece of yours defends something, ask "what else does it defend?". If the answer is "two things", fix it before your opponent notices.

**H. Coach tips for players rated 900-1400**
- Say the job list aloud for the three most important enemy pieces before every candidate move.
- Forcing moves first: checks, captures, threats. Every tactic in this topic starts with one of them.
- When a sacrifice "almost" works, ask which single defender spoils it, and then look for a way to remove, block, deflect or overload that defender.
- Defend the same way: never leave one piece with two jobs, and give your king luft before the back rank becomes the second job.

---

### 4. Practice

Graded from easier to harder. Each answer was checked with Stockfish 16; where another move is equally good it is listed.

P1 (easy, finish the decoy). Reti vs Tartakower, Vienna 1910, after 9...Kxd8.
FEN: rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10
Solution: 10.Bg5+ Kc7 11.Bd8#
Side to move: White
Explanation: The king was decoyed to d8. 10.Bg5+ is a double check (bishop and rook on d1), so the king must move: 10...Ke8 11.Rd8# or 10...Kc7 11.Bd8#. Unique: mate in 2.

P2 (easy, remove the guard with check). Teaching position.
FEN: 7r/pkp4p/1pn5/4q3/B7/8/PPP4P/1K2Q3 w - - 0 1
Solution: 1.Bxc6+ Kxc6 2.Qxe5
Side to move: White
Explanation: The c6 knight is the only guard of Black's queen on e5. Capture it with check, then take the queen: 1.Bxc6+ Kxc6 2.Qxe5. 1.Qxe5? Nxe5 wins nothing. Unique (+5.1).

P3 (easy, overloaded rook). Teaching position.
FEN: 3rr1k1/p4ppp/8/1P6/2P5/3B4/PP3PPP/3R2K1 b - - 0 1
Solution: 1...Rxd3
Side to move: Black
Explanation: White's rook on d1 guards both the bishop on d3 and the back rank. 1...Rxd3! and 2.Rxd3 Re1 is mate, so White stays a piece down. Unique (about +4.5 for Black; any other move leaves White better).

P4 (easy, double check finish). Anderssen vs Dufresne, Berlin 1852, after 21...Kxd7.
FEN: 1r4r1/pbpknp1p/1b3P2/8/8/B1PB1q2/P4PPP/3R2K1 w - - 0 22
Solution: 22.Bf5+ Ke8 23.Bd7+ Kf8 24.Bxe7#
Side to move: White
Explanation: 22.Bf5+ is a double check (bishop and rook), 23.Bd7+ another check, and 24.Bxe7 mates (22...Kc6 23.Bd7#). Unique: mate in 3.

P5 (easy-medium, overloaded queen). Analysis position from Bernstein vs Capablanca, Moscow 1914: after 29...Qb2, suppose White defends with 30.Qc2.
FEN: 3r2k1/p4ppp/8/8/8/2R1P3/PqQ2PPP/6K1 b - - 2 30
Solution: 30...Qa1+ 31.Qc1 Rd1+ 32.Qxd1 Qxd1#
Side to move: Black
Explanation: White's queen now guards the rook but no longer the back rank. 30...Qa1+! forces 31.Qc1 (31.Rc1 Rd1+ is the same), 31...Rd1+ and mate. Engine: mate in 3; 30...Qxc2 also wins but slowly.

P6 (medium, pawn interference). Teaching position.
FEN: 1kr1q2r/ppp5/B7/8/1Q1P4/2N5/PPP3bP/1K1R4 w - - 0 1
Solution: 1.d5 b6 2.Bxc8
Side to move: White
Explanation: White threatens Qxb7 mate (queen b4, bishop a6). The only guard of b7 is Black's bishop on g2 along the long diagonal g2-f3-e4-d5-c6-b7. 1.d5! cuts it. If 1...Bxd5 2.Nxd5 (or 2.Rxd5) and b7 falls. Black must play 1...b6 and loses the exchange to 2.Bxc8. Unique (about +2; everything else is about equal or worse).

P7 (medium, keep the pin going). Morphy vs Brunswick and Isouard, Paris 1858, after 13...Rxd7.
FEN: 4kb1r/p2rqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2K4R w k - 0 14
Solution: 14.Rd1
Side to move: White
Explanation: After removing the d7 knight, Morphy brings the last piece to the d-file. The rook on d7 is pinned and attacked twice; Black's defenders of d7 will be removed next (15.Bxd7+). Unique (+6.1); quiet moves let Black untangle.

P8 (medium, decoy of a pawn and the king). Botvinnik vs Capablanca, AVRO 1938, after 31...gxh5.
FEN: 8/p5kp/1p2Pn2/3pQ2p/2pP4/qnP5/6PP/6K1 w - - 0 32
Solution: 32.Qg5+ Kf8 33.Qxf6+ Kg8
Side to move: White
Explanation: The g-file is open because the pawn was decoyed to h5. 32.Qg5+ drives the king off g7, its last guard of f6, and 33.Qxf6+ wins the knight with check. Unique (+5.7); everything else loses.

P9 (medium, an overloaded pawn). Levitsky vs Marshall, Breslau 1912, after 22.Qg5.
FEN: 5rk1/pp4pp/4p2r/4R1Q1/3n4/2q4B/P1P2PPP/5RK1 b - - 6 22
Solution: 22...Rxh3
Side to move: Black
Explanation: White's g2 pawn guards both h3 and f3. 22...Rxh3! takes the bishop; if 23.gxh3 Nf3+ forks king and queen. Marshall's game went 23.Rc5 Qg3!! (Example 17). Engine: 22...Rxh3 is best (+5.0); 22...Rg6 is close (+4.7).

P10 (medium, run the windmill). Torre vs Lasker, Moscow 1925, after 28...Kh8.
FEN: r3rn1k/pb4R1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 w - - 3 29
Solution: 29.Rxb7+
Side to move: White
Explanation: A discovered check that wins the bishop. Engine: Stockfish sometimes rates another discovered check (29.Rg6+ or 29.Rf7+) slightly higher (about +5.1 to +5.2 against +5.0), because the windmill keeps turning anyway, but Torre's capture is the natural windmill move and wins easily.

P11 (medium-hard, the windmill from Black's side). Teaching position.
FEN: 6k1/pp3ppp/6r1/8/3Q4/1P1P1b1P/PBP2PP1/R4NK1 b - - 0 1
Solution: 1...Rxg2+ 2.Kh1 Rxf2+ 3.Kg1 Rg2+ 4.Kh1 Rxc2+ 5.Kg1 Rg2+ 6.Kh1 Rxb2+ 7.Kg1 Rg2+ 8.Kh1 Rxa2+ 9.Kg1 Rg2+ 10.Kh1 Rg4+ 11.Kh2 Rxd4
Side to move: Black
Explanation: Rook on the g-file, bishop on f3 aiming at h1, White king shuttling g1-h1. Collect every pawn and the bishop on b2, then 10...Rg4+ discovers check and attacks the queen on d4. Engine: +4.7 at move 1 (unique); some later rook checks are interchangeable.

P12 (medium-hard, the seesaw continues). Byrne vs Fischer, New York 1956, after 20.Kf1.
FEN: r3r1k1/pp3pbp/1Bp3p1/8/2bP4/Q4N2/P3nPPP/3R1K1R b - - 3 20
Solution: 20...Nxd4+ 21.Kg1 Ne2+ 22.Kf1 Nc3+ 23.Kg1 axb6
Side to move: Black
Explanation: The knight's discovered check from the c4 bishop grabs the d4 pawn, a direct check brings the king back, and a final discovered check lands on c3 attacking the rook on d1 before Black takes the b6 bishop. Engine: 20...Nxd4+ (about +5.7), 20...Nc3+ and 20...Nf4+ are all practically equal; Fischer's order also collects the d4 pawn.

P13 (hard, remove, deflect, mate). Rotlewi vs Rubinstein, Lodz 1907, after 24.Qxd2.
FEN: 6k1/1b3ppp/pb2p3/1p2P3/1P2BPnP/P1r5/1B1Q3P/R4R1K b - - 0 24
Solution: 24...Bxe4+ 25.Qg2 Rh3
Side to move: Black
Explanation: The queen has been deflected from e4. 24...Bxe4+ 25.Qg2 Rh3!! and ...Rxh2 mate cannot be stopped (26.Qxe4 Rxh2#). Unique: forced mate. Note: at move 25 Stockfish finds 25...Rc2 also mates, a little more slowly.

P14 (hard, decoy before the double check). Anderssen vs Dufresne, Berlin 1852: the same position as Example 10. Try to solve it without looking: why must the rook capture on e7 before the queen sacrifice?
FEN: 1r2k1r1/pbppnp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3RR1K1 w - - 0 20
Solution: 20.Rxe7+ Nxe7 21.Qxd7+ Kxd7 22.Bf5+
Side to move: White
Explanation: Without 20.Rxe7+, the queen sacrifice on d7 does not mate, because the c6 knight could later block or recapture. The rook capture decoys that knight to e7, where it blocks e7 for its own king and becomes the final target (24.Bxe7#). Unique (+3.2 and then mate).

---

### 5. Checkpoint (test)

**Checkpoint 1: Removing the defender**

Q1. White's bishop can capture a knight on f6. When is Bxf6 a "removing the defender" tactic rather than an ordinary trade?
A) When bishops are worth less than knights
B) When the f6 knight had a job (for example guarding h7 or a piece) that cannot be taken over after the recapture
C) Whenever the knight is pinned
D) Only when Bxf6 is check
Answer: B
Why: Removing the defender is about the job, not the material. If the recapturing piece cannot guard what the knight guarded (h7 in Example 1), the capture wins something. D is a bonus, not the condition.

Q2. Before you search for captures, the first question coaches teach for this tactic is:
A) "Which of my pieces is worth the most?"
B) "What does each enemy piece guard?"
C) "Can I castle?"
D) "Which side has more space?"
Answer: B
Why: The job list (ECF Chess Skills, ChessKid "Many Ways to Remove the Guard", Heisman's "seeds of tactical destruction") shows you which piece is the guard; only then is a capture of it a tactic.

Q3. In Example 2 (queens facing each other on the d-file, Black's queen guarded only by the f6 knight), why is 1.Bxf6+ correct and 1.Qxd5 wrong?
A) 1.Qxd5 is illegal
B) 1.Qxd5 Nxd5 just trades queens; 1.Bxf6+ removes the guard with check, so Black has no time for ...Qxd1+
C) Bishops should always be traded for knights
D) 1.Bxf6+ wins a pawn
Answer: B
Why: Capturing the guard with check is an in-between move that leaves the opponent's counter-capture with no time. Without the check, Black would answer the threat with his own capture.

Q4. Morphy played 13.Rxd7, giving a rook for a knight. What did he gain?
A) A safer king
B) He removed a defender and brought his second rook to the d-file with the pin still on, so the next d7 piece was pinned and attacked again
C) A passed pawn
D) Nothing; it was a mistake that worked
Answer: B
Why: After 13...Rxd7 14.Rd1 the rook on d7 is pinned and attacked twice; Morphy then removes it (15.Bxd7+) and deflects the last guard (16.Qb8+). The exchange bought time and a pin.

Q5. White's pawn on e4 can advance to e5, attacking a Black knight on f6 that guards h7 against a queen and bishop battery. What is this called, and what makes it strong?
A) A pawn fork; it attacks two pieces
B) Chasing away (undermining) the defender; the knight cannot stay (it would be captured) and cannot leave (mate on h7)
C) An interference; it blocks a line
D) A zwischenzug; it ignores a threat
Answer: B
Why: The pawn attacks the guard, which must abandon its post or be taken. In Example 4, e5 also opened the battery's diagonal, a double purpose that makes the push decisive.

Position 1-A. Teaching position. Find the capture that removes the guard of Black's back rank.
FEN: 6k1/pp3ppp/2n5/1B2r2q/8/8/PPQ2PPP/3R2K1 w - - 0 1
Solution: 1.Bxc6
Side to move: White
Explanation: The knight on c6 guards d8, the square where Rd8+ would mate (Black's rook could only block on e8). 1.Bxc6! If 1...bxc6 2.Rd8+ Re8 3.Rxe8#. If 1...Qxd1+ 2.Qxd1 White is a piece up and still threatens Qd8+. Unique (+5.0); nothing else gives White an advantage.

Position 1-B. Teaching position. Black to move. Which capture removes the only guard of h2?
FEN: 6k1/ppp2ppp/3b4/7q/6b1/5N2/PPQ2PPP/R4RK1 b - - 0 1
Solution: 1...Bxf3
Side to move: Black
Explanation: Black's queen and bishop aim at h2, guarded only by the f3 knight. 1...Bxf3! and 2.gxf3 Qxh2 is mate (the king has no square: f1 is blocked by White's own rook). White's best is 2.Qxh7+ Kxh7, but Black then mates in a few moves. Unique: forced mate.

**Checkpoint 2: Interference**

Q1. Which piece can never be the victim of interference?
A) A rook
B) A bishop
C) A knight
D) A queen
Answer: C
Why: Interference cuts a line. Knights (and pawns and kings) do not defend along lines, so nothing can be placed "between" a knight and what it guards.

Q2. Farnsworth warns that interference usually works only with a check or a big threat. Why?
A) Because it is against the rules otherwise
B) Without force, the defender can capture the intruder (often staying on the same line) or the opponent can bring another defender
C) Because interference always loses material
D) Because only queens can interfere
Answer: B
Why: The intruder sits on the defender's line, so the defender can usually take it and keep guarding. Check or a bigger threat removes that time; protection makes the capture cost too much.

Q3. In the Part 2 lesson board (1.Nf6+ against a queen on c3 guarding g7), why can Black not answer 1...gxf6?
A) The pawn has already moved
B) The g7 pawn is pinned against the king by White's queen on g4
C) f6 is defended by the bishop
D) Pawns cannot capture knights
Answer: B
Why: Interference becomes much stronger when the natural capturer is pinned. After 1...gxf6 the g-file would be open to the king, so the move is illegal.

Q4. You put a protected rook on d4, on the diagonal between Black's queen on b2 and g7. Black captures it with the queen: ...Qxd4. When is this still good for you?
A) Never; the queen still guards g7 from d4
B) When you can recapture on d4 and win the queen for the rook, or when the queen on d4 can be removed
C) Only if it is check
D) Only in the endgame
Answer: B
Why: A capture on the line keeps the guard, so interference must make that capture expensive: you win the queen for a rook or minor piece (Example 7: 1.Nd4 Qxd4 2.Rxd4).

Q5. What is a Novotny?
A) A pawn promotion with check
B) A sacrifice on the square where an enemy rook's line and an enemy bishop's line cross, so that whichever captures blocks the other
C) Any knight fork
D) A queen sacrifice on the back rank
Answer: B
Why: Each capture interferes with the other defender (Wikipedia "Novotny"; Speelman notes many game examples are really deflections). It is common in composed problems and rare in games.

Position 2-A. Teaching position. White wants to promote the e7 pawn, but Black's rook on a8 guards e8. Find the interference.
FEN: r7/1p2Ppkp/6p1/8/8/1q6/5PPP/2QR2K1 w - - 0 1
Solution: 1.Rd8
Side to move: White
Explanation: 1.Rd8! cuts the a8 rook's line along the eighth rank and threatens e8=Q. Black cannot take: 1...Rxd8 2.exd8=Q, because the pawn on e7 protects d8. Black's best try 1...Qa4 (to cover e8 from the side) still loses material. Unique (+4.6); other moves are about equal.

Position 2-B. Teaching position. Black to move. White's queen on b7 is the only guard of g2 against ...Qxg2 mate. Cut the line.
FEN: 3r2k1/pQ3ppp/5n2/6q1/8/7b/PP3PPP/R4RK1 b - - 0 1
Solution: 1...Nd5
Side to move: Black
Explanation: The long diagonal b7-c6-d5-e4-f3-g2 is the queen's line. 1...Nd5! cuts it, and the knight is protected by the rook on d8, so 2.Qxd5 Rxd5 costs White the queen. White must play 2.g3 and loses material (the game-like line 2.g3 Qg4 and ...Bxf1). Unique (+4.7 for Black, next best +2.0).

**Checkpoint 3: Deflection and decoy**

Q1. Which statement correctly separates the two ideas?
A) Deflection pulls a guard AWAY from its duty; decoy (attraction) pulls a piece TO a bad square
B) Deflection is always a check; decoy never is
C) Decoy only works against the queen
D) They are two names for the same thing, and the difference has no use
Answer: A
Why: Botvinnik's 30.Ba3 deflects the queen from e7; Reti's 9.Qd8+ decoys the king onto d8. Many English sources lump them, but asking "away from where?" and "to where?" finds different moves.

Q2. In Botvinnik vs Capablanca, why was 30.Ba3!! so strong?
A) It won the a7 pawn
B) It offered the bishop to Black's queen, which had to keep two jobs (blockading the e-pawn and guarding f6/the king); taking or leaving both lose
C) It defended White's king
D) It threatened mate on a7
Answer: B
Why: After 30...Qxa3 the queen is far from e7 and f6; 31.Nh5+ and 32.Qg5+ then win the f6 knight and the e-pawn runs.

Q3. In Morphy's game, what was the only job of Black's knight on d7 before 16.Qb8+?
A) Guarding b8
B) Guarding d8, the square where Rd8 would mate
C) Attacking White's queen
D) Protecting the f7 pawn
Answer: B
Why: 16.Qb8+!! Nxb8 pulls the knight off d7, and 17.Rd8 mates. A deflection works only if you have identified the guard's exact job.

Q4. Black's king is on h8 with pawns on g7 and h7 and a rook on e8. Your knight could give mate on f7 if only the g8 square were blocked. What kind of move are you looking for?
A) A quiet move
B) A decoy: a sacrifice on g8 that forces a Black piece onto the king's flight square (as in Philidor's legacy, Qg8+ Rxg8 Nf7#)
C) A pawn promotion
D) A trade of queens
Answer: B
Why: Decoy thinking starts from the picture of the mate you want and asks which square an enemy piece must be forced onto.

Q5. Which defensive habit most reduces your exposure to back-rank deflections?
A) Never castling
B) Making luft (h3 or g3) and not leaving a single piece as the only guard of the back rank
C) Trading all pawns
D) Keeping your queen on the back rank forever
Answer: B
Why: A deflection needs a single guard with a vital job. Luft removes the "vital" part: the back rank is no longer a mate.

Position 3-A. Morphy vs Brunswick and Isouard, Paris 1858, after 15...Nxd7. Mate in two.
FEN: 4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16
Solution: 16.Qb8+ Nxb8 17.Rd8#
Side to move: White
Explanation: The d7 knight is the only guard of d8. Deflect it with a queen check it must capture, then mate on d8 (the g5 bishop covers e7). Unique: mate in 2.

Position 3-B. Botvinnik vs Capablanca, AVRO 1938, after 30...Qxa3. The queen has been deflected. How does White win the f6 knight?
FEN: 8/p5kp/1p2Pnp1/3pQ3/2pP4/qnP3N1/6PP/6K1 w - - 0 31
Solution: 31.Nh5+ gxh5 32.Qg5+ Kf8 33.Qxf6+ Kg8 34.e7
Side to move: White
Explanation: 31.Nh5+! decoys the g6 pawn so the g-file opens; 32.Qg5+ drives the king off g7, the last guard of f6; 33.Qxf6+ and 34.e7. Unique: 31.Nh5+ is about +5.9, every other move loses. (At move 34 Stockfish rates 34.Qf7+ the same.)

**Checkpoint 4: Overloading**

Q1. What is the best way to describe the relationship between overloading and deflection?
A) They are unrelated
B) Overloading is the condition (one guard, two jobs); deflection is the usual weapon that exploits it
C) Overloading is a kind of fork
D) Deflection only works when there is no overloading
Answer: B
Why: This is Yusupov's formulation. You diagnose the overload, then play a forcing move that makes the guard choose one job.

Q2. In Bernstein vs Capablanca, after 29...Qb2, which White piece is overloaded and what are its two jobs?
A) The rook on c3: attacking c8 and guarding c1
B) The queen on e2: guarding the back rank against ...Rd1+ and keeping the c3 rook defended
C) The king: guarding f2 and g2
D) The e3 pawn: guarding d4 and f4
Answer: B
Why: 30.Qxb2 Rd1#; 30.Qe1 (defending both) Qxc3! because 31.Qxc3 Rd1+ mates. The queen cannot cover d1 and c3 against both threats.

Q3. Some puzzle sites have no "overloading" theme at all. Where do they put these puzzles?
A) Under "fork"
B) Lichess files them under deflection; Farnsworth under removing the guard (overworked pieces)
C) Under "endgame"
D) They delete them
Answer: B
Why: The mechanism is the same: a guard is made to give up a job. Chess.com and Lakdawala keep overloading separate; Umnov's 1950 list also has no separate category.

Q4. You count: Black's h7 is attacked twice and defended twice (king and knight f6). Black's bishop on d7 is attacked once and defended once (knight f6). What does the count tell you?
A) Nothing; everything is defended
B) The f6 knight appears in both counts, so it is overloaded: capture on d7 and if the knight recaptures, h7 falls
C) You should trade queens
D) The king is overloaded
Answer: B
Why: A defender counted twice is overloaded. This is Example 15: 1.Rxd7! Nxd7 2.Qxh7#.

Q5. Your rook on e1 guards your back rank and also your bishop on e4. Your opponent has a queen on the long diagonal. What should you do first?
A) Nothing
B) Relieve the rook of one job: make luft (h3) or give the bishop another defender, before the opponent attacks
C) Move the rook to the a-file
D) Advance your queenside pawns
Answer: B
Why: Defence against overloading is prophylaxis: give one job to someone else.

Position 4-A. Teaching position. Find the move that exploits Black's overloaded rook.
FEN: 4r1k1/5ppp/8/4q3/8/7P/1Q3PP1/3R2K1 w - - 0 1
Solution: 1.Qxe5 Rxe5 2.Rd8+ Re8 3.Rxe8#
Side to move: White
Explanation: Black's rook on e8 guards both the queen on e5 and the back rank. 1.Qxe5! and if 1...Rxe5 2.Rd8+ Re8 3.Rxe8 mate. Black's best is not to recapture and remain a queen down. Unique (+7.1 against 0.0).

Position 4-B. Analysis position from Bernstein vs Capablanca, Moscow 1914: after 29...Qb2, suppose White plays 30.Qe1, guarding both d1 and c3. Black to move.
FEN: 3r2k1/p4ppp/8/8/8/2R1P3/Pq3PPP/4Q1K1 b - - 2 30
Solution: 30...Qxc3
Side to move: Black
Explanation: The queen on e1 is still overloaded: it guards the rook and the back rank. 30...Qxc3! and 31.Qxc3 Rd1+ leads to mate, so White is simply a rook down. Unique (+5.9; any other move is about equal).

**Checkpoint 5: Windmill**

Q1. What is the basic mechanism of a windmill?
A) A queen giving checks from different squares
B) Alternating discovered checks and direct checks, so a rook (usually) captures material on every discovered check
C) Two rooks on the seventh rank
D) A pawn storm against a castled king
Answer: B
Why: The discovered check gives the rook a free move to grab something; the direct check brings it back to the firing position.

Q2. In Torre vs Lasker, why could Black's g7 pawn not capture the bishop after 25.Bf6!!?
A) The bishop was protected by the queen
B) The g7 pawn was pinned by the rook on g3 against the king on g8
C) Pawns cannot capture backwards
D) It was White's move
Answer: B
Why: The pin is what let Torre build the machine; the bishop on f6 and the rook on the g-file are the windmill's kernel.

Q3. Which piece placement would stop Torre's windmill?
A) A Black rook on f8 instead of the knight, because after f7 disappears it could capture the bishop on f6 and end the discovered checks
B) A Black pawn on a6
C) A Black bishop on b7
D) White's king on h1
Answer: A
Why: A windmill dies when the defender can capture or block the checking piece or the king escapes. The knight on f8 blocked f8 but could not touch f6.

Q4. Your windmill is turning. There are pawns on c7 and a7 and the enemy queen sits on d5, which a discovered check from Rg5 would attack. Which order is best?
A) Take the queen immediately and ignore the pawns
B) Collect the pawns first with discovered checks, then cash in with the discovered check that attacks the queen
C) Stop the windmill and castle
D) Give a direct check and let the king escape
Answer: B
Why: As long as the king can only shuttle, each extra discovered check is free material. Cash in last, unless the opponent gets a way out (count escape squares each time).

Q5. Which historical statement is supported by Edward Winter's research?
A) Adams vs Torre, New Orleans 1920, is a fully documented tournament game
B) The famous Adams vs Torre game is probably not genuine, and the word "seesaw" goes back to a note on a Bird vs Williams game of 1849
C) Torre invented the windmill in 1925
D) The windmill was first played by Fischer
Answer: B
Why: Winter traced the term to the 1849 note and doubts the authenticity of Adams vs Torre; that is why this topic uses Torre vs Lasker, Moscow 1925, as the model.

Position 5-A. Byrne vs Fischer, New York 1956, after 19.Kg1. Continue the seesaw.
FEN: r3r1k1/pp3pbp/1Bp3p1/8/2bP4/Q1n2N2/P4PPP/3R2KR b - - 1 19
Solution: 19...Ne2+
Side to move: Black
Explanation: The direct check from e2 forces 20.Kf1, and then every knight move is a discovered check from the c4 bishop: 20...Nxd4+ 21.Kg1 Ne2+ 22.Kf1 Nc3+ and the knight collects material. Unique (+5.6); any slower move lets White keep the queen.

Position 5-B. Teaching position (the windmill on the queenside). Start the machine.
FEN: 1kn4r/1pp2pbp/p1B1p1p1/4q3/8/1R6/PPP3PP/1K6 w - - 0 1
Solution: 1.Rxb7+ Ka8 2.Rxc7+ Kb8 3.Rb7+ Ka8 4.Rxf7+ Kb8 5.Rb7+ Ka8 6.Rxg7+ Kb8 7.Rb7+ Ka8 8.Rxh7+ Kb8 9.Rb7+ Ka8 10.Rb5+ Ka7 11.Rxe5
Side to move: White
Explanation: Rook on the b-file, bishop on c6 aimed at a8, Black's knight on c8 blocking c8: the same kernel as Torre vs Lasker, on the other wing. Collect b7, c7, f7, g7 (the bishop) and h7, then 10.Rb5+ discovers check while attacking the queen. Unique at move 1 (+4.7; everything else loses); later some rook checks are interchangeable.


---

## Topic: Positional Chess  (Level 2 Intermediate, site id l2m2)

Who this is for: players rated about 900-1400 who already see simple tactics and now keep reaching positions where "nothing is happening". This topic teaches what strong players look at in those positions and how they turn small, permanent advantages into a win.

The big idea in one paragraph. Tactics are short-term: they work now or never. Positional factors are long-term: a weak pawn, a bad bishop, a hole in the pawn chain or an open file is still there ten moves later. IM Jeremy Silman calls these differences between the two sides "imbalances" (pawn structure, superior or inferior minor pieces, weak squares, space, material, files) and teaches that you should find them first and only then look for tactics, so that every move you choose works with the position instead of against it. Aron Nimzowitsch's "My System" (1925) gave most of the vocabulary used in this topic: blockade, outpost, open file, the seventh rank, and attacking a pawn chain at its base. Every position below comes from a real game or a clearly labelled teaching position, and every move was checked with Stockfish 16.

The five parts:
1. Pawn structures (isolated pawn, hanging pawns, backward pawns, pawn chains)
2. Good and bad pieces (good and bad bishops, strong knight versus bad bishop, which piece to trade)
3. Pawn breaks (finding, preparing and timing the pawn move that opens the position)
4. Outposts (holes, knight outposts, removing the pieces that can challenge them)
5. Key files and diagonals (open files, doubling, Alekhine's gun, the seventh rank, denying files, long diagonals)

---

### 1. Lesson

**Part 1: Pawn structures**

Board: Karpov vs Kasparov, World Championship Match (game 4), Moscow 1985. Position after 12...Rd8.
FEN: r1br2k1/pp3pp1/4pb1p/q1nP4/8/2N1PN2/PP1Q1PPP/3RKB1R w K - 2 13
Solution: 13.Nd4 exd5 14.Be2
Side to move: White
Moves to show: 13.Nd4! exd5 14.Be2 (Black now has an isolated d-pawn and White's knight already sits on the square in front of it).

Text:
Pawns are the only pieces that cannot move backwards, so every pawn move changes the position for good. That is why strong players read the pawn structure first: it tells you which squares are weak, which files will open, and therefore where each piece belongs. Coaches usually start with four structures that every club player meets again and again.

The isolated queen's pawn (IQP or "isolani") is a d-pawn with no friendly pawns on the c- and e-files. It is two things at once. Statically it is a weakness: no pawn can ever defend it, and the square in front of it (d5 for a White pawn on d4, d4 for a Black pawn on d5) can never be attacked by a pawn, so it becomes a perfect home for an enemy knight. Dynamically it is a strength: it controls e5 and c5 for its own knights, it gives more space, and the half-open c- and e-files give its rooks play. Silman sums up the right attitude: do not rush to trade it off or to call it weak; the side with the IQP plays actively (knight to e5, battery on the b1-h7 diagonal, rook lifts, the d4-d5 break), and the side playing against it controls and occupies the square in front of it and trades pieces. A rule of thumb quoted from GM Joe Gallagher: with four minor pieces each the IQP tends to be an advantage, with three each it is roughly level, with two or fewer it is a liability. Fewer pieces means less attack and more endgame, where the pawn just falls.

The board shows Karpov's method against the isolani. Before Black even recaptures, 13.Nd4! plants a knight on the blockade square. After 13...exd5 Black has an IQP on d5 and White's knight in front of it can never be chased by a pawn. Nimzowitsch's teaching on the blockade explains why the knight is the ideal blockader: it is not tied down like a rook would be, it keeps radiating force in all directions from its strong square, and it stops the pawn from advancing and opening lines. The plan that follows is "restrain, blockade, then destroy": keep the pawn still, trade the attacking pieces, then win it.

Hanging pawns are two pawns side by side on adjacent half-open files, almost always c- and d-pawns (c5 and d5 for Black, c4 and d4 for White), with no pawns next to them. Side by side they control a lot of central squares and can support an attack; the problem is that as soon as one of them advances, the other becomes backward or isolated and the square in front of the advanced pawn becomes a hole. So the plan against hanging pawns is to attack them with pieces until one of them is forced to move, then blockade the pair. A backward pawn is a pawn whose neighbours have advanced past it, so no pawn can ever protect it and the square in front of it is a hole; on a half-open file it becomes a permanent target. Finally a pawn chain is a diagonal line of pawns (White d4-e5 against Black d5-e6 in the French). Nimzowitsch's rule: attack the chain at its base, the rearmost pawn, because the base is the only link no other pawn defends; and play on the side of the board the chain points to, since that is where you have more space.

Remember:
- Read the pawn structure before choosing a plan: it decides which squares are weak and which files will open.
- IQP: its owner attacks (e5 knight, kingside play, d4-d5 break) and avoids trades; its opponent blockades the square in front of it, ideally with a knight, and trades pieces.
- Hanging pawns: attack them with pieces until one has to advance, then blockade the pair and work on the hole that appears.
- Backward pawn on a half-open file: pile up on it and occupy the hole in front of it.
- Pawn chain: attack the base, and play on the side your chain points to.

**Part 2: Good and bad pieces**

Board: Smyslov vs Rudakovsky, USSR Championship, Moscow 1945. Position after 16...Bxf6.
FEN: r3r1k1/pp3ppp/3p1b2/4pP2/2q1P3/2N5/PPP3PP/R3QRK1 w - - 0 17
Solution: 17.Nd5 Bd8 18.c3
Side to move: White
Moves to show: 17.Nd5! Bd8 18.c3 (Smyslov: after 17.Nd5 Black's game is strategically lost).

Text:
A piece is not good or bad because of its name; it is good or bad because of the squares it controls in this pawn structure. The classic case is the bad bishop: a bishop whose own central pawns are fixed on squares of its colour. In the diagram, Black's pawns on d6 and e5 stand on dark squares and cannot move, and Black's dark-squared bishop on d8 bites on its own pawns. It can defend them, but it cannot attack anything and it can never control a light square such as d5. White's knight on d5, by contrast, sits on a square no Black pawn can attack, eyes c7, e7, f6 and b6, and cannot be challenged by Black's remaining minor piece because that minor piece is a dark-squared bishop and d5 is a light square. This is the picture coaches mean by "good knight versus bad bishop".

How did Smyslov get it? His notes (Black should have kept the light-squared bishop to guard d5) and the moves show it step by step: 10...e5 left a permanent hole on d5; 13.f5 gained space and drove away Black's light-squared bishop; 14.Bxc4 traded off the one Black minor piece that could ever fight for d5 on light squares; 16.Bxf6 then gave up White's "good" bishop for the knight that guarded d5. That trade is the lesson: you trade pieces according to what they do, not according to their label. White gave up a bishop to make the knight on d5 unbeatable.

Practical rules for your own pieces: place your pawns on the opposite colour of your remaining bishop, so the bishop and the pawns cover different squares. If your bishop is bad, either trade it, or get it outside the pawn chain so it becomes an active "bad" bishop (a French Defence player's light-squared bishop going to a6 or g6 is the standard example), or open the position with a pawn break. Against the opponent: fix his pawns on the colour of his bishop (blocking them with your pawns or pieces), trade off his good minor pieces and keep his bad ones, and look for a square his bad bishop can never contest.

One honest warning that strong coaches always add: a bad bishop is a long-term weakness, not an automatic loss. If the position is completely closed and the winning side has no entry squares for its king, a good knight can be unable to win (see Example 8). You usually need a second weakness, an entry square or a pawn break as well.

Remember:
- Judge a piece by its squares: a bishop blocked by its own fixed pawns is bad, a knight on a square no pawn can attack is good.
- Keep your pawns on the opposite colour of your bishop; fix the opponent's pawns on his bishop's colour.
- Trade the opponent's good pieces and the defenders of your key squares; keep his bad pieces on the board.
- A bad bishop can become useful outside its pawn chain, or be traded.
- Good knight versus bad bishop is usually a big edge, but converting it often needs a second weakness or an entry square.

**Part 3: Pawn breaks**

Board: Fischer vs Spassky, World Championship Match (game 6), Reykjavik 1972. Position after 19...fxe6.
FEN: 2r2qk1/r2n2p1/p3p2p/2pp4/8/Q3P3/PP2BPPP/2R2RK1 w - - 0 20
Solution: 20.e4 d4 21.f4 Qe7 22.e5
Side to move: White
Moves to show: 20.e4! d4 21.f4! Qe7 22.e5 (Fischer then prepared f4-f5 to open the f-file).

Text:
A pawn break (also called a lever) is a pawn move that attacks an enemy pawn and offers an exchange, so that files and diagonals open. In a closed or semi-closed position the pawn break is the plan: pieces cannot do much until a pawn opens a line for them. To find the right break, look at the pawn chains. Usually you want to hit the opponent's chain at its base (Nimzowitsch), or hit a pawn that is already a target, or advance on the side where you have more space and more pieces.

Fischer's game is a model. Black has hanging pawns on c5 and d5 and a weak pawn on e6. 20.e4! attacks d5 and asks Black to choose: ...dxe4 leaves c5 and e6 as isolated targets, so Spassky played 20...d4, but then the pair is broken, c5 is fixed, the e5 square and the f-file belong to White, and Black's central pawns no longer move. Fischer immediately followed with 21.f4 and 22.e5 and later the second break f4-f5 that opened the f-file against Black's king. One break forced the hanging pawns to commit; the next break opened lines on the side where Black had no defenders.

Preparation is everything. Before you play a break, ask three questions. Are my rooks already on the file that will open, or behind the pawn that breaks? Are my pieces ready to use the lines (bishops on the diagonals, knights near the squares that become free)? Does the break win something or only change the structure in my favour, and can the opponent answer with a better break of his own? A break played too early just releases the tension and helps the defender. Coaches also stress the opposite skill: stopping the opponent's break (prophylaxis) is often worth as much as playing your own.

The main families every club player should know: in the French Defence Black breaks with ...c5 (against the base d4) and later ...f6; in the King's Indian Black breaks with ...f5 against e4 while White breaks with c4-c5 against d6; in the Queen's Gambit Carlsbad structure White plays the minority attack b4-b5 to create a weak c-pawn; with an IQP the d4-d5 break opens the position; and in many open games f2-f4-f5 opens the f-file for an attack.

Remember:
- In closed positions the pawn break is the plan: find the move that attacks a pawn and opens a line.
- Attack the base of the chain, or the pawn that is already weak.
- Prepare first: rooks on the file that will open, pieces ready to use the new lines.
- Time it: break when it gains something, not just to release tension.
- Watch the opponent's breaks too; stopping them can be stronger than making your own.

**Part 4: Outposts**

Board: Karpov vs Kasparov, World Championship Match (game 16), Moscow 1985. Position after 15...b5 16.Rad1.
FEN: r2qr1k1/5ppp/p4n2/1pbP1bB1/1n6/N1N2B2/PP1Q1PPP/3R1RK1 b - - 1 16
Solution: 16...Nd3 17.Nab1 h6 18.Bh4 b4
Side to move: Black
Moves to show: 16...Nd3! 17.Nab1 h6 18.Bh4 b4! (the knight on d3 stays there until move 34). Engine note: 16...Nd3 and 16...h6 are practically equal; the knight jump is the move with a clear plan.

Text:
An outpost is a square in or near the enemy camp that no enemy pawn can ever attack. If one of your pawns also defends it, it is a perfect outpost. Holes appear when pawns have advanced past a square (after ...e5 in the Sicilian no Black pawn can ever cover d5 again; after White plays e4 and the c-pawn has moved, d4 can become a hole). Because pawns cannot move backwards, a hole is permanent, so the piece standing on it can stay for the rest of the game.

The knight is the best piece for an outpost. A knight is short-range, so it needs a safe advanced square to be strong, and once it has one it attacks squares in all directions, cannot be blocked, and can be removed only by a minor piece. A knight on the fifth rank is strong, a knight on the sixth rank (d6, e6 in White's case) is often worth more than a rook. Bishops and rooks on outposts are useful too, but they can usually do their work from far away, so the outpost adds less.

Kasparov's knight on d3 is the most famous example, his "octopus". The square d3 was a hole in White's camp, the pawn on d5 that White won could not cover it, the bishop on f5 defended the knight, and from d3 the knight hit b2, c1, e1, f2 and f4, tying White's three major pieces to defence. Notice 18...b4!: Kasparov chased White's knight off c3 so it could never come to e4 or e2 to fight the d3 knight or support White's centre. Protecting an outpost means removing every piece that could challenge it: enemy knights and the enemy bishop of the outpost's colour.

The method, step by step: (1) find a hole, (2) if needed create it by provoking a pawn advance, (3) trade off the enemy pieces that can control the square (in Smyslov's game 14.Bxc4 and 16.Bxf6 removed both guards of d5), (4) plan the knight's route, often three or four moves long, (5) only then occupy the square, ideally with support from a pawn.

Remember:
- An outpost is a square no enemy pawn can ever attack; best if your own pawn defends it.
- Knights love outposts on the 5th and 6th ranks; a knight on the 6th can be worth a rook.
- Trade or drive away every enemy piece that can challenge the square (knights and the bishop of that colour).
- Plan the route first: a knight needs several moves to arrive.
- Holes are permanent, so the outpost advantage lasts all game.

**Part 5: Key files and diagonals**

Board: Alekhine vs Nimzowitsch, San Remo 1930. Position after 25...Kf8.
FEN: 1r3k2/p1rqn1p1/Ppn1p2p/1B1pPp2/1P1P1P2/2R1QN2/2R3PP/6K1 w - - 12 26
Solution: 26.Qc1 Rbc8 27.Ba4 b5 28.Bxb5 Ke8 29.Ba4 Kd8
Side to move: White
Moves to show: 26.Qc1! (rooks c2, c3 and queen c1: "Alekhine's gun") Rbc8 27.Ba4 b5 28.Bxb5 Ke8 29.Ba4 Kd8 30.h4 (Stockfish rates 30.h3 or 30.Rc5 slightly higher; all are winning by more than five pawns), and Black soon resigned with every piece tied to the pinned knight on c6 (sources differ on the exact final move; the gameknot annotation has Nimzowitsch resigning after 30.h4, the Wikipedia account after 32.g3, both in zugzwang).

Text:
Rooks are the last pieces to come into play because they need open lines. An open file has no pawns on it; a half-open file has only an enemy pawn on it. The side that controls an open file uses it as a highway: rooks travel down it to the seventh rank or to an entry square. Control comes from numbers: two rooks on a file beat one, and two rooks with the queen behind them beat two rooks. Silman named this last formation "Alekhine's gun" after this game, and GM Daniel Naroditsky describes it as a queen behind a pair of doubled rooks aimed at one target.

In the diagram the c-file is the only open file and Black's knight on c6 is pinned against the c7 rook. Alekhine stacks Rc3, Rc2, Qc1 and then threatens b4-b5 to win the pinned knight. Every Black piece must stay where it is to hold c6, so Black runs out of useful moves. This is the deepest point of the lesson: control of a file is not about one rook check, it is about tying the opponent's pieces down.

When you have the file, look for an entry square, a square on the 7th or 8th rank where your rook can land without being challenged. The seventh rank is the prize: a rook on the seventh attacks pawns that are still on their starting squares from the side and cuts the enemy king off on the back rank. Nimzowitsch devoted a whole chapter of "My System" to the seventh and eighth ranks, and Capablanca's win against Tartakower (New York 1924) shows a single rook on the seventh plus a king march deciding the game. Two rooks on the seventh (coaches call them "pigs") usually win material or force perpetual check.

Also learn the defence. If the opponent is about to take the only open file, contest it with your own rook, or block it: Karpov's 24.Ba7 against Unzicker (Nice 1974) put a bishop on the a-file so Black could not trade rooks there, and then White doubled behind it. Finally, diagonals: a bishop on a long diagonal (a1-h8 or h1-a8) aimed at the castled king, or a queen and bishop battery on b2/c3 and d4, creates mating threats on g7 and h8 the moment a defender leaves. Long-diagonal power is the reason players with a fianchettoed king should think twice before trading the g7 (or g2) bishop.

Remember:
- Put rooks on open files, double them, and add the queen behind them (Alekhine's gun) when one target is pinned or weak.
- Use the file to reach an entry square, best of all the 7th rank.
- A rook on the 7th attacks pawns from the side and traps the king on the back rank; two rooks on the 7th usually win.
- If you cannot win the file, contest it or block it.
- Long diagonals aimed at the king turn into mating attacks the moment a defender is removed.

---

### 2. Examples

**Part 1 examples: pawn structures**

Example 1 (IQP attack). Source: Botvinnik vs Vidmar, Nottingham 1936. Position after 16...Nbxd5.
FEN: r2q1rk1/pp2bppp/4pn2/3nN1B1/3P4/1B5Q/PP3PPP/3R1RK1 w - - 0 17
Solution: 17.f4 Rc8 18.f5 exf5 19.Rxf5 Qd6 20.Nxf7
Side to move: White
Explanation: The model game for attacking with an isolani. The d4 pawn supports the knight on e5, the bishop on b3 presses on the d5 knight (with f7 behind it), and the queen on h3 eyes h7. Black has blockaded d5 with a knight, so White does not push d4-d5; instead the IQP gives a stable e5 knight while the f-pawn breaks: 17.f4! and 18.f5! open the f-file and the b3-g8 diagonal. After 19.Rxf5 Qd6 20.Nxf7! the defenders of f7 and d5 collapse (20...Rxf7 21.Bxf6 and Black lost in four more moves). Lesson: the IQP owner uses the pawn as a support point for active pieces and attacks before the endgame arrives.

Example 2 (making hanging pawns). Source: Fischer vs Spassky, World Championship (game 6), Reykjavik 1972. Position after 14...a6.
FEN: rnr3k1/4qpp1/pp2b2p/1Bpp4/3P4/Q3PN2/PP3PPP/2R1K2R w K - 0 15
Solution: 15.dxc5 bxc5 16.O-O Ra7 17.Be2 Nd7 18.Nd4
Side to move: White
Explanation: 15.dxc5 bxc5 gives Black hanging pawns on c5 and d5. Fischer does not attack them in a hurry: he castles, regroups the bishop to e2 and plays 18.Nd4!, putting the knight on the square in front of the d-pawn. In Robert Byrne's notes (ChessBase), after Nd4 the cramping effect of the c- and d-pawns "virtually disappears while their vulnerability remains". Engine note: 15.dxc5 is best, 15.Be2 is almost equal.

Example 3 (backward pawn on a half-open file). Source: Evans vs Opsahl, 1950 (game annotated by Irving Chernev; score from the Exeter Chess Club minority-attack article). Position after 23...Ng6.
FEN: 4r1k1/5ppp/2p1r1n1/3p2q1/3P4/2Q1P1P1/5P1P/1RR2NK1 w - - 1 24
Solution: 24.Rb6 Ne7 25.Qb4 h5 26.Rb8
Side to move: White
Explanation: The minority attack (Example 10) has left Black with a backward pawn on c6, stuck on the half-open c-file. White piles up: rook to b6 hitting c6, queen to b4, then 26.Rb8! offers a rook trade that leaves the White queen penetrating to b8 and the back rank. The c6 pawn ties Black down for the rest of the game. Engine: 24.Rb6 and 24.Qd3 are equally good; later 26.Rb8 is clearly best (+0.43 against +0.05 for the next move).

Example 4 (pawn chain: attack the base). Source: French Defence, Advance Variation, after 1.e4 e6 2.d4 d5 3.e5 (standard opening position, not one game).
FEN: rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3
Solution: 3...c5
Side to move: Black
Explanation: White's chain d4-e5 points to the kingside; its base is d4. Nimzowitsch's rule says hit the base, so 3...c5 at once, followed by ...Nc6 and ...Qb6 to pile up on d4. If White's d-pawn ever disappears, e5 becomes the new base and Black hits it with ...f6. Engine: 3...c5, 3...Ne7 and 3...Bd7 are all within 0.03, because the ...c5 break is coming anyway.

**Part 2 examples: good and bad pieces**

Example 5 (gaining space and trading the right bishop). Source: Smyslov vs Rudakovsky, USSR Championship 1945. Position after 12...Be6.
FEN: r4rk1/ppq1bppp/3pbn2/4p3/4PP2/2N1B3/PPP1B1PP/R3QRK1 w - - 2 13
Solution: 13.f5
Side to move: White
Explanation: 13.f5! hits the e6 bishop with gain of time and fixes Black's kingside. The game went 13...Bc4 14.Bxc4 Qxc4 15.Bg5, when Black's light-squared bishop, the one piece that could have defended d5, has gone. Smyslov wrote that 12...Bd7 was better because Black needed that bishop to cover d5. Engine: 13.f5 is best.

Example 6 (trading a knight to create a target). Source: Fischer vs Spassky, game 6, 1972. Position after 18...Qf8.
FEN: 2r2qk1/r2n1pp1/p3b2p/2pp4/3N4/Q3P3/PP2BPPP/2R2RK1 w - - 6 19
Solution: 19.Nxe6 fxe6 20.e4
Side to move: White
Explanation: Fischer gives his fine knight for Black's light-squared bishop. Why? The bishop was the best defender of d5, and after ...fxe6 Black has three pawns in the centre (c5, d5, e6) that can all become targets, while White's bishop is free on the light squares. The follow-up 20.e4! is the lesson board of Part 3. Engine: 19.Nxe6 is best by about 0.35.

Example 7 (giving the good piece for the bad one, on purpose). Source: Karpov vs Kasparov, World Championship (game 4), 1985. Position after 20...Rdc8.
FEN: 2r3k1/ppr2pp1/1q2bb1p/3p4/3N4/4P3/PP1RBPPP/1Q3RK1 w - - 7 21
Solution: 21.Nxe6 fxe6
Side to move: White
Explanation: Textbook rules say "keep your good knight, keep his bad bishop". Karpov did the opposite: 21.Nxe6 fxe6 leaves Black with weak pawns on d5 and e6 and weak light squares around his king, and the opposite-coloured bishops favour the attacker. The UMBC master-class notes stress that pawn structure and initiative decided this game. Rule behind the rule: trade pieces according to what is left after the trade. Engine: 21.Nxe6 is best (about +0.35 against 0.00).

Example 8 (teaching position: when a good knight cannot win). Constructed teaching position.
FEN: 8/3b1k2/p3p1p1/1p1pP1Pp/1P1P3P/P2NK3/8/8 w - - 0 1
Solution: 1.Nc5
Side to move: White
Explanation: Every Black pawn is on a light square and Black's bishop is as bad as a bishop can be; White's knight can reach c5 at once. Yet Stockfish rates the position close to level (about +0.2 to +0.4): every file is blocked, the Black king holds the kingside, and the bishop can always defend its light-square pawns from c6 or e8. There is no entry square for White's king and no pawn break. This is why strong coaches say a bad bishop is a target, not a result: to win you need a second weakness or a break. Use this position to show students that "good knight versus bad bishop" is a plus, not a win.

**Part 3 examples: pawn breaks**

Example 9 (King's Indian: Black breaks against e4). Source: King's Indian Defence, Mar del Plata structure, after 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ne1 Nd7 10.Be3 (standard theory position).
FEN: r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2N1B3/PP2BPPP/R2QNRK1 b - - 4 10
Solution: 10...f5
Side to move: Black
Explanation: The chains are d5-e4 for White (pointing to the queenside) and d6-e5 for Black (pointing to the kingside). Each side breaks on the side its own chain points to and attacks the opponent's base: Black plays ...f5 against e4, White will play c4-c5 against d6. The knight went to d7 precisely so the f-pawn could move. Engine: 10...Kh8, 10...f5 and 10...b6 are within 0.04; ...f5 is the plan in every line.

Example 10 (the minority attack). Source: Evans vs Opsahl, 1950. Position after 17...Re6.
FEN: r4nk1/1p3ppp/p1p1r3/3p2q1/PP1P2b1/2QBP3/3N1PPP/1RR3K1 w - - 5 18
Solution: 18.b5 axb5 19.axb5 Bh3 20.g3 Rae8 21.bxc6 bxc6
Side to move: White
Explanation: Carlsbad structure: White has two queenside pawns against three, but they advance to create a weakness. 18.b5! and 21.bxc6 leave Black with a backward c6 pawn on a half-open file (Example 3 shows the follow-up). The Carlsbad lesson from the UMBC master course quotes Nimzowitsch: the minority becomes a "qualitative majority" because it can attack the base of Black's chain. Black's usual counter, seen here, is piece play on the kingside (...Qg5, ...Bh3). Engine: all moves near equality, which is normal: the minority attack gives a lasting small edge, not a knockout.

Example 11 (the second break opens the king). Source: Fischer vs Spassky, game 6, 1972. Position after 25...a5.
FEN: 1r3n1k/r3q1p1/4p2p/p1p1P3/2Bp1P2/1P5Q/P5PP/2R2RK1 w - - 0 26
Solution: 26.f5 exf5 27.Rxf5
Side to move: White
Explanation: With Black's queenside pawns frozen, Fischer opens the f-file: 26.f5! and the rook enters with tempo. Every White piece (Bc4 on the a2-g8 diagonal, Qh3, both rooks) is already aimed at the kingside, so the break arrives with full preparation. Engine: 26.a4, 26.Rce1 and 26.f5 are all about +2.3; the break is the natural plan.

Example 12 (a break to open a file for the rooks). Source: Capablanca vs Tartakower, New York 1924. Position after 18...Qd7.
FEN: 4r1k1/p1pq2pp/1p1ppr2/n4p2/P1PP1P2/2PBPQ2/6PP/R3R1K1 w - - 2 19
Solution: 19.e4 fxe4 20.Qxe4
Side to move: White
Explanation: Capablanca's rook already sits on the e-file, so 19.e4! challenges f5 and opens the e-file against Black's backward e6 pawn. The rook was placed behind the break before the pawn moved, exactly the order Part 3 recommends. Engine: 19.e4 is the only good move (about +0.6 against 0.0 for the next best).

Example 13 (gaining space and fixing pawns). Source: Karpov vs Unzicker, Nice Olympiad 1974. Position after 30...f6.
FEN: r1rnb1k1/B1n1q1bp/3p1pp1/1p1Pp3/1Pp1PP2/2P4P/R2QN1PN/RB4K1 w - - 0 31
Solution: 31.f5
Side to move: White
Explanation: With the queenside under control, Karpov plays f4-f5 to grab kingside space and fix Black's pawns on g6 and f6. Black answered 31...g5, which left holes on f5-h5 that White's knights and bishop later used (42.Qh5, 44.Nh5). Rafael Leitao's notes stress that the f-pawn advance fixed Black's kingside and created targets. Engine: 31.f5 is best (about +1.4 against +0.7).

**Part 4 examples: outposts**

Example 14 (outpost in front of the IQP owner). Source: Botvinnik vs Vidmar, Nottingham 1936. Position after 12...Nbd5.
FEN: r2q1rk1/pp1bbppp/4pn2/3n2B1/3P4/1BNQ1N2/PP3PPP/R4RK1 w - - 5 13
Solution: 13.Ne5
Side to move: White
Explanation: e5 is the outpost the isolani creates: the d4 pawn supports it and Black's f- and d-pawns cannot attack it (f6 is blocked by Black's own knight; the d-pawn is gone). From e5 the knight hits f7, d7 and c6 and supports a kingside attack. Engine: 13.Ne5 is best.

Example 15 (the blockade square in front of hanging pawns). Source: Fischer vs Spassky, game 6, 1972. Position after 17...Nd7.
FEN: 2r3k1/r2nqpp1/p3b2p/2pp4/8/Q3PN2/PP2BPPP/2R2RK1 w - - 4 18
Solution: 18.Nd4
Side to move: White
Explanation: d4 is the square in front of the hanging pawns. No Black pawn can ever attack it once c5 and d5 stand side by side, and a knight there hits e6 and b5 and stops ...d4. Engine: 18.Nd4 is best.

Example 16 (protecting your outpost). Source: Karpov vs Kasparov, game 16, 1985. Position after 18.Bh4.
FEN: r2qr1k1/5pp1/p4n1p/1pbP1b2/7B/2Nn1B2/PP1Q1PPP/1N1R1RK1 b - - 1 18
Solution: 18...b4 19.Na4 Bd6
Side to move: Black
Explanation: White's knight on c3 is the piece that could go to e4 or e2 and fight the octopus on d3. 18...b4! kicks it to the edge (a4), where it does nothing. Kasparov's knight then stayed on d3 until move 34. Engine: 18...b4 is clearly best (about +1.35 for Black against +0.83 for the next move).

**Part 5 examples: files and diagonals**

Example 17 (seize the only open file). Source: Capablanca vs Tartakower, New York 1924. Position after 28...hxg6.
FEN: 4k3/p1p5/1p3rp1/n2p4/P2P1P2/2PB2P1/6K1/R7 w - - 0 29
Solution: 29.Rh1
Side to move: White
Explanation: The h-file has just opened. Capablanca takes it at once and next move lands on h7, the seventh rank, attacking c7 and a7 from the side. Engine: 29.Rh1 is best.

Example 18 (rook on the seventh plus king march). Source: Capablanca vs Tartakower, New York 1924 (Chernev, "The Most Instructive Games of Chess Ever Played", game 1). Position after 34...gxf5.
FEN: 5k2/p1p4R/1pr5/3p1pP1/P2P1P2/2P2K2/8/8 w - - 0 35
Solution: 35.Kg3 Rxc3+ 36.Kh4 Rf3 37.g6
Side to move: White
Explanation: One of the most famous rook endgames. White gives away the c3 pawn and more: the rook on h7 keeps Black's king boxed on the back rank, the White king walks Kg3-h4-g5-f6, and the g-pawn plus mating threats decide. Only 35.Kg3! wins clearly (Stockfish about +1.5; the next best move only about +0.2). The rook on the seventh plus an active king is worth more than pawns.

Example 19 (deny the opponent the file). Source: Karpov vs Unzicker, Nice Olympiad 1974. Position after 23...Qd8.
FEN: r1rq1bk1/1n1b1p1p/3p1np1/1p1Pp3/1Pp1P3/2P1BNNP/R2Q1PP1/1B2R1K1 w - - 2 24
Solution: 24.Ba7
Side to move: White
Explanation: Black wanted to trade rooks on the open a-file with ...Ra8. 24.Ba7! puts a bishop on a7, so the a-file is White's alone: Karpov later doubled with Rea1 and Black's rooks stayed passive for the rest of the game. Leitao's annotation calls it Karpov's most famous move of the game, a model of prophylaxis. Engine: 24.Ba7 is among the best moves (Stockfish rates 24.Rb2 about equal, +0.7).

Example 20 (teaching position: the long diagonal). Constructed teaching position.
FEN: r4rk1/pp2qp1p/4pnp1/8/4N3/1PQ5/PB3PPP/R4RK1 w - - 0 1
Solution: 1.Nxf6+
Side to move: White
Explanation: White's queen and bishop form a battery on the a1-h8 diagonal and Black has no dark-squared bishop. 1.Nxf6+ removes the defender and after 1...Kh8 the knight moves away with discovered check from the queen and bishop (2.Nd5+ f6 3.Nxe7, or 2.Ng8+), winning the queen. (1...Kg7 runs into the same discovered check.) Black's missing fianchetto bishop is why: the long diagonal has no guard. Engine: forced mate or a decisive material gain.

---

### 3. Notes

**A. How strong players think about a quiet position (the method)**
1. List the imbalances for both sides (Silman): pawn structure, weak squares, good and bad minor pieces, open files, space, material, king safety.
2. Decide which ones are permanent (pawn structure, holes) and which are temporary (development, a loose piece). Permanent advantages let you play slowly; temporary ones must be used at once.
3. Choose the plan that uses your imbalances: target a weak pawn, occupy a hole, open a file, trade the right piece.
4. Check tactics last, both yours and the opponent's (Silman: a tactic that wins a pawn can still be worse than the right positional move).
5. Ask what the opponent wants and stop it if it is cheap to do so (Karpov's 24.Ba7).
Source: J. Silman, "The Imbalances" (chess.com): https://www.chess.com/article/view/imbalances

**B. Isolated queen's pawn (IQP)**
- Recognition: a d-pawn with no c- or e-pawn of its own colour; arises from the Queen's Gambit Accepted, Tarrasch, Caro-Kann Panov, Nimzo-Indian and many Sicilian (c3) lines.
- For the IQP side: knight on e5 (or c5), bishop on the b1-h7 diagonal (often Bd3/Bc2 with Qd3 battery), rooks on c- and e-files, rook lifts via e3, sacrifices on e6/f7, and the d4-d5 break as part of an attack. Avoid exchanges, especially of minor pieces.
- Against the IQP: control and occupy d5 (for a White pawn on d4), ideally with a knight; trade pieces, especially the attacking minor pieces; pressure d4 with rooks on the d-file and pieces from c6, f5, b6; aim for the endgame.
- Gallagher's rule of thumb (quoted on Wikipedia): four minor pieces each, the IQP is an asset; three each, about equal; two or fewer, a liability.
- Typical mistakes: the IQP owner trading pieces "to simplify"; the defender grabbing the pawn while behind in development; pushing d4-d5 when it just exchanges into an equal position; the defender forgetting the e5 knight and the f7 square (Botvinnik vs Vidmar).
- Coaches differ in emphasis: the classical school (Nimzowitsch, Botvinnik, Karpov) treats the isolani as a target to restrain, blockade and destroy; Silman insists it is "a dynamic source of strength" and warns students not to treat it as automatically weak. Both are right: the number of pieces left decides.
- Sources: Wikipedia, Isolated pawn: https://en.wikipedia.org/wiki/Isolated_pawn ; J. Silman, "The Art and Science of the Isolated d-Pawn": https://www.chess.com/article/view/the-art-and-science-of-the-isolated-d-pawn ; Botvinnik vs Vidmar game score with notes by GM Rafael Leitao: https://rafaelleitao.com/botvinnik-x-vidmar ; Karpov vs Kasparov 1985 game 4, UMBC Master Preparation lecture: https://userpages.cs.umbc.edu/sherman/Chess/masterprep/lectures/spring96/less12.html ; Nimzowitsch, "My System" (Quality Chess excerpt, chapters on the blockade and the isolani): https://qualitychess.co.uk/wp-content/uploads/2024/02/MySystem-excerpt.pdf

**C. Hanging pawns and backward pawns**
- Hanging pawns: c- and d-pawns side by side on the 4th rank (for White) or 5th rank (for Black) with no b- or e-pawns. Strength: central control and support for d4-d5 or c4-c5 breaks; weakness: neither can be defended by a pawn once one advances.
- Plan against: pressure them with rooks (c- and d-files) and minor pieces until one advances, then blockade the advanced one and attack the one left behind; or force a capture that leaves an isolated pawn. Fischer's 20.e4 forced ...d4, after which c5 was fixed and e5 and the f-file were White's.
- Plan for: keep them side by side, use them for a kingside attack, and push one only when it wins something.
- Backward pawn: cannot be protected by pawns and the square in front of it is a hole. On a half-open file (c6 in the Carlsbad after b4-b5xc6) it is a target for rooks and queen; the square in front (c5 here) is an outpost for the attacker.
- Sources: Wikipedia, Hanging pawns: https://en.wikipedia.org/wiki/Hanging_pawns ; Fischer vs Spassky game 6 with Robert Byrne's notes (ChessBase): https://en.chessbase.com/post/50-years-ago-today-fischer-spassky-game-six ; Evans vs Opsahl and other minority-attack games, Exeter Chess Club: https://www.exeterchessclub.org.uk/content/whos-afraid-big-bad-minority-attack

**D. Pawn chains**
- The base is the rear pawn of the chain, defended by no pawn; the head (or tip) is the front pawn.
- Nimzowitsch: attack the base ("My System", chapter 9: "attacking the base as a strategic necessity"); when the base is exchanged, the next pawn becomes the new base (French: ...c5, then ...f6).
- Play on the side where your chain points: you have more space there (chess.com, Pawn Chain).
- KID: White attacks on the queenside with c4-c5 (base d6), Black on the kingside with ...f5 (base e4).
- Sources: chess.com, Pawn Chain (Pedro Pinhata): https://www.chess.com/terms/pawn-chain-chess ; Nimzowitsch "My System" contents (Quality Chess excerpt, link above).

**E. Good and bad pieces**
- Bad bishop test: look at your central pawns that are fixed. If they stand on your bishop's colour, the bishop is bad. Pawns on the wings matter less.
- A bad bishop can still be useful as a defender or once it has left its chain (an active bad bishop). A good bishop can be passive if it has no targets.
- Knights need outposts; bishops need open diagonals and pawns on both wings to be at their best; knights are relatively better in closed positions with pawns on one side.
- Trade decisions: trade the piece that defends the key square (Smyslov's Bxf6), keep his bad bishop, trade your bad bishop or get it outside the chain. Exceptions exist (Karpov's 21.Nxe6 vs Kasparov), when the trade leaves weak pawns behind.
- Converting good knight vs bad bishop: fix the pawns on the bishop's colour, centralise your king, create a second weakness on the other wing, and use zugzwang. In a fully closed structure without entry squares it may be a draw (Example 8).
- Sources: Smyslov vs Rudakovsky with Smyslov's comments: https://tartajubow.blogspot.com/2025/08/knight-outposts-lesson-by-smyslov.html ; H. Grooten, "Understanding before Moving 21: Strong knight vs bad bishop" (ChessBase): https://en.chessbase.com/newsroom/post/understanding-before-moving-21-strong-knight-vs-bad-bishop-1 ; J. Silman, "My Favorite Classic Games, Part 13" (knights on 4th-6th rank squares can equal or outplay a bishop): https://www.chess.com/article/view/my-favorite-classic-games-part-13 ; UMBC lecture on Karpov's knight-for-bishop trade (link above).

**F. Pawn breaks**
- Checklist: Which pawn attacks his chain's base or his weakest pawn? Are my rooks on the files that open? Are my minor pieces aimed where the lines open? What is his best break, and can I stop it?
- Typical breaks: French ...c5 and ...f6; KID ...f5 and c4-c5; Carlsbad b4-b5 (minority attack); IQP d4-d5; Sicilian ...d5 for Black; f2-f4-f5 in open Sicilians and in many middlegames (Smyslov, Botvinnik, Fischer all used it in the games above).
- Typical mistakes: breaking before the pieces are ready; releasing tension so the opponent's pieces get free squares; forgetting that a break also opens lines for the opponent.
- Defence against the minority attack (Exeter Chess Club, ChessBase "Winning Academy 28"): counterplay on the kingside using e4 and the e-file, or meet b4-b5 with ...a5/...a6/...c5/...b5 ideas depending on the moment.
- Sources: Wikipedia, Minority attack (Karpov vs Lautier 1995, Petrosian vs Krogius 1959, Seirawan vs Tal 1983 as further examples): https://en.wikipedia.org/wiki/Minority_attack ; UMBC Carlsbad lecture: https://userpages.cs.umbc.edu/sherman/Chess/masterprep/lectures/fall95/lesson12.html ; ChessBase, "The Winning Academy 28: How to defend against a minority attack": https://en.chessbase.com/post/the-winning-academy-28-how-to-defend-against-a-minority-attack

**G. Outposts**
- Definition: a square no enemy pawn can attack, ideally defended by your pawn, usually on the 4th-6th rank.
- How holes are created: pawn advances (...e5 in the Sicilian leaves d5; ...g6 leaves f6 and h6; ...b5 leaves c5 and c6 weak).
- Occupy with a knight first; fight for the square by trading enemy knights and the enemy bishop of the square's colour (Smyslov's Bxc4 and Bxf6; Kasparov's ...b4 chasing the c3 knight).
- Kasparov's "octopus" on d3 (game 16, 1985): Kasparov himself chose the name; the knight paralysed White's pieces until White gave up the queen for it on move 34. Sources: ChessBase, H. Grooten, "Understanding before Moving 56: The Octopus": https://en.chessbase.com/post/understanding-before-moving-56 ; full game: https://www.chess.com/blog/ThummimS/world-chess-championship-1985-game-16-karpov-vs-kasparov
- Note on that game: later analysis showed Kasparov's pawn sacrifice 8...d5 was objectively doubtful (Grooten), which is a useful lesson in itself: a dominant outpost can be worth more than a pawn in a practical game.

**H. Files, the seventh rank and diagonals**
- Open file: no pawns; half-open: only enemy pawns. Put rooks there early, double them, add the queen behind (Alekhine's gun) when the target is pinned or fixed.
- Use the file to reach an entry square; the 7th rank is the main one. A rook on the 7th attacks unmoved pawns and confines the king.
- Defence: contest the file with your own rook, or block it (24.Ba7 in Karpov vs Unzicker), or cover every entry square.
- "Alekhine's gun": the name was popularised by Silman ("How to Reassess Your Chess", 1993; Edward Winter found no earlier printed use of the word "gun"). GM Daniel Naroditsky's article explains the formation. Sources: https://en.wikipedia.org/wiki/Alekhine%27s_gun ; https://chesshistory.com/winter/extra/alekhinegun.html ; https://www.chess.com/article/view/alekhines-gun2 ; game score: https://lichess.org/z2fASrJZ ; gameknot annotation: https://gameknot.com/annotation.pl/san-remo-1930?gm=36283
- Capablanca vs Tartakower, New York 1924: rook to the h-file, then the 7th, then a king march to f6 while giving up pawns. Sources: annotated score: https://www.freelists.org/post/blind-chess/Annotated-Game-085-Jose-Raul-Capablanca-Savielly-Tartakower-New-York-1924 ; Chernev reference: https://www.chess.com/blog/kramercito/capablanca-vs-tartakover-new-york-1924 ; Sam Copeland's review of the game: https://www.chess.com/blog/SamCopeland/capablanca-wins-greatest-chess-endgame-ever-best-of-the-20s-capablanca-vs-tartakower
- Karpov vs Unzicker 1974 (a-file control, 24.Ba7 prophylaxis, f4-f5 space): https://rafaelleitao.com/karpov-x-unzicker
- Long diagonals: a fianchettoed bishop is the guard of the long diagonal in front of its king. Once it is traded or missing, a queen plus bishop battery on that diagonal (Qc3/Bb2 or Qd4) creates threats on g7 and h8.

**I. Where the coaches agree and where they differ**
- All sources agree that pawn structure decides plans and that permanent weaknesses (isolani, backward pawn, holes) are the main long-term targets.
- They differ on the isolani: Silman stresses its dynamic strength, the classical sources its endgame weakness. Teach both and use Gallagher's piece-count rule.
- They differ on the value of rules: Karpov's 21.Nxe6 (game 4, 1985) and Smyslov's 16.Bxf6 show strong players breaking "keep the good piece" rules when the resulting structure is better. Teach the rule first, then the reason behind it.

**J. Coach tips for students rated 900-1400**
- In every quiet position, say aloud: "Which pawns are weak? Which squares are holes? Which file will open?"
- Before trading a piece, name the job of the piece you remove and of the piece you keep.
- Before a pawn break, put your rooks behind it.
- When you have the only open file, do not rush: double rooks, then invade.
- Replay the seven model games in this topic slowly; the same ideas return in your own games.

---

### 4. Practice

Graded from easier to harder. Each answer was checked with Stockfish 16; where another move is equally good it is listed.

P1 (easy, long diagonal). Teaching position.
FEN: r4rk1/pp2qp1p/4p1p1/3n4/3Q4/1P6/PB3PPP/R4RK1 w - - 0 1
Solution: 1.Qg7#
Side to move: White
Explanation: The queen and bishop battery on the a1-h8 diagonal; Black has no dark-squared bishop. 1.Qg7# (1.Qh8# also mates). Alternatives: two mates in one.

P2 (easy, two rooks on the seventh). Teaching position.
FEN: r5k1/1RR3pp/5p2/8/8/8/5PPP/6K1 w - - 0 1
Solution: 1.Rxg7+
Side to move: White
Explanation: Two rooks on the seventh eat the g7 pawn with check and drive the king to the back rank: 1.Rxg7+ Kf8 2.Rbf7+ Ke8. Then a calm move such as 3.h4 is wise: White first makes "luft" (an escape square for the king) because Black's rook threatens ...Ra1+ on the back rank; then the rooks collect the h7 pawn and more. Black is lost. Engine: 1.Rxg7+ is best (+7.6); a quiet luft move first (1.h4) also wins.

P3 (Smyslov vs Rudakovsky 1945, after 23...Rg8).
FEN: 2rb2rk/p4p1p/3p1p2/1pqNp3/4P2Q/1PP2R2/P5PP/R6K w - - 2 24
Solution: 24.Nxf6 Rg7 25.Rg3
Side to move: White
Explanation: The outpost knight finally strikes: 24.Nxf6! attacks h7 and g8, and 24...Bxf6 25.Qxf6+ would be mate soon. The game went 24...Rg7 25.Rg3 Bxf6 26.Qxf6. Unique: next best (24.Qh5) is about 3 pawns worse.

P4 (Botvinnik vs Vidmar 1936, after 19...Qd6).
FEN: 2r2rk1/pp2bppp/3q1n2/3nNRB1/3P4/1B5Q/PP4PP/3R2K1 w - - 1 20
Solution: 20.Nxf7 Rxf7 21.Bxf6
Side to move: White
Explanation: The IQP attack pays off. f7 is the weak point: the e5 knight and the f5 rook hit it, and the b3 bishop waits behind the d5 knight. 20.Nxf7! Rxf7 21.Bxf6 removes the knight that defends d5 and h7, and Black's position collapses. Alternative: 20.Bxf6 first is just as strong (same idea in another order).

P5 (Smyslov vs Rudakovsky 1945, after 26...Rcg8).
FEN: 6rk/p4prp/3p1Q2/1pq1p3/4P3/1PP3R1/P5PP/R6K w - - 1 27
Solution: 27.Rd1
Side to move: White
Explanation: Bring the last piece to the open d-file: the rook hits d6 and Black cannot hold both g7 and d6. Unique: 27.Rd1 is more than 2 pawns better than anything else.

P6 (Fischer vs Spassky 1972, after 37...Nf6).
FEN: 4q2k/2r1r1p1/4Pn1p/p1p2R2/P2pQ2P/1P1B1R2/6P1/6K1 w - - 9 38
Solution: 38.Rxf6 gxf6 39.Rxf6
Side to move: White
Explanation: The f-file opened by the earlier breaks now decides: 38.Rxf6! gxf6 39.Rxf6 and the king is defenceless (Black resigned three moves later). Best; 38.Qe5 also wins but more slowly.

P7 (Karpov vs Kasparov 1985, game 16, after 34.Qxd3; Black to move).
FEN: 2r1r3/5pk1/6bp/8/Np1qnRP1/1P1Q2P1/6BP/1N1R3K b - - 0 34
Solution: 34...Nf2+ 35.Rxf2 Bxd3
Side to move: Black
Explanation: White just took the octopus with the queen. 34...Nf2+! forks king and queen, so Black regains the queen and ends up with a winning attack. Unique: 34...Qxd3 is about 2.5 pawns worse.

P8 (Capablanca vs Tartakower 1924, after 36...Rf3).
FEN: 5k2/p1p4R/1p6/3p1pP1/P2P1P1K/5r2/8/8 w - - 2 37
Solution: 37.g6 Rxf4+ 38.Kg5
Side to move: White
Explanation: The rook on h7 and the g-pawn work together: 37.g6! threatens Rf7+ and g7, and the king walks to f6. Unique: 37.Kh5 is about 2 pawns weaker.

P9 (Botvinnik vs Vidmar 1936, after 20...Rxf7).
FEN: 2r3k1/pp2brpp/3q1n2/3n1RB1/3P4/1B5Q/PP4PP/3R2K1 w - - 0 21
Solution: 21.Bxf6
Side to move: White
Explanation: Remove the knight that defends d5 and the king. Game: 21.Bxf6 Bxf6 22.Rxd5 Qc6 23.Rd6 Qe8 24.Rd7 1-0. Alternative: 21.Rxd5 is also winning (about +5).

P10 (Fischer vs Spassky 1972, after 30...Rbb7).
FEN: 3q3k/1r2r1pn/7p/p1p1PR2/2Bp3P/1P4Q1/P5P1/5RK1 w - - 1 31
Solution: 31.e6
Side to move: White
Explanation: The e-pawn, protected by the c4 bishop, cuts Black's position in two and frees e5 for the queen. Alternative: 31.Qg6 is equally strong.

P11 (Smyslov vs Rudakovsky 1945, after 21...Kh8).
FEN: 2rbr2k/p4ppp/3p4/1pqNpP2/4P3/1PP2R2/P5PP/R3Q2K w - - 5 22
Solution: 22.f6
Side to move: White
Explanation: A pawn break next to the king: 22.f6! opens the long dark diagonal and the g-file. After 22...gxf6 23.Qh4 the knight on d5 joins the attack on f6. Unique: next best is 1.3 pawns worse.

P12 (Capablanca vs Tartakower 1924, after 22...Rf7).
FEN: 4rk2/p1pq1r1p/1p1pp1p1/n7/P1PPQP2/2PB2P1/6KP/R3R3 w - - 3 23
Solution: 23.h4
Side to move: White
Explanation: A lever on the wing: h4-h5 will open the h-file, the file Capablanca's rook uses six moves later (Example 17). Engine: 23.h4 is best (about +0.6); 23.Re3 is close (+0.4).

---

### 5. Checkpoint (test)

**Checkpoint 1: Pawn structures**

Q1. You play against an isolated d4 pawn. Each side has a queen, two rooks, a bishop and two knights. Which plan fits best?
A) Attack d4 immediately with every piece, even if you fall behind in development
B) Place a knight on d5 and trade minor pieces when you can
C) Push ...e5 to open the centre
D) Avoid trades so that the d4 pawn stays weak for longer
Answer: B
Why: Blockade first, then trade: fewer pieces means less attacking power for the IQP side and a weaker pawn in the endgame (Gallagher's rule: with two or fewer minor pieces each, the IQP is a liability). D gets it backwards; A ignores the dynamic danger; C releases the blockade.

Q2. Why is the square in front of an isolated pawn so valuable for the opponent?
A) It is always defended by the opponent's king
B) No pawn can ever attack a piece placed there, and the piece stops the pawn's advance
C) It is on a light square
D) It controls the opponent's back rank
Answer: B
Why: With no pawns on the neighbouring files, nothing can drive the blockader away except pieces, and the blockade stops d4-d5, the IQP's main freeing break.

Q3. Black has hanging pawns on c5 and d5. White wants to make them weak. Which is usually right?
A) Exchange queens at once
B) Put pieces on the c- and d-files and on squares like d4 to force one pawn to advance, then blockade
C) Play b4 to give Black a passed pawn
D) Leave them alone and attack on the other wing
Answer: B
Why: Hanging pawns are strongest side by side. Pressure forces one to advance (or a capture that leaves an isolani); then the square in front becomes a blockade square, as in Fischer vs Spassky (18.Nd4, 20.e4 d4).

Q4. In the French Advance (White d4-e5, Black d5-e6), Black has already exchanged on d4 and White recaptured with a piece. Which pawn is now the base of White's chain, and how does Black attack it?
A) e5, with ...f6
B) d4, with ...c5
C) e5, with ...d4
D) There is no chain any more
Answer: A
Why: When the base disappears, the next pawn (e5) becomes the new base. Nimzowitsch's sequence in the French is ...c5 first, then ...f6.

Q5. Which statement about a backward pawn is correct?
A) It is only weak in the endgame
B) It can be defended by a neighbouring pawn from behind
C) The square in front of it is a hole, and on a half-open file the pawn is a direct target
D) It is always a passed pawn
Answer: C
Why: Its neighbours have advanced, so no pawn can defend it or control the square in front of it. Example 3 (c6 in Evans vs Opsahl) shows the attack on it.

Position 1-A. Botvinnik vs Vidmar, Nottingham 1936, after 17...Rc8. White has an IQP. Find the move that continues the attack.
FEN: 2rq1rk1/pp2bppp/4pn2/3nN1B1/3P1P2/1B5Q/PP4PP/3R1RK1 w - - 1 18
Solution: 18.f5
Side to move: White
Explanation: 18.f5! breaks open the f-file and the b3-g8 diagonal while the e5 knight is rock-solid thanks to the d4 pawn. The IQP owner plays dynamically before the endgame arrives. Best (+2.2); quieter moves like 18.a3 are about half a pawn worse.

Position 1-B. Fischer vs Spassky 1972, game 6, after 20...d4. One hanging pawn has been forced forward. What now?
FEN: 2r2qk1/r2n2p1/p3p2p/2p5/3pP3/Q7/PP2BPPP/2R2RK1 w - - 0 21
Solution: 21.f4
Side to move: White
Explanation: The centre is now fixed: Black's c5 and d4 pawns can no longer move usefully, and Black's e6 pawn is weak. White gains space with 21.f4! and prepares e5 and f5, opening the f-file on the side where Black has no counterplay. Unique: 21.f4 is about 0.6 pawns better than any other move.

Position 1-C. Karpov vs Kasparov 1985, game 4, after 21...fxe6. Black has weak pawns on d5 and e6. Find the most natural target-hunting move.
FEN: 2r3k1/ppr3p1/1q2pb1p/3p4/8/4P3/PP1RBPPP/1Q3RK1 w - - 0 22
Solution: 22.Bg4
Side to move: White
Explanation: 22.Bg4 attacks e6 at once and ties Black's pieces to its defence; the bishop works on the light squares where Black's pawns are weak. Alternatives: 22.Bd3 and 22.Bf3 are about as good (all near +0.5).

**Checkpoint 2: Good and bad pieces**

Q1. White has a dark-squared bishop. Where should White's central pawns usually stand?
A) On dark squares, to protect the bishop
B) On light squares, so pawns and bishop control different squares
C) It does not matter
D) On the edge files
Answer: B
Why: Pawns on the opposite colour leave the bishop's diagonals open and make the bishop "good"; together they control both colours.

Q2. Your opponent's bishop is bad. Which trade usually helps you most?
A) Trading your knight for his bad bishop
B) Trading his good minor pieces and keeping his bad bishop on the board
C) Trading queens immediately whatever the position
D) Trading your good bishop for his bad bishop
Answer: B
Why: A bad bishop is a permanent problem for him only while it stays on the board. Exception: when a trade leaves a weakness behind (Karpov's 21.Nxe6 vs Kasparov), but that is a calculated exception, not the rule.

Q3. In Smyslov vs Rudakovsky, why was 16.Bxf6 (giving bishop for knight) strong?
A) Bishops are worth less than knights
B) The f6 knight was the last Black piece that could control d5, so the trade made White's knight on d5 unbeatable
C) It won a pawn by force
D) It opened the g-file for White's rook
Answer: B
Why: Smyslov traded the defenders of d5 one by one (14.Bxc4, then 16.Bxf6) and then played 17.Nd5. The decision is about the square, not about the label "bishop" or "knight".

Q4. All the pawns are blocked, Black's bishop is bad, but White's king has no square to enter Black's position. What is the most likely result with best play?
A) A win for White, because good knight always beats bad bishop
B) Often a draw, unless White can create a second weakness or a pawn break
C) A win for Black
D) It depends only on who moves first
Answer: B
Why: See Example 8. Converting a good knight against a bad bishop needs entry squares, a second weakness or zugzwang.

Q5. Which bishop is the most "active bad bishop"?
A) A French Defence bishop on c8 behind pawns on e6 and d5
B) The same bishop after it has gone to g6 or a6, outside its pawn chain
C) A bishop on its starting square in an open position
D) A bishop that has been traded
Answer: B
Why: A bishop is "bad" because of its pawns, but once it is outside the chain it can still attack and defend. That is the usual cure for a bad bishop when trading it is impossible.

Position 2-A. Smyslov vs Rudakovsky 1945, after 13...Bc4. Black offers to trade light-squared bishops. Should White accept, and why?
FEN: r4rk1/ppq1bppp/3p1n2/4pP2/2b1P3/2N1B3/PPP1B1PP/R3QRK1 w - - 1 14
Solution: 14.Bxc4
Side to move: White
Explanation: Yes: Black's light-squared bishop is the only Black minor piece that can ever defend the light square d5. Trading it brings White one step closer to an unbeatable knight on d5 (the game went 14.Bxc4 Qxc4 15.Bg5). Engine: 14.Bxc4 and 14.Bg5 are equal (+0.7), because Bg5 also hits a defender of d5; both follow the same plan.

Position 2-B. Smyslov vs Rudakovsky 1945, after 15...Rfe8. Which minor piece trade wins the d5 square for good?
FEN: r3r1k1/pp2bppp/3p1n2/4pPB1/2q1P3/2N5/PPP3PP/R3QRK1 w - - 2 16
Solution: 16.Bxf6 Bxf6 17.Nd5
Side to move: White
Explanation: 16.Bxf6! gives the bishop for the knight that controls d5; after 16...Bxf6 17.Nd5 Black's remaining bishop is dark-squared and bad. Best (+1.1); 16.Kh1 is the next choice but slower.

Position 2-C. Teaching position (same as Example 8, different question). White to move. Evaluate: is this winning for White?
FEN: 8/5k2/p1b1p1p1/1p1pP1Pp/1P1P3P/P1N1K3/8/8 w - - 0 1
Solution: 1.Nd1
Side to move: White
Explanation: No. Black's bishop is bad but the structure is completely locked and the bishop holds b5 and d5 while Black's king guards the kingside; White's knight can manoeuvre (1.Nd1-b2-d3-c5) but there is no entry square for the king. Stockfish gives about +0.2: a draw with correct defence. A good knight against a bad bishop is a plus, not a win by itself.

**Checkpoint 3: Pawn breaks**

Q1. You want to play the c4-c5 break in the King's Indian. What should you usually do first?
A) Play h3 and g4
B) Put a rook on c1 (and/or support with b4) so the c-file opens with your rook already there
C) Trade queens
D) Play c5 immediately, ready or not
Answer: B
Why: Rooks behind the break first: when the c-file opens, your rook should already be on it.

Q2. What is the main goal of the minority attack (b4-b5 against a6-b7-c6-d5)?
A) To win a pawn immediately
B) To create a lasting weakness, usually a backward c6 pawn or an isolated d5 pawn
C) To checkmate on the queenside
D) To open the h-file
Answer: B
Why: The attack is about structure: after b5xc6 Black is left with a weak pawn that can be attacked for the rest of the game (Evans vs Opsahl).

Q3. Your pawn chain points toward the kingside (e.g. White pawns d4-e5). Where do you normally attack?
A) On the kingside, where the chain gives you more space
B) Only on the queenside
C) In the centre only
D) Nowhere; closed positions are always drawn
Answer: A
Why: The chain's direction shows where you have more space and where your pieces can gather. The opponent usually attacks on the other wing.

Q4. You have prepared a pawn break, but playing it now would let your opponent's knight jump into a strong central square. What is the best general advice?
A) Play the break anyway; breaks are always good
B) First stop the opponent's knight (prophylaxis), then break
C) Give up the plan forever
D) Trade your rooks first
Answer: B
Why: A break changes the structure for good. Make sure it helps your pieces more than his.

Q5. After a well-prepared break opens a file, who usually benefits?
A) The side whose rooks and queen are already on that file
B) The side with the better pawn structure on the other wing
C) The side with the extra tempo, regardless of pieces
D) Nobody; open files favour the defender
Answer: A
Why: The break is the second step of a plan whose first step is placing pieces where the lines will open (Fischer's f4-f5, Capablanca's e4).

Position 3-A. King's Indian Defence, Mar del Plata structure, after 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ne1 Nd7 10.Be3 f5 11.f3 f4 12.Bf2 g5 (standard theory position). Black is coming on the kingside. What is White's correct plan?
FEN: r1bq1rk1/pppnn1bp/3p4/3Pp1p1/2P1Pp2/2N2P2/PP2BBPP/R2QNRK1 w - - 0 13
Solution: 13.Rc1
Side to move: White
Explanation: Race on the queenside: prepare c4-c5 against the base d6. 13.Rc1 puts the rook on the file that will open (engine line 13.Rc1 Ng6 14.c5). Alternatives: 13.Nd3 and 13.b4 (prepares c5 too) are of equal value. Defending passively on the kingside is wrong.

Position 3-B. Alekhine vs Nimzowitsch, San Remo 1930, after 10...Qd7. Black's French chain d5-e6 points to the queenside, where Black hoped to play. Find White's break that prepares to open the c-file.
FEN: rn3rk1/p2qnppp/bp2p3/1NppP3/3P1P2/2P2N2/PP1Q2PP/R3KB1R w KQ - 3 11
Solution: 11.a4
Side to move: White
Explanation: 11.a4! and then 12.b4 attack Black's c5 pawn and open the c-file for White's rooks; it later became the c-file of Alekhine's gun. Unique: other moves are about 0.8 pawns worse.

**Checkpoint 4: Outposts**

Q1. Which square is a true outpost for a White knight?
A) Any square in the centre
B) A square on Black's half of the board that no Black pawn can ever attack
C) A square defended by White's queen
D) Any square on the 7th rank
Answer: B
Why: The definition depends on enemy pawns. If a pawn can eventually kick the knight, the square is not an outpost.

Q2. Why are knights usually the best pieces for outposts?
A) Because they are worth more than bishops
B) Because they are short-range and need advanced safe squares to be strong, and on such squares they cannot be blocked
C) Because they move in straight lines
D) Because they cannot be captured
Answer: B
Why: A bishop or rook can act from far away; a knight gains most from standing close to the action on a square where it cannot be chased.

Q3. Your knight sits on d5 (no Black pawn can attack it). Which enemy pieces should you most want to trade or drive away?
A) His rooks
B) His knights and his light-squared bishop
C) His dark-squared bishop
D) His king
Answer: B
Why: Only knights and the light-squared bishop can challenge a knight on the light square d5. Kasparov's ...b4 (chasing the c3 knight) and Smyslov's Bxc4 and Bxf6 follow this rule.

Q4. Black plays ...e5 in the Sicilian. Which square has become a permanent hole?
A) e4
B) d5
C) f5
D) c4
Answer: B
Why: Black's c- and e-pawns can no longer cover d5 (the c-pawn was traded on d4, the e-pawn went past). Smyslov's game shows what White does with it.

Q5. Your knight needs four moves to reach a great outpost, and nothing is happening in the position. What is correct?
A) Never spend four moves on one piece
B) Spend the moves if the position is closed or quiet and the outpost is permanent
C) Only if the opponent offers a draw
D) Exchange the knight instead
Answer: B
Why: Outposts are permanent advantages. In quiet positions a long knight route is often the best plan (Silman: a knight on the 4th-6th rank can equal or outplay a bishop).

Position 4-A. Smyslov vs Rudakovsky 1945, after 14...Qxc4. White wants a knight on d5. Which move works toward it?
FEN: r4rk1/pp2bppp/3p1n2/4pP2/2q1P3/2N1B3/PPP3PP/R3QRK1 w - - 0 15
Solution: 15.Bg5
Side to move: White
Explanation: 15.Bg5! threatens Bxf6, removing the last knight that guards d5. Unique: next best (15.b3) is about 0.35 pawns worse.

Position 4-B. Karpov vs Kasparov 1985, game 16, after 17.Nab1. Black's knight sits on d3. How does Black keep it there?
FEN: r2qr1k1/5ppp/p4n2/1pbP1bB1/8/2Nn1B2/PP1Q1PPP/1N1R1RK1 b - - 3 17
Solution: 17...b4
Side to move: Black
Explanation: Push the c3 knight away so it can never reach e4 or e2 to challenge the d3 knight. Kasparov played 17...h6 first and 18...b4 next move; Stockfish rates 17...b4 and 17...h6 practically equal (about +1.4 to +1.5 for Black). Both keep the octopus alive, and both lead to ...b4.

**Checkpoint 5: Key files and diagonals**

Q1. You control the only open file with one rook. Your opponent puts a rook on it to trade. What is usually best?
A) Trade immediately
B) Double your rooks (or support the entry square) so the trade leaves you in control
C) Leave the file
D) Push a pawn onto the file
Answer: B
Why: File control is decided by numbers. If he trades your only rook, the file becomes his or neutral.

Q2. What is "Alekhine's gun"?
A) Two bishops on the long diagonals
B) Two rooks doubled on a file with the queen behind them
C) A queen and knight attack on the king
D) A pawn storm on the h-file
Answer: B
Why: Named after Alekhine vs Nimzowitsch, San Remo 1930; the name was popularised by Jeremy Silman.

Q3. Why is a rook on the 7th rank so strong?
A) It protects its own king
B) It attacks pawns still on their starting squares from the side and cuts the enemy king off on the back rank
C) It cannot be captured
D) It controls the long diagonal
Answer: B
Why: Pawns on the 7th rank can only be defended by pieces, and the king is confined to the 8th rank (Capablanca vs Tartakower).

Q4. Your opponent is about to take the only open file and you cannot contest it with a rook. What can you do?
A) Nothing
B) Block the file with a minor piece or a pawn, or cover every entry square
C) Resign
D) Push your king to the file
Answer: B
Why: Karpov's 24.Ba7 against Unzicker shows the idea from the other side: a piece placed on the file can make it useless for the opponent's rooks.

Q5. Your king is castled with a fianchetto (pawns f7, g6, h7, bishop g7). Your opponent offers a trade of dark-squared bishops with Bh6. Why should you be careful?
A) Bishops are worth more than knights
B) Without the g7 bishop the long diagonal and the dark squares f6, g7 and h6 around your king have no guard
C) It loses a pawn by force
D) It is illegal
Answer: B
Why: The fianchettoed bishop is the defender of the long diagonal; once it goes, a queen on the diagonal (Practice P1) or on h6 becomes very dangerous.

Position 5-A. Karpov vs Unzicker, Nice 1974, after 25...Qe7. White owns the a-file. Find the natural move.
FEN: r1rq1bk1/Bnnb1p1p/3p2p1/1p1Pp3/1Pp1P3/2P2NNP/R1BQ1PP1/4R1K1 w - - 6 26
Solution: 26.Rea1
Side to move: White
Explanation: Double the rooks on the open a-file behind the bishop that blocks it. Engine: 26.Rea1 is best (about +1.35); 26.Nh2 and 26.h4 are close. All keep a lasting bind.

Position 5-B. Capablanca vs Tartakower, New York 1924, after 29...Kf8. White has the only open file. Where does the rook go?
FEN: 5k2/p1p5/1p3rp1/n2p4/P2P1P2/2PB2P1/6K1/7R w - - 2 30
Solution: 30.Rh7
Side to move: White
Explanation: 30.Rh7! reaches the seventh rank, attacks c7 and confines Black's king. Best; 30.Rh8+ is about 0.3 pawns weaker.


---

## Topic: Essential Endgames  (Level 2 Intermediate, site id l2m3)

Who this is for: players rated about 900-1400 who can already mate with king and queen or king and rook, and now keep reaching endings with a few pawns and a rook each. This topic teaches the five pieces of endgame "theory" that every strong player knows by heart, and, more importantly, the reasons behind them, so you can use them in positions that are not exactly the textbook diagram.

The big idea in one paragraph. In the endgame the king becomes a fighting piece, single tempi decide games, and most practical endings can be steered into (or away from) a small number of known positions. Grandmaster coaches therefore teach the endgame in two layers. Layer one is a handful of exact positions you must know cold: king and pawn against king, the Lucena position, the Philidor position, queen against a pawn on the seventh rank. Layer two is the set of ideas that explain them: key squares, opposition, corresponding squares and triangulation, the "bridge", checking from behind and from the long side, stalemate defences. GM Mark Dvoretsky's "Endgame Manual" opens with exactly these pawn-ending ideas (key squares, opposition, triangulation, corresponding squares), and GM Jesus de la Villa's "100 Endgames You Must Know" lists the same core positions as the first things to master. GM Mikhail Shereshevsky's "Endgame Strategy" adds the practical rules that sit on top: centralise the king, do not hurry, think in schemes. Every position below comes from a real game or is clearly labelled as a study or teaching position, and every move was checked with Stockfish 16.

The five parts:
1. Opposition and key squares (with the rule of the square and the rook-pawn exception)
2. Triangulation and corresponding squares
3. The Lucena position (winning rook and pawn against rook)
4. The Philidor position (drawing rook and pawn against rook), plus the short-side and back-rank defences
5. Queen against a pawn on the seventh rank

How they connect: parts 1 and 2 are the language of every pawn ending, and pawn endings are where rook endings go when the rooks come off. Parts 3 and 4 are the two end points of almost every rook ending with one pawn: if the attacker reaches the Lucena he wins, if the defender reaches the Philidor (or a correct side-checking set-up) he draws. Part 5 is where a pawn race ends: one side queens, the other has a pawn on the seventh, and you must know at once whether it is a win or a draw.

---

### 1. Lesson

**Part 1: Opposition and key squares**

Board: teaching position (king and pawn against king, the pawn behind its king).
FEN: 8/8/4k3/8/8/3PK3/8/8 w - - 0 1
Solution: 1.Ke4 Kd6 2.Kd4 Kc6 3.Ke5
Side to move: White
Moves to show: 1.Ke4! (takes the opposition) Kd6 2.Kd4! (takes it again) Kc6 3.Ke5 and White's king stands on a key square; the pawn will queen. 1.Kd4? Kd6 and 1.d4? Kd5 only draw. 1.Ke4 is the only winning move.

Text:
Start with the goal, not with the opposition. In king and pawn against king the pawn does not queen by running; it queens because the attacking king escorts it. For every pawn there are a few "key squares": if the attacking king reaches any one of them, the pawn promotes no matter who is to move. For a pawn on its 2nd, 3rd or 4th rank the key squares are the three squares two ranks in front of it (for a pawn on d3 that is c5, d5 and e5; for a pawn on e4 it is d6, e6 and f6). For a pawn on the 5th or 6th rank there are six key squares: the three squares directly in front of it and the three beyond those (for e5: d6, e6, f6, d7, e7, f7). A rook pawn is the exception: its only key squares are the two squares on the next file that touch the queening square (b7 and b8 for an a-pawn), and if the defending king reaches the corner or the squares around it the game is a draw. This is how de la Villa, Silman and Mueller and Lamprecht all teach it, and Yuri Averbakh put it in one sentence: the opposition is only a means of reaching the key squares.

Opposition is the tool. Two kings stand "in opposition" when they are on the same file or rank with exactly one square between them; the player who is NOT to move "has the opposition", because the other king must give way. On the board, 1.Ke4! puts the kings face to face with Black to move. Black must step aside, and the white king steps forward on the opposite side: 1...Kd6 2.Kd4! (opposition again, still Black to move) 2...Kc6 3.Ke5 and the king has reached a key square of the d3-pawn (2...Ke6 3.Kc5 is the mirror image). This stepping round the enemy king is called outflanking. Notice what White did NOT do: 1.d4? hands the opposition to Black (1...Kd5) and 1.Kd4? lets Black take it (1...Kd6). Pawn moves are your spare tempi; spend them only when you need to give the move back to the opponent.

The defender plays the mirror game. Against a pawn on the 2nd to 4th rank his king stays directly in front of it and takes the opposition every time the attacker comes close; when the attacking king reaches the 5th rank with the pawn still behind, the defender must answer on the same file at once. A useful rule follows: if the attacking king stands on the 6th rank in front of its pawn (not a rook pawn), it wins whoever is to move, because the king already stands on a key square. If the attacking king is directly in front of a pawn that is still two ranks behind, the result depends on the move: whoever has the opposition decides it.

Two more tools complete the picture. Distant opposition: kings on the same file or rank with an odd number of squares between them (3 or 5); the player not to move holds it and can turn it into the close opposition as the kings approach. Diagonal opposition: kings on the same diagonal with one square between them; it is used to switch into the normal opposition from the side. And the rule of the square, for a lone king chasing a passed pawn: draw a square from the pawn to its queening rank; if the defending king can step inside it, the king catches the pawn. A pawn still on its 2nd rank counts as if it stood on the 3rd, because it can make a double step.

Remember:
- Think "key squares first". The opposition is only the way to reach them.
- Pawn on rank 2-4: the three squares two ranks ahead are key. Pawn on rank 5-6: the six squares on the next two ranks. Rook pawn: only b7/b8 (g7/g8), and the corner draws.
- The player not to move has the opposition. Win it with king moves; keep pawn moves as spare tempi.
- King on the 6th in front of its pawn (not a rook pawn) wins with either side to move.
- Rule of the square: a pawn on its starting rank counts from one rank further forward.

**Part 2: Triangulation and corresponding squares**

Board: Carlsen vs Firouzja, Norway Chess, Stavanger 2024. Position after 80...Kf8 (the rooks had just been traded on move 78).
FEN: 5k2/8/5P1p/4K2P/8/8/8/8 w - - 0 81
Solution: 81.Kf4 Ke8 82.Ke4 Kf8 83.Ke5
Side to move: White
Moves to show: 81.Kf4! Ke8 82.Ke4 and Black resigned, because after 82...Kf8 83.Ke5 the diagram position comes back with Black to move. (Several other king moves also win; the triangle is the cleanest way and is what Carlsen played.)

Text:
Some positions are mutual zugzwang: whoever has to move spoils his position. In the diagram, if it were Black to move he would have to let the white king through (for example ...Kf7 Kf5, or ...Ke8 Kf5 and Kg6 wins the h6-pawn). With White to move the same position is not yet won by a direct king move, because Black can keep answering. So White needs to "pass" the move to Black. You cannot pass in chess, but a king can lose a tempo by walking round three squares that form a triangle (here e5-f4-e4-e5) and come back to the same square in three moves, while the defending king needs two squares to answer in two moves. The f6-pawn is the hidden hero: it takes e7 and g7 away from Black's king, so Black has no matching triangle of his own. Firouzja's error was one move earlier (77...Rxd6?? giving up the rooks); GM Alex Fishbein and GM Luke McShane both point out that keeping the rooks (77...Rb1) would have held.

Corresponding squares is the general theory behind triangulation and opposition. Two squares "correspond" when, if the attacking king stands on one, the defending king must stand on the other to hold. Ordinary opposition is the simplest case of it (attacker on e4, defender on e6). In complicated pawn endings, strong players find the correspondence by working backwards: first mark the key squares the attacker wants to reach, then mark the squares from which the attacker threatens to reach them in one move and the defender's only answers to each, and so on. If, from some square, the attacker has a choice of two ways to reach the next threat and the defender has only one answer square for both, the attacker can triangulate and win. Dvoretsky's Manual and Mueller and Lamprecht's "Secrets of Pawn Endings" both teach the method this way, and GM Sundararajan Kidambi's ChessBase article shows it working even with a knight against a bishop.

How to recognise that you need triangulation: (1) you are winning only if the opponent is to move in the current position; (2) your king has three free squares near the critical square and the enemy king has fewer, usually because of the edge of the board or a pawn that takes squares away; (3) you have no spare pawn move to change the move order. Then walk the triangle. As a defender, the warning sign is the opposite: if your king is short of squares, do not let the game reach a mutual zugzwang where the opponent has a triangle and you do not.

The most famous example of the theory is the composed study by World Champion Emanuel Lasker and Gustavus Reichhelm (1901), Example 2.1 below. White wins only with 1.Kb1!, and each of the first seven king moves is the only winning one; the squares the two kings must shadow look nothing like the simple opposition, which is exactly why the method of corresponding squares was invented.

Remember:
- Triangulation = losing a move with the king, by walking round a triangle while the enemy king can only shuttle between two squares.
- It works only when the defender has fewer good squares (edge of the board, own or enemy pawns in the way).
- Corresponding squares: for each square of the attacking king, the one square where the defender must be. Opposition is the simplest pair.
- First check: "If it were his move here, would I win?" If yes, look for a way to give him the move.

**Part 3: The Lucena position**

Board: classic theoretical position: Lucena (pawn on the seventh, defending king cut off by one file). This is the d-pawn version of the position on Wikipedia's Lucena page, shifted two files.
FEN: 3K1k2/3P4/8/8/8/8/2r5/4R3 w - - 0 1
Solution: 1.Rf1+ Kg7 2.Rf4 Rc1 3.Ke7 Re1+ 4.Kd6 Rd1+ 5.Ke6 Re1+ 6.Kd5 Rd1+ 7.Rd4
Side to move: White
Moves to show: 1.Rf1+ Kg7 2.Rf4! Rc1 3.Ke7 Re1+ 4.Kd6 Rd1+ 5.Ke6 Re1+ 6.Kd5 Rd1+ 7.Rd4, the "bridge"; the pawn queens. (1.Re4 first also wins.)

Text:
The Lucena is the position that every rook ending with an extra pawn is trying to reach. Its ingredients: the pawn is on the 7th rank (not a rook pawn), the attacking king stands on the queening square in front of it, the attacking rook cuts the defending king off by at least one file, and the defending rook is checking from the other side. The name is a historical accident: the position is not in Lucena's book of 1497; it was first published by Salvio in 1634, who credited Scipione Genovino. What matters is the plan, which Nimzowitsch named "building a bridge".

The problem is that White's king is stuck: if it steps out, the black rook checks it from the side and from behind, and if it walks away from the pawn, the black rook takes the pawn. So the method has three steps. Step one, if the defending king is right next to the cutting file, drive it one file further away with a check (1.Rf1+ Kg7), so that it can no longer reach the pawn once your king steps out. Step two, put your rook on the 4th rank (2.Rf4!), five ranks below your king. Step three, step out with the king on the side away from the black rook, and walk down towards your rook: Black's rook checks along the files, and when your king reaches the 5th rank you interpose the rook on the 4th (7.Rd4). The rook now shields the king from the last check and the pawn queens. The rook goes to the 4th rank precisely because the king needs room to come down to the 5th; GM Daniel Naroditsky uses the same 4th-rank bridge (from Black's side, ...Re5) in his article on the two rook endings you must know.

Typical mistakes are easy to list and costly: stepping out with the king before driving the defending king away (Black's king then attacks the pawn); putting the rook on the wrong rank, so that the king has no square to interpose from; and, the most common club error, putting the rook where it can be taken with a skewer or "desperado" trick (Example 3.2: after 5...Ke6 the natural 6.Rd5?? allows 6...Rxb7!, because if 7.Kxb7 Black plays 7...Kxd5). Also remember when the Lucena does NOT work: with a rook pawn the attacking king cannot step out to the other side, and the position is normally a draw unless the defending king is cut off much further away.

Know the second winning method too. With a bishop pawn or a central pawn there is a simpler technique: bring the rook round behind the defending rook's checking file, for example with the rook to the 8th rank next to your king, so that the checks run out after a couple of king moves (Wikipedia's "simple method" for central and bishop pawns). With a knight pawn, Bent Larsen showed another practical method against Walter Browne in Las Palmas 1982 (Example 3.3): the king hides in the corner beside the pawn and the rook covers the last checks from the side.

Remember:
- Lucena = pawn on the 7th, your king on the queening square, enemy king cut off by a file, not a rook pawn: it is a win.
- Push the enemy king one more file away with a check if it is next to the cutting file.
- Rook to the 4th rank, then king out on the side away from the enemy rook, walking towards your rook.
- Block the last check on the 4th rank: that is the bridge.
- Before every rook move, check for skewers and for "...Rxpawn, Kxrook, ...Kxrook".

**Part 4: The Philidor position (and the long side)**

Board: classic theoretical position: Philidor (1777). Black defends.
FEN: 4k3/R7/7r/3KP3/8/8/8/8 b - - 0 1
Solution: 1...Rb6 2.e6 Rb1 3.Kd6 Rd1+ 4.Ke5 Re1+ 5.Kd6 Rd1+
Side to move: Black
Moves to show: 1...Rb6 (any rook move along the 6th rank keeps the barrier) 2.e6 Rb1! (the moment the pawn steps onto the 6th rank the rook goes to the far end) 3.Kd6 Rd1+ 4.Ke5 Re1+ 5.Kd6 Rd1+ with endless checks from behind: draw.

Text:
The Philidor position is the defender's mirror image of the Lucena: the drawing set-up to know when you are a pawn down in a rook ending and your king has got in front of the pawn. The two rules are short. First, while the pawn is still on the 5th rank, keep your rook on your 3rd rank (the 6th rank for a White attacker), so that the attacking king cannot reach the 6th rank. Your king stays on the queening square or next to it. Second, as soon as the pawn advances to the 6th rank, the attacking king has lost its shelter: the pawn now stands where the king wanted to go. At that moment move your rook to the far end of the board (your 1st or 2nd rank from the attacker's side, i.e. b1 here) and give checks from behind. The king cannot escape them because the pawn on the 6th no longer covers it, and if it walks towards the rook it leaves the pawn.

Why it works: the attacker needs two things to win, a king on the 6th rank and a threat of mate on the back rank. The rook on the 3rd rank denies the first; checking from behind once the pawn has advanced denies the king any shelter. Most losses happen through passivity. A defender who keeps the rook on the back rank against a central or bishop pawn lets the attacking king reach the 6th, and then the double threat of mate and promotion wins (Example 4.1). Another frequent error is checking too early from close range, which only drives the attacking king where it wants to go.

When your king has already been pushed off the queening file, you need the second defence: the long-side / short-side rule. Every pawn divides the board into a short side (fewer files) and a long side (more files). The defending king should go to the short side, and the defending rook to the long side, because side checks need distance: they normally require at least three empty files between the checking rook and the pawn, otherwise the attacking king simply walks up to the rook. In Example 4.3 the only drawing move is the king move to the short side (2...Kg8!); the natural 2...Ke8? goes to the long side, blocks the rook's checking room and loses.

The back-rank defence (king in front of the pawn, rook on the back rank) is the exception that does hold, but only against a knight pawn or rook pawn. There the attacking rook has no room on the far side of the pawn to give a decisive check, so the passive defence draws (Example 4.2). Against centre and bishop pawns, use Philidor. As GM Surya Ganguly warns in his ChessBase lesson, half-remembered theory is dangerous: learn why the rook stands on the 3rd rank and when it must leave, not just the diagram.

Remember:
- King in front of the pawn, rook on your 3rd rank while the pawn is on the 5th.
- The moment the pawn reaches the 6th, rook to the far end and check from behind.
- Offer a rook trade only if the king-and-pawn ending is a draw for you (check the key squares first).
- King cut off from the queening square: king to the short side, rook to the long side (at least three files from the pawn).
- Back-rank defence draws only against knight and rook pawns.

**Part 5: Queen against a pawn on the seventh**

Board: teaching position: queen against a centre pawn on the seventh, attacking king far away.
FEN: 7K/8/8/8/8/8/3pk3/6Q1 w - - 0 1
Solution: 1.Qg4+ Ke1 2.Qe4+ Kf1 3.Qd3+ Ke1 4.Qe3+ Kd1 5.Kg7
Side to move: White
Moves to show: 1.Qg4+ Ke1 2.Qe4+ Kf1 3.Qd3+ Ke1 4.Qe3+! Kd1 (forced: the black king must block its own pawn) 5.Kg7, and White repeats the cycle (checks until the king is in front of the pawn, then one king step closer) until the king arrives and helps mate. (1.Qg2+ and 1.Qh2+ also win.)

Text:
Pawn races often end with one side queening while the other has a pawn on the 7th rank, supported by its king. The result depends almost entirely on the file of the pawn. Against a centre pawn (d, e) or a knight pawn (b, g) the queen wins even with the attacking king far away. The method is mechanical: give checks, or attack the pawn with a pin, so that the defending king is forced to step onto the queening square in front of its own pawn. In that moment the pawn cannot promote, and White gets one free move: bring the king one square closer. Then start again. After a few cycles the king arrives, the pawn falls and mate follows.

Against a bishop pawn (c, f) and a rook pawn (a, h) the same method fails because of stalemate. With a c-pawn on c2 the defending king does not go in front of the pawn; it runs to the corner a1, leaving the pawn hanging, and if the queen takes on c2 it is stalemate (Example 5.1). With an a-pawn on a2 the defending king hides in front of its pawn on a1 and is already stalemated, so the queen can never use the free move the method needs (Example 5.3). So the stronger side has no time to bring the king.

The exception is the one that decides practical games: if the attacking king is already close, bishop and rook pawns lose as well, because the king does not need many free moves (Examples 5.2 and 5.4). The exact winning zone depends on where the queen and the kings stand; the practical rule taught by de la Villa and in Wikipedia's queen-versus-pawn article is that the king must be close enough to join the mating net within a move or two. Count it concretely every time. Finally, extra pawns change the stalemate tricks completely: in Yu Yangyi vs Harikrishna, Shenzhen 2019 (Example 5.5), White's extra h-pawn meant that a stalemate defence was no longer available, and one careless pawn push lost the game.

Remember:
- Pawn on the 7th: centre and knight pawns lose to a queen; bishop and rook pawns draw if the attacking king is far.
- Method: check or pin until the king blocks its own pawn, then one king move closer; repeat.
- Bishop pawn trick: king to the corner, Qxpawn is stalemate. Rook pawn trick: king in front of the pawn in the corner.
- A nearby attacking king beats the tricks: count the moves.
- Extra pawns remove stalemate, for both sides.

---

### 2. Examples

**Part 1 examples: opposition, key squares, the square**

**Example 1.1: the king that catches two birds**
Source: Richard Reti, study, 1921 (classic composed study).
FEN: 7K/8/k1P5/7p/8/8/8/8 w - - 0 1
Solution: 1.Kg7 h4 2.Kf6 Kb6 3.Ke5 Kxc6 4.Kf4
Side to move: White
Explanation: White's king is outside the square of the h-pawn and Black's king is two steps from the c6-pawn, yet 1.Kg7! draws (it is the only drawing move; 1.c7? Kb7 and 1.Kh7? lose). The king walks along the diagonal, which is just as fast as walking along the file, and threatens two things at once: to enter the square of the h-pawn and to support its own pawn. If 2...h3 3.Ke7 h2 4.c7 Kb7 5.Kd7 both sides queen. If 2...Kb6, 3.Ke5! Kxc6 4.Kf4 and the king is now inside the square of the h-pawn. The lesson for the rule of the square: count king moves, not distances in a straight line.

**Example 1.2: zugzwang decides who reaches the key squares**
Source: teaching position (key squares of a pawn on its 3rd rank).
FEN: 8/8/3k4/8/3K4/3P4/8/8 b - - 0 1
Solution: 1...Kc6 2.Ke5 Kd7 3.Kd5
Side to move: Black
Explanation: White's king is already in front of its pawn and the kings are in opposition with Black to move, so White has the opposition. Black must step aside and White steps forward on the other side: 1...Kc6 2.Ke5 (a key square of the d3-pawn: c5, d5, e5) and the pawn will queen (1...Ke6 2.Kc5 is the same). With White to move the same position is a draw (Black keeps answering Kd6 to every approach). This is the cleanest picture of "the player not to move has the opposition".

**Example 1.3: outflanking with the pawn on the 2nd rank**
Source: teaching position. Start: White Ke3, Pe2; Black Ke5, Black to move. Black played 1...Kd5 (every Black move loses).
FEN: 8/8/8/3k4/8/4K3/4P3/8 w - - 1 2
Solution: 2.Kf4 Ke6 3.Ke4
Side to move: White
Explanation: The key squares of the e2-pawn are d4, e4 and f4. With Black to move in the starting position, Black had to give way (1...Kd5), and White steps diagonally onto f4, a key square: 2.Kf4! (2.Kd3 also wins, Stockfish rates them equal). After 2...Ke6 3.Ke4 Kd6 4.Kf5 the king marches in front of its pawn. Stockfish confirms that in the starting position every Black move loses. Note the trap for the attacker: with White to move in the starting position it is a draw, because the white king on e3 stops the pawn from making a single step, so White has no spare tempo and Black keeps the opposition. Lesson: a pawn behind its king gives spare tempi only if the square in front of it is free.

**Example 1.4: the rook-pawn draw**
Source: classic theoretical position (rook pawn, stalemate).
FEN: k7/8/K7/P7/8/8/8/8 w - - 0 1
Solution: 1.Kb6 Kb8 2.a6 Ka8
Side to move: White
Explanation: White's king stands on the 6th in front of... nothing useful: with a rook pawn the king cannot go round the side of the pawn that is the edge of the board. After 2...Ka8, 3.a7 is stalemate and 3.Kb5 Kb8 gets nowhere. Every rook-pawn ending where the defending king reaches the corner (or the c7/c8 squares controlling b8) is a draw. That is why de la Villa lists the rook pawn as the first exception to learn.

**Example 1.5: Gligoric vs Fischer, Candidates Tournament (Yugoslavia) 1959, round 25**
Source: Gligoric vs Fischer, Bled-Zagreb-Belgrade Candidates 1959. Position after 57.Kc4 (the game reached a pawn ending after 56.Rxc8 Kxc8).
FEN: 2k5/8/8/8/1PK5/8/8/8 b - - 1 57
Solution: 57...Kb8 58.Kc5 Kc7 59.Kb5 Kb7
Side to move: Black
Explanation: The key squares of the b4-pawn are a6, b6 and c6. Fischer found the only drawing move, 57...Kb8! Stockfish confirms that 57...Kb7? 58.Kb5 and 57...Kc7? 58.Kc5 lose: White gets the opposition on the 5th rank and walks to a key square. From b8 Black can answer Kb5 with ...Kb7 and Kc5 with ...Kc7, taking the opposition whichever way White goes. The game was drawn after 59...Kb7. Coaches use this to show the defender's version of the opposition: when the attacking king is on the 4th rank, stay two ranks behind on the right square, ready to oppose.

**Part 2 examples: triangulation and corresponding squares**

**Example 2.1: Lasker and Reichhelm, 1901**
Source: Emanuel Lasker and Gustavus Reichhelm, composed study, 1901 (analysed by Halberstadt and Duchamp, 1932; Wikipedia "Corresponding squares").
FEN: 8/k7/3p4/p2P1p2/P2P1P2/8/8/K7 w - - 0 1
Solution: 1.Kb1 Kb7 2.Kc1 Kc7 3.Kd1 Kd8 4.Kc2 Kc8 5.Kd2 Kd7 6.Kc3 Kc7 7.Kd3
Side to move: White
Explanation: White's targets are the pawns on a5 and f5; the key squares are b5 (to win a5) and g5/e5 (to win f5). The kings fight over the corresponding squares around them, and only 1.Kb1! wins; Stockfish confirms 1.Kb2? and 1.Ka2? draw. After 7.Kd3 Black is in zugzwang: 7...Kb6 or 7...Kb7 allows 8.Ke3 and the king goes to g5, while other moves let the king go c4-b5. Wikipedia notes that each of White's first seven moves is the only winning one. With Black to move in the starting position, 1...Kb8 or 1...Kb7 holds (see Checkpoint 2), which proves that the whole fight is about who has to move.

**Example 2.2: Carlsen vs Firouzja, Norway Chess, Stavanger 2024**
Source: Carlsen vs Firouzja, Norway Chess 2024. Position after 79...Ke7, eight moves after the losing rook trade 77...Rxd6?? 78.Kxd6.
FEN: 8/4k3/7p/4KP1P/8/8/8/8 w - - 0 80
Solution: 80.f6+ Kf8 81.Kf4 Ke8 82.Ke4
Side to move: White
Explanation: 80.f6+! fixes the black king on the back rank: e7 and g7 are now covered by the pawn, so Black has only e8, f8, f7 and g8. Then Carlsen walked the triangle e5-f4-e4 (81.Kf4 Ke8 82.Ke4) and Black resigned, because 82...Kf8 83.Ke5 gives the position after 80...Kf8 with Black to move, and the white king reaches f5 and g6 to win the h6-pawn. Stockfish shows several other king moves also win here, but the triangle is the clearest and is what Carlsen played. GM Alex Fishbein's summary: make a triangle with the king, always eyeing, but not stepping on, f5.

**Example 2.3: corresponding squares in defence (Gligoric vs Fischer again)**
Source: Gligoric vs Fischer, Candidates 1959, position after 56.Rxc8 Kxc8.
FEN: 2k5/8/8/8/1P6/1K6/8/8 w - - 0 57
Solution: 57.Kc4 Kb8
Side to move: White
Explanation: Example 1.5 seen as corresponding squares. When White's king is on c4, Black's king must be on b8; when it is on b5, Black must be on b7; when it is on c5, Black must be on c7. These pairs are the corresponding squares of this ending, and Black can always reach the right partner square in time because b8 touches both b7 and c7. Practising this pair-by-pair thinking is the bridge between the simple opposition and studies like Lasker-Reichhelm.

**Part 3 examples: the Lucena position**

**Example 3.1: the Lucena position, standard method**
Source: classic theoretical position: Lucena (as given on Wikipedia's Lucena position page, from de la Villa and Silman).
FEN: 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1
Solution: 1.Rd1+ Ke7 2.Rd4 Ra1 3.Kc7 Rc1+ 4.Kb6 Rb1+ 5.Kc6 Rc1+ 6.Kb5 Rb1+ 7.Rb4
Side to move: White
Explanation: Black's king on d8 controls c7, so White first pushes it away with 1.Rd1+. Then 2.Rd4! puts the rook on the 4th rank. The king steps out to c7 (on the side away from the black rook) and walks down: c7-b6-c6-b5. Black's checks run out when White interposes 7.Rb4, the bridge. Stockfish shows mate in about twenty moves throughout.

**Example 3.2: the trap inside the Lucena**
Source: classic theoretical position: Lucena sideline (Wikipedia, Lucena position: Black stops checking with 5...Ke6, White answers 6.Rd6+ Ke7).
FEN: 8/1P2k3/2KR4/8/8/8/8/1r6 w - - 2 7
Solution: 7.Rd5 Rc1+ 8.Kb6 Rb1+ 9.Rb5
Side to move: White
Explanation: In Example 3.1, Black can stop checking with 5...Ke6 (instead of 5...Rc1+), attacking the rook's future squares. The natural 6.Rd5?? then throws the win away: 6...Rxb7! and if 7.Kxb7 Kxd5 (Stockfish: 0.00). The textbook answer is 6.Rd6+! Ke7 (the diagram) and only now 7.Rd5!, building the bridge one rank higher: 7...Rc1+ 8.Kb6 Rb1+ 9.Rb5 (Stockfish: 7.Rd5 is the best move, mate in about 18). At move 6, Stockfish also wins with quiet rook moves along the 4th rank (6.Ra4, 6.Rh4, 6.Rc4) and even likes 6.Ra4 slightly more than 6.Rd6+; every one of them works because the rook stays away from the black king. The one move to avoid is the one that puts the rook next to the black king without a check.

**Example 3.3: Larsen vs Browne, Las Palmas 1982 (knight pawn)**
Source: Larsen vs Browne, Las Palmas 1982, 1-0 (moves from Wikipedia, Rook and pawn versus rook endgame). Position after 76...Ke7.
FEN: 8/4k3/6PK/8/8/8/r7/5R2 w - - 1 77
Solution: 77.g7 Rh2+ 78.Kg6 Rg2+ 79.Kh7 Rh2+ 80.Kg8
Side to move: White
Explanation: With a knight pawn the bridge is not the only way. Larsen's rook on f1 cuts the black king off along the f-file; the pawn goes to g7 and the king hides on g8 in front of it. Black's checks from the h-file run out once the king reaches g8, and White followed with 81.Rh1, covering the h-file so the king can step out to h7/h8 and the pawn queens. Stockfish rates White as clearly winning at every move (it slightly prefers 77.Rh1 first, both win). The general lesson: once the defending king is cut off and your king shelters on the queening square, any way of blocking the last checks wins.

**Example 3.4: why the rook pawn is different**
Source: teaching position (rook pawn, defending king near the corner).
FEN: K7/P1k5/8/8/8/8/7r/1R6 w - - 0 1
Solution: 1.Rc1+ Kb6 2.Kb8 Rh8+ 3.Rc8 Rxc8+ 4.Kxc8 Kxa7
Side to move: White
Explanation: White's king is stuck on a8: there is no file on the far side of the a-pawn for it to step out to, and the black king on c7/b6 guards b7 and b8. If White's rook leaves the b-file the black king returns to b7 or b8. The draw is total (Stockfish 0.00 for every move). This is why the Lucena conditions exclude the rook pawn, and why with a rook pawn the defending king must be cut off much further away before the stronger side has real winning chances.

**Part 4 examples: the Philidor position, the long side, the back rank**

**Example 4.1: passive defence against a centre pawn loses**
Source: teaching position (back-rank defence against a centre pawn).
FEN: 1r2k3/R7/4K3/4P3/8/8/8/8 w - - 0 1
Solution: 1.Kf6 Rb3 2.Ra8+ Kd7 3.e6+ Kd6 4.Ra6+ Kc5 5.e7
Side to move: White
Explanation: This is what Philidor's 3rd-rank rook prevents. White's king already stands on the 6th rank and the black rook sits passively on the back rank. 1.Kf6! (threatening 2.Ra8+ and 3.e6) wins; Stockfish gives a decisive advantage. Black's rook can check from the side but the white king hides behind the pawn, and the mate threat on the 8th rank ties Black's king down. The same picture with the black rook on b6 one move earlier would be a draw.

**Example 4.2: the back-rank defence holds against a knight pawn**
Source: teaching position (back-rank defence, knight pawn).
FEN: 1r4k1/R7/5K2/6P1/8/8/8/8 w - - 0 1
Solution: 1.g6 Rb6+ 2.Kg5 Rb8
Side to move: White
Explanation: Same idea as Example 4.1, shifted to the g-file, but now it is a draw: Stockfish gives 0.00 for White's best moves (1.g6, 1.Ra6, 1.Rg7+). After 1.g6 Black checks from the side and returns to the back rank; White's rook has no room on the far side of the pawn (only the h-file) to combine mate threats with the king. The defence still needs care: after 1.Rg7+ Black should play 1...Kh8! (Stockfish 0.00), while 1...Kf8? loses to 2.Kg6! (Stockfish about +4.7), so even the "passive" defence has one only-move. That is why coaches say: back-rank defence works against knight and rook pawns, never against centre and bishop pawns once the attacking king reaches the 6th rank.

**Example 4.3: the short side (king to g8, not e8)**
Source: classic theoretical position (short-side defence; line as given in Wikipedia, Rook and pawn versus rook endgame).
FEN: 5k2/R7/5K2/5P2/8/8/8/5r2 b - - 0 2
Solution: 2...Kg8 3.Ra8+ Kh7 4.Rf8 Ra1 5.Re8 Rf1
Side to move: Black
Explanation: Black's king has been pushed off the queening file. The f-pawn's short side is the g- and h-files; the long side is a to e. 2...Kg8! goes to the short side, leaving the long side free for the rook: after 3.Ra8+ Kh7 4.Rf8 the rook swings to the a-file (4...Ra1!) to check from far away, and returns behind the pawn when needed (5...Rf1). Stockfish: 0.00. 2...Ke8? goes to the long side and loses (Stockfish about -5): 3.Ra8+ Kd7 4.Rf8! and the black king itself is now in the way of its rook's side checks.

**Example 4.4: Gligoric vs Fischer, Candidates 1959: the active rook saves the day**
Source: Gligoric vs Fischer, Candidates 1959, position after 52.Rc1. (Analysis by Fridrik Olafsson, as quoted in the Exeter Chess Club's game notes.)
FEN: 8/3k4/1K6/1p6/1P6/7r/8/2R5 b - - 2 52
Solution: 52...Rh5 53.Rc3 Kd8 54.Rc5 Rxc5 55.Kxc5 Kc7 56.Kxb5 Kb7
Side to move: Black
Explanation: 52...Rh5! is the only drawing move (Stockfish: 0.00; every other move about -5). The rook defends b5 from the side, and if White trades on c5 the pawn ending is a draw because Black's king takes the opposition (56...Kb7). Fischer played 52...Rh8?, and Olafsson showed that 53.Rc7+! (or 53.Rc5) would have won, the white rook shielding the king while it collects b5. Gligoric played 53.Kxb5?, and after 53...Rb8+! 54.Ka4 Ra8+ 55.Kb3 Rc8 56.Rxc8 Kxc8 Black reached the drawn pawn ending of Example 1.5. Two lessons from one game: in rook endings activity beats material, and the defender's best friend is a rook trade into a pawn ending he knows is drawn.

**Part 5 examples: queen against a pawn on the seventh**

**Example 5.1: the bishop-pawn stalemate trick**
Source: teaching position (queen against c-pawn, attacking king far away).
FEN: 7K/8/8/8/8/8/1kp5/7Q w - - 0 1
Solution: 1.Qb7+ Ka2 2.Qa6+ Kb2 3.Qb5+ Ka2 4.Qc4+ Kb2 5.Qb4+ Ka2 6.Qc3 Kb1 7.Qb3+ Ka1
Side to move: White
Explanation: White uses the normal method and forces the black king to b1, in front of the pawn. But on 7.Qb3+ Black does not block the pawn; he plays 7...Ka1!, abandoning it. 8.Qxc2 would be stalemate, and if the queen does anything else Black threatens ...c1=Q or ...Kb2 again. White never gets the free tempo to bring the king from h8. Stockfish: 0.00 for every White move.

**Example 5.2: the bishop pawn loses when the king is close**
Source: teaching position (queen against c-pawn, attacking king near).
FEN: 8/8/8/8/8/4K3/1kp5/7Q w - - 0 1
Solution: 1.Kd2 c1=Q+ 2.Qxc1+
Side to move: White
Explanation: Same pawn and black king, but White's king is on e3. 1.Kd2! (mate in 6) covers c1 and c2 directly, and the pawn is lost. A test with Stockfish on this exact set-up (queen on h1, Black king b2, pawn c2, White to move) shows White wins with the king on d1, e1, d2, e2, d3, e3, a4, b4 or c4, but only draws from f3, e4 or d4. The practical rule: count whether your king can reach the squares around the pawn (d2, b3) within one or two moves.

**Example 5.3: the rook-pawn stalemate trick**
Source: teaching position (queen against a-pawn, attacking king far away).
FEN: 7K/8/8/8/8/8/pk6/7Q w - - 0 1
Solution: 1.Qg2+ Kb1 2.Qf1+ Kb2 3.Qe2+ Kb1 4.Qd1+ Kb2 5.Qd2+ Kb1 6.Qb4+ Kc2 7.Qa3 Kb1 8.Qb3+ Ka1
Side to move: White
Explanation: With a rook pawn the black king hides in front of its pawn on a1. Now Black has no legal move except with the king, and the queen must always leave him one, otherwise it is stalemate. So White never gets the free move to bring the king. Stockfish: 0.00.

**Example 5.4: the rook pawn loses when the king is close**
Source: teaching position (queen against a-pawn, attacking king near).
FEN: 8/8/8/8/4K3/8/pk6/7Q w - - 0 1
Solution: 1.Qh2+ Kb3 2.Qh8 Kc4 3.Qa1
Side to move: White
Explanation: With the king on e4, White can afford to let the black king out of the corner. After 1.Qh2+ Black must choose: 1...Kb1 2.Kd3 brings the king into the mating net, while 1...Kb3 2.Qh8! controls the queening square along the long diagonal, and 3.Qa1 wins the pawn (mate in about 10 according to Stockfish). From f4, one square further, the same position is only a draw.

**Example 5.5: Yu Yangyi vs Harikrishna, Shenzhen Masters 2019, round 5**
Source: Yu Yangyi vs Harikrishna, Shenzhen Masters 2019 (annotated by GM Jacob Aagaard, ChessBase India). Position after 72...Kc4.
FEN: 5K2/5P2/6q1/8/2k4P/8/8/8 w - - 0 73
Solution: 73.Ke7 Qh7 74.Kf6
Side to move: White
Explanation: White has an f-pawn on the 7th (a bishop pawn, normally a draw) and an extra h-pawn. That extra pawn is a curse: it can move, so the stalemate tricks of Example 5.1 do not work. White had to stop the queen from reaching h7 with tempo, and the only drawing move was 73.Ke7! (Stockfish about 0.00), meeting 73...Qh7 with 74.Kf6!. In the game White played 73.h5?? and after 73...Qh7! 74.Ke8 Kd5 75.f8=Q Ke6 Black had a mating attack and won. Aagaard's verdict: without the h-pawn the stalemate idea would probably have held.

---

### 3. Notes

**How strong coaches teach this topic**
- Two layers. Exact positions you must know (key squares, Lucena, Philidor, queen against a 7th-rank pawn), and ideas that let you use them in other positions (opposition, corresponding squares, bridge, checks from behind, long side, stalemate). Dvoretsky's Manual and de la Villa's "100 Endgames You Must Know" both build their opening chapters from these positions. Sources: Dvoretsky's Endgame Manual excerpt (chapter headings: Key Squares, Opposition, Triangulation, Corresponding Squares; "Queen vs. Pawns: Knight or Center Pawn / Rook or Bishop Pawn"), https://shop.chess-tigers.de/cdn/shop/files/dem5_excerpt.pdf ; de la Villa, "100 Endgames You Must Know" excerpt (endings on the rule of the square, key squares, triangulation, queen against pawn, Philidor, Lucena, the long side, the king cut off on the back rank), https://shop.chess-tigers.de/cdn/shop/files/100endgames.pdf
- Shereshevsky's four principles of endgame play: centralisation of the king, the principle of two weaknesses, "do not hurry", and thinking in schemes. In these endings they appear as: bring the king first; in pawn endings, spare tempi are gold, so do not spend them early; in the Lucena and Philidor, picture the target set-up (the bridge, the rook behind the pawn) before calculating. Source: Shereshevsky, "Endgame Strategy" (New in Chess 2022 excerpt), https://www.newinchess.com/media/wysiwyg/product_pdf/9144.pdf
- GM Surya Ganguly (ChessBase) on why theory must be understood: in a real game a single "logical" move (77...Rb3 in Ganguly vs Nisipeanu, 2004) was the only losing move in a basic rook ending, and he warns that half-remembering a theoretical position is dangerous. https://en.chessbase.com/post/surya-ganguly-endgame-essentials-lucena

**Part 1: opposition and key squares**
- Recognition: one side has a single extra pawn (or a passed pawn after trades) and the kings are near it. Ask: where are the key squares, and who reaches one first?
- Key squares, exact: pawn on rank 2-4, the three squares two ranks ahead; pawn on rank 5-6, the six squares on the next two ranks; rook pawn, the two squares on the adjacent file touching the queening square. Source: Wikipedia "Key square" (citing de la Villa 2008, Mueller and Lamprecht 2007, Silman 2007), https://en.wikipedia.org/wiki/Key_square
- Opposition definitions: direct (one square between), distant (odd number of squares between on a file or rank), diagonal (one square between on a diagonal). The side not to move has the opposition. Averbakh's point that opposition serves the key squares, and examples from Capablanca and de Firmian's "Chess Fundamentals", are summarised at https://en.wikipedia.org/wiki/Opposition_(chess)
- Coaches agree on "key squares first, opposition second" (de la Villa, Silman, Averbakh). Where they differ is only in how much they teach distant opposition to club players: Silman's Complete Endgame Course leaves corresponding squares and complex opposition to the higher rating bands; Dvoretsky puts them in chapter 1.
- Defender's rules: keep the king directly in front of the pawn; when the attacker's king is on the 5th rank (pawn behind it), take the direct opposition immediately; when the attacking king is on the 4th rank, stay two ranks behind on the square that lets you meet either approach (Fischer's 57...Kb8!, Example 1.5; Stockfish confirms it was the only drawing move).
- Attacker's rules: do not push the pawn while you can still improve the king; pawn moves are spare tempi to win the opposition back when needed (Example 1.3 shows that a pawn whose next square is blocked by its own king has no spare tempo).
- Rule of the square: draw the square from the pawn to the queening rank; a pawn on its 2nd rank is counted from the 3rd rank because of the double step (Practice 1: 1.h4! is the only winning move; with the king one file closer the same move only draws, Checkpoint 1c).
- Diagonal king walks are as fast as straight ones (Reti 1921, Example 1.1). The Reti idea: a king that attacks two things at once (the enemy pawn's square and its own pawn's support) can gain a tempo out of nothing.
- Typical mistakes: (1) running with the pawn too early; (2) approaching on the same file as the enemy king and handing over the opposition; (3) forgetting the rook-pawn exception (a king and rook pawn against a king in the corner is always a draw); (4) in rook endings, trading rooks without first checking who wins the pawn ending (Gligoric vs Fischer, Example 4.4: 55...Rc8 forced the trade into a drawn pawn ending).

**Part 2: triangulation and corresponding squares**
- Recognition: you would win if it were the opponent's move; the opponent's king has fewer squares than yours (edge of the board, a pawn on the 6th taking two squares, a blocked pawn chain).
- Method of corresponding squares: (1) mark the target and the key squares; (2) mark the squares from which you threaten to reach a key square in one move, and the defender's only answer square for each; (3) continue backwards; (4) look for a square from which you can reach two different threats, while the defender has only one answer square for both: that is where you triangulate. Sources: Wikipedia "Corresponding squares" (Lasker-Reichhelm, Grigoriev studies; citing Dvoretsky 2006, Mueller and Lamprecht 2007, Mednis 1987), https://en.wikipedia.org/wiki/Corresponding_squares ; GM S. Kidambi, "Theory of corresponding squares", ChessBase 2023 (step-by-step method, also with pieces), https://en.chessbase.com/post/theory-of-corresponding-squares-kidambi
- Triangulation in real play: Wikipedia lists examples from Alburt vs Kasparov 1978, Tal vs Spassky 1965 and Topalov vs Karpov 2002 (the last one a rook triangulating), showing it is not only a king-and-pawn trick. https://en.wikipedia.org/wiki/Triangulation_(chess)
- Carlsen vs Firouzja, Norway Chess 2024: GM Luke McShane (The Spectator, "Triangles") explains the e5-f4-e4 triangle and notes that 77...Rb1, avoiding the rook trade, would have kept the ending tenable, https://spectator.com/article/triangles/ ; GM Alex Fishbein (American Chess Magazine column, "4 Key Positions to Learn") makes this his "Key Position #1": with pawns on h5/h6 and a white f-pawn, the side whose king can triangulate around f5 wins, https://chessjournalism.org/wp-content/uploads/2025/07/ACM_040_Column-1st-example-Alex-Fishbein-4-Key-Positions-to-Lear-818ace5f0ecb25356599a84ad477a967.pdf
- Lasker-Reichhelm 1901: Stockfish confirms 1.Kb1! wins and 1.Kb2? (answered by 1...Ka8!) and 1.Ka2? draw; with Black to move, 1...Kb8 or 1...Kb7 draws. Wikipedia credits the full analysis to Halberstadt and Duchamp's 1932 treatise on opposition and corresponding squares (yes, Marcel Duchamp the artist).
- Typical mistakes: (1) trying to win by "straight" opposition in a position that needs a tempo loss; (2) as defender, letting the attacker reach a mutual zugzwang in which you have no spare squares (Firouzja's rook trade); (3) forgetting that a spare pawn move does the same job as a triangle: before triangulating, check whether a pawn move passes the move more simply.

**Part 3: Lucena**
- Conditions (Wikipedia, "Lucena position"): pawn on the 7th, not a rook pawn; attacking king on the queening square; defending king cut off by at least one file; defending rook on the other side. History: first published by Salvio (1634), crediting Scipione Genovino; the name comes from a later error. https://en.wikipedia.org/wiki/Lucena_position
- Method: check to drive the defending king one more file away if needed, rook to the 4th rank, king out on the side away from the defending rook, block the last check: "building a bridge" (Nimzowitsch's term). A bridge on the 5th rank can also work, but the 4th rank is the standard choice because it leaves the king room to come down to the 5th.
- GM Daniel Naroditsky's chess.com article "The Two Rook Endings You Must Know" teaches the same plan from Black's side (rook to the 5th rank = its 4th rank, king walks towards it, block on g5) and stresses that these mechanisms are "often improperly explained or considered self-evident". https://www.chess.com/article/view/the-two-rook-endings-you-must-know
- Second method for bishop and centre pawns (Wikipedia, Rook and pawn versus rook): rook behind the enemy rook's checking file, so that after a few checks the king hides; it fails for knight and rook pawns. https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook
- Knight-pawn method: Larsen vs Browne, Las Palmas 1982 (same Wikipedia page), the king shelters on the queening square and the rook covers the h-file.
- Getting to the Lucena: practical rules quoted on the Wikipedia page are useful at this level. A pawn on the 5th rank or beyond with its king close and the defending king cut off usually wins; with the pawn further back, the cut-off must be wider (two files from the 4th rank, three from the 3rd for centre and bishop pawns; Fine and Benko). Rook pawns are usually drawn.
- Typical mistakes: stepping out with the king while the defending king is still next to the cutting file; rook on a rank where the king cannot interpose; leaving the rook next to the defending king (skewer or "Rxpawn, Kxrook, Kxrook", Example 3.2); promoting too early so the defending rook checks and then sacrifices itself for the new queen at the right moment.
- Coach agreement and difference: de la Villa, Silman, Naroditsky and Nunn all teach the bridge as the main method. Some coaches (for example in Wikipedia's account of the "simple method") prefer the rook-behind method for centre pawns because it needs fewer moves; both are correct, but the bridge works for every non-rook pawn, so learn it first.

**Part 4: Philidor, long side, back rank**
- Philidor (1777): defending king on the queening square, rook on its 3rd rank until the pawn reaches it, then rook to the far end, checking from behind; accept rook trades when the pawn ending is drawn. Wikipedia lists the typical errors: the attacker pushing the pawn too early (allowing the switch), the defender checking from too close, and the defender's passive play. https://en.wikipedia.org/wiki/Philidor_position
- Rook and pawn versus rook (Wikipedia): side checks normally need three empty files between the pawn and the checking rook; the defending king goes to the short side so it does not block its own rook. Back-rank defence always works against a knight or rook pawn with the king in front of the pawn, but fails against centre and bishop pawns once the attacking king reaches the 6th rank. Frontal defence (rook checking from the front) needs at least three ranks between rook and pawn. The "rule of five" (Soltis, Mednis) and Kopaev's guidelines help judge cut-off positions. https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook
- Example 4.3 checked with Stockfish: 2...Kg8! 0.00; 2...Ke8? about -5; 2...Re1? mate for White.
- Practical checklist when defending a rook ending a pawn down: (1) can my king get in front of the pawn? then Philidor; (2) if not, is my king on the short side and my rook at least three files away on the long side? then side checks; (3) is it a knight or rook pawn? then even the passive back-rank defence may hold; (4) would a rook trade give a drawn pawn ending? (count the key squares first, as Fischer did in 1959).
- Typical mistakes: rook passive on the back rank against a centre pawn (Example 4.1); king to the long side (Example 4.3); delaying the switch to checks from behind after the pawn has reached the 6th; trading rooks into a lost pawn ending.

**Part 5: queen against a pawn on the seventh**
- Winning method against centre and knight pawns, drawing tricks for bishop and rook pawns, and real games (Alatortsev vs Chekhover 1937, van Wely vs Leko 1996, Petrosian vs Fischer 1958): Wikipedia, "Queen versus pawn endgame" (citing Fine and Benko, Mueller and Lamprecht, de la Villa). https://en.wikipedia.org/wiki/Queen_versus_pawn_endgame
- Winning zone: it depends on the exact position of the queen and both kings; that is why this lesson gives concrete test positions instead of a picture to memorise. Stockfish check for queen h1, Black king b2, pawn c2, White to move: wins with White's king on d1, e1, d2, e2, d3, e3, a4, b4, c4; draws from f3, e4, d4. Same set-up with an a-pawn (pawn a2): wins from d1, e1, d2, e2, d3, e3, a4-e4 and a5-d5.
- Real game with extra pawns: Yu Yangyi vs Harikrishna, Shenzhen Masters 2019, annotated by GM Jacob Aagaard: 73.Ke7! was the only draw, the game went 73.h5?? Qh7 74.Ke8 Kd5 75.f8=Q Ke6 and Black won. https://aagaard.chessbase.in/news/Harikrishna-queen-versus-pawn-endgame-Shenzhen
- Typical mistakes: (1) as the queen side, taking the bishop pawn into stalemate, or giving checks that let the king back to the corner; (2) as the pawn side, defending the pawn with the king instead of going to the corner (c-pawn) or in front (a-pawn); (3) forgetting that an extra pawn anywhere on the board removes stalemate.
- Link to pawn races: before you start a race, check which file the opponent's pawn is on. Racing into "my queen against his pawn on c2" is a draw if your king is far; racing into "my queen against his pawn on d2" wins.

**Real-game sources used**
- Gligoric vs Fischer, Candidates 1959, round 25 (moves and Olafsson's 53.Rc7+! from the Exeter Chess Club article "Lessons from Bobby Fischer", https://exeterchessclub.org.uk/node/822 ; event details from https://www.chessgames.com/perl/chessgame?gid=1008390). All positions rebuilt with python-chess from the full move list.
- Carlsen vs Firouzja, Norway Chess 2024 (moves 77-82 from McShane and Fishbein above). The position after 79...Ke7 follows from these moves (pawns on f5, h5 against h6).
- Larsen vs Browne, Las Palmas 1982 (moves 65-81 from Wikipedia, Rook and pawn versus rook). The position after 76...Ke7 is rebuilt from those moves.
- Yu Yangyi vs Harikrishna, Shenzhen 2019 (moves 68-75 from Aagaard). The position after 72...Kc4 is rebuilt from those moves and the article's description (White king, f7- and h-pawn against king and queen).

---

### 4. Practice

**P1 (easy): the double step**
FEN: 8/8/8/1k6/8/8/7P/K7 w - - 0 1
Solution: 1.h4 Kc4 2.h5 Kd4 3.h6
Side to move: White
Explanation: Unique winning move (Stockfish: mate; every other move 0.00). After 1.h4 the square of the pawn is h4-h8-d8-d4, and the black king on b5 cannot step into it. If White plays a king move, the pawn on h2 counts from h3 and the black king is inside the larger square.

**P2 (easy): outflank on the right side**
FEN: 8/8/2k5/8/3KP3/8/8/8 w - - 0 1
Solution: 1.Ke5 Kd7 2.Kf6
Side to move: White
Explanation: Unique winning move. The key squares of the e4-pawn are d6, e6, f6. 1.Ke5! (going away from the black king) heads for f6, and Black cannot cover both d6 and f6. 1.e5? or 1.Kc4? only draws.

**P3 (easy): the defender's only move**
FEN: 8/8/8/2k5/4P3/4K3/8/8 b - - 0 1
Solution: 1...Kd6 2.Kf4 Ke6
Side to move: Black
Explanation: Unique drawing move. The black king must get directly in front of the pawn (to e6/e5 zone) and take the opposition when White's king steps up. 1...Kd6! keeps e6 and e5 within reach; every other move lets White's king reach d5, e5 or f5 first.

**P4 (easy-medium): run to the corner**
FEN: 3k4/8/1K6/8/P7/8/8/8 b - - 0 1
Solution: 1...Kc8 2.Kc6 Kb8 3.a5 Ka7
Side to move: Black
Explanation: Unique drawing move. Against a rook pawn the defender only needs to reach c8 (or the corner) to stop the white king from reaching b7. 1...Kc8! does it; 1...Kd7? 2.Kb7 loses.

**P5 (medium): queen against an e-pawn**
FEN: K7/8/8/8/8/8/4pk2/Q7 w - - 0 1
Solution: 1.Qf6+ Kg2 2.Qe5
Side to move: White
Explanation: Centre pawn on the 7th: White wins even with the king on a8. 1.Qf6+ starts the cycle (1.Qa2 and 1.Qb2, pinning the pawn, also win; Stockfish gives all three as decisive). The aim is always the same: force the king onto e1 in front of its pawn, then move the king one step closer.

**P6 (medium): bishop pawn, king close**
FEN: 8/8/8/8/8/3K4/5pk1/Q7 w - - 0 1
Solution: 1.Ke2 f1=Q+ 2.Qxf1+
Side to move: White
Explanation: Unique fastest win (Stockfish mate in 7; queen checks also win but much more slowly). The king on d3 is within reach of e2, which covers f1 and f2: the bishop-pawn stalemate trick never gets started. Compare Example 5.2.

**P7 (medium): Lucena with a knight pawn**
FEN: 4k1K1/6P1/8/8/8/8/7r/5R2 w - - 0 1
Solution: 1.Re1+ Kd7 2.Re4
Side to move: White
Explanation: Mirror image of Example 3.1. Drive the king one more file away (1.Re1+), rook to the 4th rank (2.Re4), then Kf7 and walk towards the rook, blocking the last check on the 4th rank. Stockfish shows a forced win for many rook moves here (1.Rf5, 1.Rf3, 1.Rf8+ also win), but the textbook route is the one you can play blind.

**P8 (medium): Lucena, build the bridge**
Source: teaching position. Start: White Ke8, Pe7, Rf1; Black Kg7, Rd2. White played 1.Rg1+ Kh6 (pushing the black king one file further away).
FEN: 4K3/4P3/7k/8/8/8/3r4/6R1 w - - 2 2
Solution: 2.Rg4
Side to move: White
Explanation: Unique best move according to Stockfish. The black rook guards the d-file, so the white king must step out on the f-file side, away from it. First 2.Rg4! puts the rook on the 4th rank; then Kf7, and the king walks down (f7-f6-f5 or similar) towards its rook, which blocks the last check on the 4th rank: the bridge. 2.Kf7 at once also wins, but the rook on the 4th rank makes the method automatic.

**P9 (medium): Philidor's switch**
FEN: 4k3/R7/1r2P3/3K4/8/8/8/8 b - - 0 1
Solution: 1...Rb1 2.Kd6 Rd1+ 3.Ke5 Re1+
Side to move: Black
Explanation: The pawn has just reached the 6th rank, so the 3rd-rank job is done: the rook goes to the far end and checks from behind. 1...Rb1 (or 1...Rb2, 1...Rb3, 1...Rb8; all draw) and the white king has no shelter. The one move to avoid is 1...Rb7?? 2.Rxb7.

**P10 (medium-hard): punish the passive rook**
FEN: 3k2r1/7R/3K4/3P4/8/8/8/8 w - - 0 1
Solution: 1.Kc6 Rg2 2.Rh8+ Ke7 3.d6+
Side to move: White
Explanation: The black rook sits passively on the back rank against a centre pawn, and White's king is already on the 6th rank. 1.Kc6! (Stockfish about +5; 1.Rh6 also wins) prepares Rh8+ and d6, exactly like Example 4.1 on the other wing. Checks like 1.Rd7+? let the black king back and draw.

**P11 (hard): Gligoric vs Fischer, Candidates 1959: Black to move**
FEN: 7r/3k4/8/1K6/1P6/8/8/2R5 b - - 0 53
Solution: 53...Rb8+ 54.Ka4 Ra8+ 55.Kb3
Side to move: Black
Explanation: Position after 53.Kxb5. Only 53...Rb8+! draws (Stockfish: 0.00, everything else about -4.9). The rook checks from the front and the side, then goes to c8 to force the trade into the pawn ending of Example 1.5, which Fischer knew was drawn because his king could reach the key-square zone.

**P12 (hard): rook pawn, king close**
FEN: 8/8/8/8/3K4/8/6kp/Q7 w - - 0 1
Solution: 1.Qa2+ Kg3 2.Qa8
Side to move: White
Explanation: Mirror image of Example 5.4. With the king on d4, 1.Qa2+ (1.Qb2+ also wins) and if 1...Kg3 2.Qa8! controls h1 along the long diagonal, then the queen collects the pawn and the king comes in. If 1...Kg1 or 1...Kh1, the king goes Ke3-f2.

**P13 (hard): Lasker-Reichhelm, move 4**
FEN: 3k4/8/3p4/p2P1p2/P2P1P2/8/8/3K4 w - - 6 4
Solution: 4.Kc2 Kc8 5.Kd2 Kd7 6.Kc3
Side to move: White
Explanation: After 1.Kb1 Kb7 2.Kc1 Kc7 3.Kd1 Kd8 White has to change rhythm: 4.Kc2! (Stockfish +7.4) and Black can no longer find the matching square in time. The simple-looking 4.Kd2? or 4.Ke2? draws. (Stockfish also gives 4.Kc1 as winning, with a lower score.)

**P14 (hard): the counter-intuitive king move**
FEN: 8/2k5/8/8/2K1P3/8/8/8 w - - 0 1
Solution: 1.Kc5 Kd7 2.Kd5 Ke7 3.Ke5
Side to move: White
Explanation: Unique winning move (Stockfish mate in 28; 1.Kd5? Kd7 and 1.Kd4? draw). The key squares of e4 are d6, e6, f6. 1.Kc5! threatens Kd6 and keeps the option of Kd5 with the opposition; after 1...Kd7 2.Kd5! White has the opposition and outflanks via e5 to f6.

**P15 (hard): Gligoric vs Fischer, Candidates 1959: White to move**
FEN: 7r/3k4/1K6/1p6/1P6/8/8/2R5 w - - 3 53
Solution: 53.Rc7+ Kd6 54.Rc5
Side to move: White
Explanation: Position after 52...Rh8?. Olafsson's 53.Rc7+! (53.Rc5 also wins, Stockfish about +4.9 for both) wins: the check pushes the black king away from the queenside, and then the rook goes to c5 and later b6 to shelter the king while it takes b5. The game's 53.Kxb5? allowed 53...Rb8+! and a draw. 

---

### 5. Checkpoint (test)

**Checkpoint 1: opposition and key squares**

Q1. White has a pawn on f4 and his king somewhere near it. Which squares are the key squares?
A) e5, f5, g5
B) e6, f6, g6
C) e6, f6, g6, e7, f7, g7
D) f5 and f6 only
Answer: B. Why: a pawn on its 2nd to 4th rank has three key squares two ranks in front of it. For a pawn on the 5th or 6th rank there are six (answer C would be right for a pawn on f5).

Q2. Kings on d1 (White) and d7 (Black), White to move, other pieces irrelevant. Who has the distant opposition?
A) White, because he is to move
B) Black, because there is an odd number of squares between the kings and it is White's move
C) Nobody, the kings are too far apart
D) White, because there is an even number of squares between the kings
Answer: B. Why: there are five squares between d1 and d7 (an odd number), so the player NOT to move has the distant opposition. If White plays 1.Kd2, Black answers 1...Kd6 and keeps it.

Q3. White: king b6, pawn a5. Black: king c8. Black to move. What is the result?
A) White wins, the king is on the 6th rank
B) Draw, a rook pawn with the defending king near the corner cannot be won
C) White wins only if Black has to move
D) White wins because the pawn has not yet reached the 6th rank
Answer: B. Why: the "king on the 6th wins" rule does not apply to rook pawns. The only key squares are b7 and b8, and Black controls them (for example 1...Kb8 2.a6 Ka8 and 3.a7 is stalemate).

Q4. Why did Fischer's 57...Kb8! draw in Gligoric vs Fischer 1959, when 57...Kb7? and 57...Kc7? both lost?
A) Because b8 is the queening square of the pawn
B) Because from b8 Black can answer Kb5 with ...Kb7 and Kc5 with ...Kc7, taking the opposition on whichever file White chooses
C) Because Kb8 keeps Black in the square of the pawn
D) Because White was out of pawn moves
Answer: B. Why: when the attacking king is on the 4th rank, the defender stands two ranks behind on the square that "corresponds" to both possible approaches. On b7 or c7 he is one step too close and loses the opposition (Stockfish: mate for White after either).

Q5. White: king e3, pawn e2. Black: king e5. White to move. Result?
A) White wins with 1.Kd3, taking the distant opposition
B) White wins with the double step e2-e4
C) Draw: White's king blocks the pawn's single step, so White has no spare tempo and Black keeps the opposition
D) Black wins the pawn
Answer: C. Why: with Black to move White would win (Example 1.3), but with White to move every king move is met by the opposition, and the pawn cannot move at all because e3 is occupied by its own king. Spare tempi only exist if the pawn can actually move.

Checkpoint position 1a (find the only win):
FEN: 8/5k2/8/8/2K1P3/8/8/8 w - - 0 1
Solution: 1.Kd5 Ke7 2.Ke5
Side to move: White
Answer: 1.Kd5! is the only winning move (Stockfish: mate). The white king reaches the 5th rank in front of the pawn's path, and after 1...Ke7 2.Ke5 it has the opposition; on other moves White's king goes to d6 or e6 (key squares). 1.e5? Ke6 or 1.Kd4? Ke6 only draws.

Checkpoint position 1b (defend):
FEN: 8/8/8/6k1/4P3/3K4/8/8 b - - 0 1
Solution: 1...Kf6 2.Kd4 Ke6
Side to move: Black
Answer: 1...Kf6! is the only drawing move. Black's king heads for e6, the square directly in front of the pawn two ranks ahead, and will take the opposition when White's king arrives on the 4th rank. 1...Kg6? or 1...Kf4? are too slow or wrong-footed (Stockfish shows a win for White after every other move).

Checkpoint position 1c (judge the race):
FEN: 8/8/8/2k5/8/8/7P/K7 w - - 0 1
Check: none
Side to move: White
Answer: Draw. Compare with Practice P1 (king on b5): here the black king on c5 is one file closer, so after 1.h4 it steps into the square with 1...Kd5 (square h4-h8-d8-d4) and catches the pawn; with the pawn still on h2 the king is already inside the larger square. Stockfish: 0.00 for every White move.

**Checkpoint 2: triangulation and corresponding squares**

Q1. What does triangulation achieve?
A) It wins a pawn by force
B) It transfers the obligation to move to the opponent by losing one tempo with the king
C) It gains the distant opposition from a long way away
D) It creates a passed pawn
Answer: B. Why: the attacking king walks round three squares and returns in three moves, while the defender can only shuttle between two squares; the same position comes back with the other side to move.

Q2. In Carlsen vs Firouzja (Norway Chess 2024), why could Black not copy White's triangle?
A) Black's king was in check
B) The pawn on f6 took away e7 and g7, so Black's king had only e8, f8, f7 and g8 and no triangle that kept guard over the entry squares
C) Black had a spare pawn move but forgot it
D) Because of the 50-move rule
Answer: B. Why: triangulation works only when the defender has fewer good squares. 80.f6+ fixed the black king on the back rank before Carlsen started the triangle.

Q3. Which statement about corresponding squares is correct?
A) They are always on the same file
B) They are pairs of squares: when the attacking king stands on one, the defending king must stand on the other, otherwise he loses
C) They exist only when both sides have the same number of pawns
D) They are the squares where a pawn queens
Answer: B. Why: ordinary opposition (e4 against e6) is the simplest pair. In complex endings the pairs can be far apart and look nothing like the opposition, as in Lasker-Reichhelm.

Q4. In the Lasker-Reichhelm study, why does 1.Kb2? only draw?
A) Because b2 is in check
B) Because Black answers 1...Ka8! on the matching square and can keep finding the right partner square after every White king move
C) Because the a4-pawn becomes weak
D) It wins too
Answer: B. Why: Stockfish confirms 1.Kb2 Ka8 holds. Only 1.Kb1! starts a route on which Black's king cannot keep the correspondence.

Q5. You are attacking in a pawn ending and see that you would win if it were Black's move. Which do you check FIRST?
A) Whether you have a spare pawn move that passes the move without weakening anything
B) Whether you can sacrifice a pawn
C) Whether to offer a draw
D) Whether your king can reach the 8th rank
Answer: A. Why: a harmless pawn move does the same job as triangulation in one move. Only if there is none (or every pawn move spoils the structure) do you look for a triangle.

Checkpoint position 2a (keep the rhythm):
FEN: 8/1k6/3p4/p2P1p2/P2P1P2/8/8/1K6 w - - 0 2
Solution: 2.Kc1 Kc7 3.Kd1 Kd8 4.Kc2
Side to move: White
Answer: 2.Kc1! is the only winning move (Stockfish +7.3; 2.Kb2, 2.Ka2, 2.Ka1, 2.Kc2 all draw). This is Lasker-Reichhelm after 1.Kb1 Kb7. White must reach the d3 / e3 zone at the moment Black's king is on the wrong partner square.

Checkpoint position 2b (same study, Black to move):
FEN: 8/k7/3p4/p2P1p2/P2P1P2/8/8/K7 b - - 0 1
Solution: 1...Kb8 2.Ka2 Kb7
Side to move: Black
Answer: 1...Kb8! (or 1...Kb7) draws; Stockfish shows 1...Ka8, 1...Ka6 and 1...Kb6 lose. With the move, Black can step onto the square that corresponds to White's king and keep mirroring. This proves the study is a fight over the move, not over material.

**Checkpoint 3: the Lucena position**

Q1. Which of these is NOT a condition of the Lucena position?
A) The pawn is on the 7th rank
B) The attacking king is on the queening square
C) The defending king is cut off by at least one file
D) The attacking rook must be on the 1st rank
Answer: D. Why: the rook can be anywhere on the cutting file; its job is to cut the king off and then go to the 4th rank. The fourth condition is "not a rook pawn".

Q2. Why does the rook go to the 4th rank (counting from the attacker's side) and not, say, the 6th?
A) It is closer to the black king
B) The attacking king needs room to walk down to the 5th rank, so that the rook can block the last check right below it
C) Rooks are strongest on the 4th rank
D) To stop the black king from crossing the 4th rank
Answer: B. Why: the bridge is built when the king is on the 5th and the rook interposes on the 4th. With the rook too high, the king has nowhere to step down to before interposing.

Q3. In which direction does the attacking king step out of the queening square?
A) Towards the defending rook
B) Away from the defending rook, on the side where the defending king was driven away
C) Straight down the pawn's file
D) It does not matter
Answer: B. Why: on the other side the black rook would check it at once from short range and the king could not walk towards its own rook.

Q4. Why is the Lucena method useless with a rook pawn?
A) A rook pawn cannot promote
B) The attacking king has no file on the other side of the pawn to step out to, and the defending king easily guards the one exit square
C) The rook cannot reach the 4th rank
D) It is not useless, it works the same
Answer: B. Why: with an a-pawn the king on a8 can only leave via b7/b8, which the defending king controls (Example 3.4). That is why these endings are usually drawn.

Q5. In the Lucena, Black stops checking and attacks your rook's future squares with his king. What is the main danger?
A) Stalemate
B) A tactic like ...Rxpawn, because if your king takes the rook, his king takes yours
C) Threefold repetition
D) None, Lucena always wins automatically
Answer: B. Why: see Example 3.2 (6.Rd5?? Rxb7!). Keep the rook away from the enemy king or protected.

Checkpoint position 3a (do not fall for the trick):
FEN: 8/3P4/4K1k1/8/5R2/8/8/3r4 w - - 0 1
Solution: 1.Rf6+ Kg5 2.Rf5+ Kg4 3.Rd5
Side to move: White
Answer: 1.Rf6+! (Stockfish: mate in 13; many quiet rook moves along the 4th rank also win). The tempting 1.Rf5?? allows 1...Rxd7! and 2.Kxd7 Kxf5 is a draw. With the check first, the rook reaches d5 protected and away from the black king.

Checkpoint position 3b (is it a win?):
FEN: K7/P1k5/8/8/8/8/7r/1R6 w - - 0 1
Check: none
Side to move: White
Answer: Draw. The white king on a8 can never step out: b7 and b8 are covered by the black king, and if White's rook leaves the b-file the black king returns to b7 or b8. Stockfish: 0.00 for every move. Rook pawn plus defending king near the corner = draw.

**Checkpoint 4: the Philidor position, long side, back rank**

Q1. In the Philidor position with the pawn still on the 5th rank, where does the defending rook belong?
A) On the back rank, next to the king
B) On its own 3rd rank (the 6th rank if White is attacking), keeping the attacking king off that rank
C) Behind the pawn
D) On the 7th rank, attacking pawns
Answer: B. Why: the attacker needs his king on the 6th rank to win. The rook on the 3rd rank stops exactly that.

Q2. The attacker pushes the pawn to the 6th rank. What does the defender do?
A) Keep the rook on the 3rd rank and wait
B) Take the pawn with the rook
C) Move the rook to the far end of the board and start checking from behind
D) Bring the king to the side
Answer: C. Why: now the pawn occupies the square where the king could have hidden. Checks from behind cannot be blocked and the king cannot approach the rook without leaving the pawn.

Q3. Black to move: White king d5, pawn e6, rook a7; Black king e8, rook b6. Which move LOSES?
A) 1...Rb1
B) 1...Rb3
C) 1...Rb7
D) 1...Rb8
Answer: C. Why: 1...Rb7?? 2.Rxb7 loses the rook. All the other b-file moves draw (Stockfish: 0.00), because the rook gets behind the white king and checks. This is Practice P9.

Q4. Your king has been pushed off the queening square. Where should king and rook go?
A) King to the long side, rook to the short side
B) King to the short side, rook to the long side, with at least three files between rook and pawn
C) Both to the long side
D) King in front of the pawn, rook behind it
Answer: B. Why: side checks need distance; with the king on the long side it blocks its own rook's checking room (Example 4.3: 2...Kg8! draws, 2...Ke8? loses).

Q5. Against which pawns does the passive back-rank defence (king in front, rook on the back rank) still draw when the attacking king reaches the 6th rank?
A) Centre pawns
B) Bishop pawns
C) Knight and rook pawns
D) All pawns
Answer: C. Why: against a knight or rook pawn the attacking rook has no room on the far side of the pawn to combine mate threats (Example 4.2). Against centre and bishop pawns it loses (Example 4.1).

Checkpoint position 4a (long side or short side?):
FEN: 2k5/7R/2K5/2P5/8/8/8/2r5 b - - 0 1
Solution: 1...Kb8 2.Rh8+ Ka7
Side to move: Black
Answer: 1...Kb8! is the only drawing move (Stockfish 0.00; 1...Kd8? about -5). This is Example 4.3 mirrored to the c-pawn: the short side is the a- and b-files, so the king goes to b8, and the rook keeps the long side (d- to h-files) for checks from a distance.

Checkpoint position 4b (back rank and knight pawn: evaluate):
FEN: 1r4k1/R7/5K2/6P1/8/8/8/8 b - - 0 1
Check: none
Side to move: Black
Answer: Draw, with either side to move (Stockfish 0.00 for every move, for example 1...Rb6+ or simply 1...Rc8). Against a knight pawn the passive back-rank defence holds: the white rook has only the h-file on the far side of the pawn, which is not enough room to build the mating net that wins Example 4.1. Change the pawn to a centre or bishop pawn and the same set-up loses.

**Checkpoint 5: queen against a pawn on the seventh**

Q1. Your opponent's king is on b2 supporting a pawn on c2; your queen stops the pawn but your king is on h8. Result?
A) Easy win
B) Draw, because of the stalemate trick ...Ka1
C) Black wins
D) Win only if the queen is on c1
Answer: B. Why: whenever the king is driven to b1, Black answers the next check with ...Ka1 and Qxc2 is stalemate (Example 5.1).

Q2. Same, but the pawn is on d2 with the black king on e2. Result?
A) Draw because of stalemate
B) Win: force the king to d1, step closer with the king, repeat
C) Draw because the white king is too far
D) Black wins
Answer: B. Why: a centre pawn gives no stalemate trick. Each time the black king has to block its own pawn on d1, White's king takes a free step (Lesson Part 5).

Q3. With a rook pawn (a2) supported by the king on b2, what is the defender's drawing method?
A) Keep the king next to the pawn on b1/b2, and go into the corner a1 in front of the pawn when the queen gets close, so that any approach risks stalemate
B) Run away from the pawn with the king
C) Promote as fast as possible
D) There is no drawing method
Answer: A. Why: with the king on a1 in front of its pawn Black has no pawn moves, so the queen must always leave a king move, and White never gets the free tempo to bring the king (Example 5.3).

Q4. What changes everything in a "queen against bishop pawn" position?
A) The colour of the queening square
B) An attacking king close enough to join the mating net in a move or two
C) Whose queen promoted first
D) The 50-move rule
Answer: B. Why: with the king on e3 (Example 5.2) 1.Kd2! wins at once; from f3 the same position is a draw. Count the moves every time.

Q5. Why did White's extra h-pawn hurt him in Yu Yangyi vs Harikrishna (2019)?
A) It blocked his own king
B) Stalemate defences need the defender to have no legal moves; a pawn that can still move removes the stalemate, so the queen can approach freely
C) It gave Black a passed pawn
D) It did not matter; White lost on time
Answer: B. Why: without the h-pawn the king-in-the-corner stalemate idea would probably have held (Aagaard). With it, White had to find 73.Ke7! and instead 73.h5?? lost.

Checkpoint position 5a (Yu Yangyi vs Harikrishna, after 73.h5??; find the win):
FEN: 5K2/5P2/6q1/7P/2k5/8/8/8 b - - 0 73
Solution: 73...Qh7 74.Ke8 Kd5
Side to move: Black
Answer: 73...Qh7! (Stockfish: mate; 73...Qh6+ or 73...Qf6 only draw) takes the h-file and the key squares around the pawn with tempo, and the black king walks over: 74.Ke8 Kd5 75.f8=Q Ke6 and Black mates. This is what happened in the game.

Checkpoint position 5b (judge it before you calculate):
FEN: 8/8/8/8/8/5K2/1kp5/7Q w - - 0 1
Check: none
Side to move: White
Answer: Draw. Compare Example 5.2: from e3 the king wins with Kd2, but from f3 it needs two moves to reach d2 and Black has time to play ...Kb1 and the stalemate trick (Stockfish: 0.00 for every White move). One square of king distance is the whole difference.


---

## Topic: Opening Foundations (Level 2 Intermediate, site id l2m4)

Three openings, taught the way a master coach teaches them: not as move lists to memorise, but as **pawn structures with plans attached**. For each opening the student should be able to answer four questions without looking at a book: *What is the central tension? Which pawn break does each side want? Where do the pieces belong? Which tactical trick punishes the side that forgets the first three answers?*

Notation: every board below is given as a FEN with side to move, and every move line has been checked with Stockfish 16 (python-chess). Where the engine finds an equally good alternative it is named.

---

### 1. Lesson

**Part 1: The Ruy Lopez (Spanish) - pressure on e5, the "fake" pin, and the Closed Spanish plans**

**Board 1a - "the threat is not real yet": the Exchange Variation trick**
Position after 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 dxc6 5.Nxe5?, Black to move.
FEN: r1bqkbnr/1pp2ppp/p1p5/4N3/4P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 5
Solution: 5...Qd4! 6.Nf3 Qxe4+ 7.Qe2 Qxe2+ 8.Kxe2
(Engine: 5...Qe7 6.Nf3 Qxe4+ is equally good; both regain the pawn. Black ends up with the bishop pair and a comfortable game.)

**Board 1b - the moment the threat becomes real**
Position after 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1, Black to move.
FEN: r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 b kq - 5 6
Solution: 6...b5! 7.Bb3 d6 8.c3 O-O 9.h3
(6...d6 is the main alternative and is also sound; what Black must not do is ignore the threat.)

**Board 1c - the Chigorin structure and the d4-d5 decision (Karpov vs Unzicker, Nice Olympiad 1974)**
Position after 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3 Na5 10.Bc2 c5 11.d4 Qc7 12.Nbd2 Nc6, White to move.
FEN: r1b2rk1/2q1bppp/p1np1n2/1pp1p3/3PP3/2P2N1P/PPBN1PP1/R1BQR1K1 w - - 3 13
Solution: 13.d5! Nd8 14.a4 Rb8 15.axb5 axb5 16.b4
(13.d5 is the engine's clear first choice, +1.1. Karpov closes the centre, gains space and then opens the a-file with a4, where his rooks will be stronger.)

**Board 1d - the knight tour Nb1-d2-f1-g3 (same game, move 17)**
FEN: 1rb2rk1/1nq1bppp/3p1n2/1ppPp3/1P2P3/2P2N1P/2BN1PP1/R1BQR1K1 w - - 1 17
Solution: 17.Nf1! Bd7 18.Be3 Ra8 19.Qd2 Rfc8 20.Bd3 g6 21.Ng3
(17.Nf1 is the engine's first choice. The knight leaves d2, where it blocked the Bc1, and travels via f1 to g3, where it eyes f5 and h5.)

**Text**

The whole Ruy Lopez is one question: **can White win the e5-pawn?** 3.Bb5 attacks the knight that defends e5, so White's long-term idea is "take on c6, then take on e5". The first lesson every coach gives is that this threat is *not real yet*. After 3...a6 4.Bxc6 dxc6 5.Nxe5? Black plays 5...Qd4!, a fork of the knight and the e4-pawn, and wins the pawn back (Board 1a). The same is true on move 5: after 4.Ba4 Nf6 5.O-O Be7 nothing hangs, because Bxc6 and Nxe5 is always met by ...Qd4 or ...Nxe4 (Practice P1). That is also why Black can even grab with 5...Nxe4 (the Open Spanish): White's e4-pawn is the loose one, not Black's e5-pawn.

The threat becomes real the moment White **defends e4**. After 6.Re1 (or 6.d3), Bxc6 followed by Nxe5 really wins a pawn, because ...Qd4 now hits a protected e4-pawn and ...Qxe4 would drop the queen to Rxe4. So 6.Re1 is a genuine threat and Black has to answer it, usually with 6...b5 7.Bb3 (pushing the bishop away so there is no Bxc6 at all) or 6...d6 (defending e5 with a pawn). Train your students to ask at every move of the Spanish: *"Is my e5/e4-pawn actually attacked, or only apparently?"* Counting attackers on e4 and e5 is the opening's built-in tactic.

The early ...a6/...b5 has a price, and a bonus. The price: the queenside pawns are committed, so White later plays a2-a4 to attack the b5-pawn and open the a-file (Karpov did this in Board 1c). The bonus: the Bb3 can be **trapped** by ...c5-c4 if White is careless. That is the Noah's Ark trap (Example E1): the pawn chain a6-b5-c4 closes the bishop's retreat. The trap is still alive at grandmaster level; in the Anti-Marshall 8.d4 line, White must avoid 8...exd4 9.Nxd4? because 9...Nxd4 10.Qxd4 c5 traps the bishop (Checkpoint A6).

The main line (the Closed Spanish, 5...Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3) is about **a slow fight for d4 and d5**. White plays c3 and h3 to prepare d2-d4 (h3 stops ...Bg4, which would pin the Nf3 and add pressure to d4). Black's classical answer is **Chigorin's plan**: 9...Na5 chases the bishop to c2, then ...c5 and ...Qc7 grab queenside space and pressure d4. Now White must decide what to do with the tension e4/d4 against e5/c5. The three options are: (1) **close the centre with d4-d5**, gaining space and then playing a4 on the queenside and f4 or Nf5 on the kingside (Karpov in Board 1c); (2) **dxc5**, opening the d-file and aiming at the d5-square; (3) keep the tension and let Black decide (if Black plays ...cxd4 cxd4, Black gets the half-open c-file and White gets a big centre). Black's knight on a5 is offside; Black usually brings it back with ...Nc6 (as Unzicker did) or reroutes it via b7 or c4.

The other thing every Spanish player must know is **the knight tour Nb1-d2-f1-g3** (or -e3). White's queen's knight cannot go to c3 (the c3-pawn is there), and on d2 it blocks the Bc1 and the queen. So it walks to f1, a square made free because the rook has gone to e1, and then to g3 (pointing at f5 and h5) or e3 (pointing at d5 and f5). In Karpov-Unzicker the knight arrives on g3 at move 21 and later the whole white army swings to the kingside: 30.f4, 31.f5 and finally 41.Bxf7+ and a queen invasion (Practice P13). The Black mirror image is ...Nf6-d7-f8-e6/g6 and, in the Breyer, ...Nb8-d7.

**Remember**
- The "take on c6, then on e5" threat is not real while e4 is undefended: ...Qd4 or ...Nxe4 regains the pawn. After Re1 (or d3) it becomes real.
- ...a6 and ...b5 give Black space but create targets: White's lever a2-a4, and the Noah's Ark trap (...c5-c4) against a careless Bb3.
- Closed Spanish = c3 + h3 + d4 for White; Chigorin ...Na5, ...c5, ...Qc7 for Black. The key decision is when to close with d4-d5 or release with dxc5 / ...cxd4.
- After d4-d5, play where your pawns point: White a4 on the queenside and f4/Nf5 on the kingside; Black ...c4, ...Nc5/...Nb7-d8 regrouping and the f7-f5 break.
- Knight tour Nb1-d2-f1-g3: the standard way to develop White's queen's knight in the Spanish.

---

**Part 2: The Open Sicilian - imbalance, the c-file, ...d5, the d5-square and opposite-side castling**

**Board 2a - the Open Sicilian structure (Najdorf, 5...a6)**
Position after 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6, White to move.
FEN: rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6
Solution: 6.Be3 e5 7.Nb3 Be6 8.f3 Be7 9.Qd2 O-O 10.O-O-O Nbd7 11.g4 b5 12.g5 b4
(The English Attack. 6.h3 and 6.Bc4 are equally good per the engine; we show 6.Be3 because it is the plan most coaches teach first.)

**Board 2b - Black's dream break ...d5 (Dragon, Yugoslav Attack 9.O-O-O)**
Position after 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6 9.O-O-O, Black to move.
FEN: r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 4 9
Solution: 9...d5! 10.exd5 Nxd5 11.Nxc6 bxc6 12.Bd4 e5 13.Bc5 Be6
(9...d5 is the engine's top move, about half a pawn better than anything else. 12...Bxd4 is an equal alternative to 12...e5. The engine still rates White slightly better, about +0.5 to +0.7: the normal price of a gambit that buys activity.)

**Board 2c - the opposite-castling race (Karpov vs Korchnoi, Candidates final, Moscow 1974, game 2)**
Position after 19...R4c5, White to move.
FEN: 2r3k1/pp1bpp1p/3p1npQ/q1r5/4P1P1/2NR1P2/PPP1N3/2K4R w - - 3 20
Solution: 20.g5! Rxg5 21.Rd5! Rxd5 22.Nxd5 Re8 23.Nef4 Bc6 24.e5!
(Unique: 20.g5 is +2.3, the next move only +1.4. White deflects the Nf6, the only defender of h7.)

**Text**

After 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 the Sicilian is **an imbalance by design**. Black has swapped a wing pawn (c5) for a centre pawn (d4). So Black keeps two centre pawns (d6 and e7/e6) against White's one (e4): a long-term asset that shows in endgames and in the ...d5 break. White gets a lead in development, more space and the half-open d-file aimed at d6. Black gets the **half-open c-file**. A master coach sums it up this way: *White plays for the initiative now; Black plays for the structure later.* That is why Sicilians become races. If White's attack stalls, Black's extra centre pawn and c-file count more and more.

**Black's dream: ...d5.** In most Sicilians (Scheveningen, Najdorf, Dragon, Taimanov) the move ...d6-d5, played safely, frees Black's game: it removes the backward d6-pawn, trades off White's e4-pawn, and opens lines for Black's better-placed pieces. The coaching rule: *if Black achieves ...d5 without losing material, Black has usually equalised; White's whole set-up must stop it.* In the Yugoslav Attack, 9.O-O-O allows exactly this: 9...d5! (Board 2b) gives up a pawn for a huge open centre aimed at White's king, and that is why many White players prefer 9.Bc4 (which controls d5). Kasparov even played ...d5 as a pawn sacrifice against Karpov (World Championship 1985, game 16) and was rewarded with the famous "octopus" knight on d3 (Example E6). In Najdorf ...e5 structures, ...d5 is harder to achieve, and **the d5-square becomes the battlefield**. White's plan is Nd5, often after Bg5xf6 to remove the knight that guards d5. Black's plan is ...Be6, ...Nbd7-f6/b6 and ...Bxd5, so that a white piece cannot settle there.

**The c-file and ...Rxc3.** Black's rooks belong on c8 (and often c4 or c5 after ...Ne5-c4 or ...Rc8-c5). The Nc3 is White's most important queenside piece: it guards e4, a2, b1 and d5. So the thematic Sicilian sacrifice is **...Rxc3!**: rook for knight. After bxc3 White's pawn cover is wrecked (a2, c2, c3 isolated or doubled), the e4-pawn loses its defender, and Black's queen and bishops get open lines to White's king. Geller's 15...Rxc3 against Boleslavsky (Zurich 1953, Example E7) is the textbook model. The chess.com article on the Sicilian exchange sacrifice says it is almost mandatory in the Dragon. Karpov's prophylaxis against it (16.Nde2, 19.Rd3, with the rook ready to recapture on c3) is the White side of the same knowledge.

**Opposite-side castling: a race of open lines.** When White castles long and Black short (Yugoslav, English Attack, Richter-Rauzer), each side throws its pawns at the enemy king: White plays g4, h4-h5, g5, and Black plays ...b5-b4, ...a5-a4. Four practical rules that every strong coach repeats: (1) **open lines, not squares**: a pawn storm is useful only if it opens a file (h4-h5xg6 opens the h-file; ...b4xc3 opens the b-file). (2) **Remove the key defender**: Bh6 swaps off Black's Dragon bishop; g4-g5 drives the Nf6 away from h7 and d5. (3) **Count tempi, not material**: a pawn or exchange sacrificed to open a file a move earlier is usually right (20.g5! and 21.Rd5! in Board 2c). (4) **Don't defend, attack**: a defensive move that costs a tempo usually loses the race, unless it kills the opponent's only attacking line.

**Typical plans by variation.** *Najdorf (5...a6):* flexible; ...e5 (fight for d5, Board 2a) or ...e6 (Scheveningen set-up); queenside expansion ...b5-b4, ...Bb7, pressure on e4. Against 6.Be3/f3/g4 (English Attack) White castles long and storms with g4-g5 and h4. *Dragon (...g6):* the Bg7 bites on the long diagonal towards b2 and c3; White's antidote is Be3, Qd2, Bh6 plus h4-h5 to open the h-file (Board 2c). *Scheveningen (...e6 and ...d6, the "small centre"):* Black keeps the pawns back and hits out later with ...d5 or ...e5; White's sharpest try is the Keres Attack g4-g5, and the typical sacrifices against an uncastled king are Nd5 and Bxe6 or Nf5 on the e6-pawn.

**Remember**
- Open Sicilian imbalance: White has development, space and the d-file; Black has an extra centre pawn and the c-file. White must act before Black's structure tells.
- If Black achieves ...d5 safely, Black is usually fine; if White owns d5 (Nd5 with a pawn on e4 supporting), White is usually better.
- The Nc3 is the key queenside defender, so ...Rxc3 (rook for knight) is Black's standard sacrifice; White's prophylaxis is a rook on d3 or c3 and Nde2.
- Opposite castling: open files with pawns, swap the key defender (Bh6 vs Bg7), count tempi, sacrifice to gain time.

---

**Part 3: The Queen's Gambit Declined - the Carlsbad structure, the minority attack and Black's freeing manoeuvres**

**Board 3a - the Carlsbad structure (Exchange Variation)**
Position after 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.cxd5 exd5 5.Bg5 c6 6.e3 Be7 7.Qc2 Nbd7 8.Bd3 O-O 9.Nf3 Re8 10.O-O Nf8, White to move.
FEN: r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 9 11
Solution: 11.Rab1 Ne4 12.Bxe7 Qxe7 13.b4 a6 14.a4
(11.Rab1, the standard prelude to b2-b4-b5, is within 0.2 of the engine's top choice 11.h3. This is the Evans-Opsahl / Gligoric-Larsen tabiya.)

**Board 3b - the minority attack executed (Robert Byrne vs Eliskases, Helsinki Olympiad 1952)**
Position after 17...Ng7, White to move.
FEN: r1r3k1/1p2qpnp/p1p1b1p1/3p4/PP1P4/3BP3/1Q2NPPP/R4RK1 w - - 3 18
Solution: 18.b5 axb5 19.axb5 Bf5 20.Nf4 Bxd3 21.Nxd3 Nf5 22.Rxa8 Rxa8 23.bxc6 bxc6
(18.b5 is level with the engine's top choice 18.Rfc1. After 23...bxc6 Black has a backward c6-pawn on a half-open file and a hole on c5; Byrne won the long endgame.)

**Board 3c - Capablanca's freeing manoeuvre (Orthodox Defence)**
Position after 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 Nbd7 7.Rc1 c6 8.Bd3 dxc4 9.Bxc4, Black to move.
FEN: r1bq1rk1/pp1nbppp/2p1pn2/6B1/2BP4/2N1PN2/PP3PPP/2RQK2R b K - 0 9
Solution: 9...Nd5! 10.Bxe7 Qxe7 11.O-O Nxc3 12.Rxc3 e5
(The engine slightly prefers 9...c5, another freeing break, but 9...Nd5 is within 0.1 and is the classical method given on the Wikipedia QGD page.)

**Board 3d - Lasker's freeing manoeuvre**
Position after 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 h6 7.Bh4, Black to move.
FEN: rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7
Solution: 7...Ne4! 8.Bxe7 Qxe7 9.cxd5 Nxc3 10.bxc3 exd5
(7...Ne4 and 7...b6, the Tartakower, come out equal in our engine checks. Both are main lines.)

**Text**

The Queen's Gambit Declined gives Black a rock-solid centre (d5 and e6) at one cost: **the light-squared bishop on c8 is shut in by its own e6-pawn.** Almost all of Black's strategy in the QGD is about freeing that bishop and getting enough space; almost all of White's is about exploiting the fact that Black is a little cramped. When White exchanges on d5 early (cxd5 exd5), we reach the most important pawn structure in d4 openings: **the Carlsbad structure**. White has pawns a2, b2, d4, e3 and a half-open c-file; Black has a7, b7, c6, d5 and a half-open e-file. Black's c8-bishop is now free, which is why the Exchange is not a "win the bishop" line. Instead, it is a line where White chooses the plan.

**White's plans in the Carlsbad.** Coaches teach three. (1) The **minority attack**: Rab1 (or Rb1), b2-b4-b5. Two pawns (a and b) attack three (a, b, c). When the b-pawn reaches b5, every capture leaves Black with a weakness: if ...cxb5, the d5-pawn is isolated on the half-open c-file; if ...axb5 axb5 and later bxc6 bxc6, the c6-pawn is **backward** on a half-open file and c5 becomes a hole for White's knight. Then White piles up on the weak pawn, as in Board 3b. (2) The **central plan** (Botvinnik's): Nge2, f3 and e3-e4, using the extra centre pawn. (3) Castling long and a kingside pawn storm. The minority attack is the one every 1000-1600 player should know, because it wins by technique and works in queenless positions.

**Black's answers.** Black does not just wait for b4-b5. The ChessBase "Winning Academy" article (no. 28) and Nigel Davies (ChessCafe) give the same menu: (a) **counterattack on the kingside** with ...Ne4, ...Bf5 or ...Bg4, ...Nf8-g6, ...Qg5/h4 and a rook lift via e6 (Board 3a, Gligoric-Larsen in Example E14); White's minority attack does nothing for White's king. (b) **Slow it down with ...a5**, so that b4 can be met by ...axb4 opening the a-file for Black's rook. (c) Meet b4-b5 with **...c5** (accepting an isolated pawn but gaining activity) or ...cxb5 followed by ...a5 (a passed a-pawn). (d) **Exchange minor pieces and put a knight on d6**, which guards b5, c4 and e4 at once. Lose the minor pieces in the wrong way and you get the "bad knight vs good knight" endgame that Byrne won.

**Black's freeing manoeuvres in the Orthodox QGD (4.Bg5 Be7).** If White keeps the tension, Black has two classical ways to break the cramp, both named after world champions. **Capablanca's** (Board 3c): wait until White has played Bd3, then ...dxc4 (so the bishop has to move a second time to recapture), ...Nd5 to trade a pair of minor pieces, and then the freeing break **...e5** (or ...c5), which opens the c8-bishop's diagonal. **Lasker's** (Board 3d): ...h6 and ...Ne4, trading two pairs of minor pieces (the Be7 for the Bg5 and the Ne4 for the Nc3); with fewer pieces Black's lack of space no longer hurts. Both plans follow one principle: *the side with less space should exchange pieces.*

**Traps that come from the same ideas.** The QGD has its own "pin that isn't real", the mirror image of the Ruy Lopez. In the **Elephant trap** (Example E11) the knight on f6 looks pinned to the queen by Bg5, so White grabs 6.Nxd5?; but 6...Nxd5! 7.Bxd8 Bb4+! regains the queen with check and Black is a piece up. In the **Cambridge Springs** (6...Qa5) Black's queen pins the Nc3 along the a5-e1 diagonal and also X-rays g5 along the fifth rank: the moment ...dxc4 removes the d5-pawn, the Bg5 hangs (Example E12). In every opening of this lesson, the student who checks "is this pin real?" and "what happens when a pawn moves off this line?" saves points.

**Remember**
- The QGD's problem piece is Black's c8-bishop; Black frees it with ...e5/...c5 (after ...dxc4 and ...Nd5) or by exchanging pieces (Lasker's ...Ne4).
- Carlsbad structure: White's half-open c-file vs Black's half-open e-file. White's main plan is the minority attack Rb1, b4-b5, creating a backward c6-pawn or an isolated d5-pawn.
- Black's defences: kingside play via e4, ...a5 to delay b4, meet b5 with ...c5 or ...cxb5/...a5, put a knight on d6.
- A pin is not real if the pinned piece can move with check or with a bigger threat (Elephant trap: ...Nxd5! because Bxd8 is met by ...Bb4+).

---

### 2. Examples

**Ruy Lopez**

**E1. The Noah's Ark trap - Steiner vs Capablanca, Budapest 1929**
Game moves: 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 d6 5.d4 b5 6.Bb3 Nxd4 7.Nxd4 exd4 8.Qxd4?, Black to move.
FEN: r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 8
Solution: 8...c5! 9.Qd5 Be6 10.Qc6+ Bd7 11.Qd5 c4
Why it matters: the pawn chain a6-b5-c4 builds the "ark" around the Bb3: a4 is covered by the b5-pawn, a2 and c2 are occupied by White's own pawns, and Bxc4 bxc4 gives the bishop for two pawns, so the bishop is lost. Unique: 8...c5 is +2.5; every other move is about equal. The lesson is general: once Black has played ...a6 and ...b5, a white bishop on b3 can be trapped whenever White's c-pawn is still on c2 and White's queen is pushed around. Wikipedia notes 5.c3, 5.Bxc6+ or 5.O-O avoid it, and that 8.c3 or 8.Bd5 instead of 8.Qxd4 keeps White alive.

**E2. Making the threat real - Tarrasch vs Marco, Dresden 1892 (the Tarrasch trap in the Steinitz Defence)**
Game moves: 1.e4 e5 2.Nf3 Nc6 3.Bb5 d6 4.d4 Bd7 5.Nc3 Nf6 6.O-O Be7 7.Re1 O-O?, White to move.
FEN: r2q1rk1/pppbbppp/2np1n2/1B2p3/3PP3/2N2N2/PPP2PPP/R1BQR1K1 w - - 7 8
Solution: 8.Bxc6! Bxc6 9.dxe5 dxe5 10.Qxd8 Raxd8 11.Nxe5
Why it matters: with Re1 defending e4 and d4 attacking e5, the e5-pawn really is attacked twice and defended once after the trade on c6, so White wins a pawn. Marco then played 11...Bxe4? and lost more material: 12.Nxe4 Nxe4 13.Nd3 f5 14.f3 Bc5+ 15.Nxc5 Nxc5 16.Bg5 Rd5 17.Be7 Re8 18.c4, winning the exchange (Practice P7). Wikipedia recommends 7...exd4 instead of castling. Best (engine): 8.Bxc6, between +0.5 and +1.2 in our checks; 8.d5 (about +0.5) is the quieter alternative.

**E3. The Tarrasch trap in the Open Spanish (Tarrasch vs Zukertort, Frankfurt 1887, as given on Wikipedia's Tarrasch Trap page)**
Line: 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Nxe4 6.d4 b5 7.Bb3 d5 8.dxe5 Be6 9.c3 Be7 10.Re1 O-O 11.Nd4 Qd7??, White to move.
FEN: r4rk1/2pqbppp/p1n1b3/1p1pP3/3Nn3/1BP5/PP3PPP/RNBQR1K1 w - - 5 12
Solution: 12.Nxe6! fxe6 13.Rxe4! dxe4 14.Qxd7
Why it matters: the Open Spanish knight on e4 is Black's pride, but it is pinned against nothing once the d5-pawn is overloaded: 13.Rxe4 removes it, and if 13...dxe4 the d-file opens and the Qd7 falls. Unique (+3.5). The engine's best defence is 13...Bc5, still a piece down. Lesson: in the Open Spanish, the d5-pawn guards both e4 and the d-file; a queen on d7 behind it is a target.

**E4. The squeeze: Karpov's 24.Ba7! (Karpov vs Unzicker, Nice Olympiad 1974)**
Position after 23...Qd8, White to move.
FEN: r1rq1bk1/1n1b1p1p/3p1np1/1p1Pp3/1Pp1P3/2P1BNNP/R2Q1PP1/1B2R1K1 w - - 2 24
Solution: 24.Ba7!
Why it matters: after d4-d5 and ...c4 the structure is fixed, and the only open file is the a-file. Black wanted ...Ra8 to trade rooks and relieve the cramp; 24.Ba7 plugs the file with a bishop, keeping both white rooks and the space advantage. GM Rafael Leitao calls it perhaps Karpov's most famous move. In our engine checks 24.Ba7 came out either as the top move or within 0.1 of it (about +0.6 to +1.0): the move is not about tactics but about denying Black any plan. Karpov then regrouped to the kingside (Ne2, Nh2, f4-f5) and won (Practice P13).

**E5. Exchange Variation endgame play - Lasker vs Capablanca, St Petersburg 1914**
Game moves: 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 dxc6 5.d4 exd4 6.Qxd4 Qxd4 7.Nxd4 Bd6 8.Nc3 Ne7 9.O-O O-O 10.f4 Re8 11.Nb3 f6, White to move.
FEN: r1b1r1k1/1pp1n1pp/p1pb1p2/8/4PP2/1NN5/PPP3PP/R1B2RK1 w - - 0 12
Solution: 12.f5! b6 13.Bf4 Bb7 14.Bxd6 cxd6 15.Nd4 Rad8 16.Ne6
Why it matters: the Exchange Variation's idea is structural. White has a healthy 4-vs-3 kingside majority, Black's queenside majority is crippled by the doubled c-pawns, and Black's compensation is the bishop pair. Lasker's 12.f5 fixes Black's e- and f-structure, takes e6 from the Bc8 and prepares Bf4xd6 (removing one bishop) and Nd4-e6, a knight outpost that no Black pawn can challenge. 12.f5 is the engine's top move (about equal at depth 18), and 16.Ne6 is the best move in that position (+0.7). Capablanca himself disputed that 12.f5 was winning, and the engine agrees: it is strategically strong, not decisive. That is a good example of where coaches and computers differ.

**Sicilian Defence**

**E6. The ...d5 gambit and the octopus knight - Karpov vs Kasparov, World Championship, Moscow 1985, game 16**
Game moves: 1.e4 c5 2.Nf3 e6 3.d4 cxd4 4.Nxd4 Nc6 5.Nb5 d6 6.c4 Nf6 7.N1c3 a6 8.Na3 d5!? 9.cxd5 exd5 10.exd5 Nb4 11.Be2 Bc5 12.O-O O-O 13.Bf3 Bf5 14.Bg5 Re8 15.Qd2 b5 16.Rad1, Black to move.
FEN: r2qr1k1/5ppp/p4n2/1pbP1bB1/1n6/N1N2B2/PP1Q1PPP/3R1RK1 b - - 1 16
Solution: 16...Nd3! 17.Nab1 h6 18.Bh4 b4 19.Na4 Bd6
Why it matters: Kasparov gave a pawn with 8...d5 to free his game and get open lines. 16...Nd3 (the engine's top move, +0.6 for Black) plants a knight on the hole created by White's c4/e4-pawn trades: it is defended by the Bf5 and cannot be challenged by a pawn. The knight stayed there until move 34, paralysing White's rooks and the Na3/b1 knights, which Kasparov described as paralysing all three of White's major pieces. Honest note: the engine does not like 8...d5 itself (about -0.5), and the chess.com annotation records that 12.Be3 was later found to keep White's extra pawn. The plan of ...d5, ...Nb4-d3 is still the textbook illustration of what Black wants: activity and outposts in exchange for a pawn.

**E7. ...Rxc3, the Sicilian exchange sacrifice - Boleslavsky vs Geller, Candidates Tournament, Zurich 1953**
Game moves: 1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 d6 6.g3 Bg4 7.f3 Bd7 8.Be3 g6 9.Qd2 Bg7 10.O-O-O O-O 11.g4 Rc8 12.Kb1 Ne5 13.h4 b5 14.Bh6 Bxh6 15.Qxh6, Black to move.
FEN: 2rq1rk1/p2bpp1p/3p1npQ/1p2n3/3NP1PP/2N2P2/PPP5/1K1R1B1R b - - 0 15
Solution: 15...Rxc3! 16.bxc3 Qa5 17.Qe3 Qa3
Why it matters: White's h-file attack (h5) was about to land. Geller removed the Nc3, which guards e4, b1, a2 and d5, and his queen and b-pawn got straight at the exposed king: 16...Qa5, ...Qa3, and after 18.h5 the game went 18...b4; Black later won the c3-pawn and the game. The engine confirms 15...Rxc3 is clearly the best practical choice (it still rates White slightly better, about +0.6, but every other move is at least 0.35 worse for Black). One honest correction from the engine: after 18.h5, 18...Nxf3! (instead of the game's 18...b4) would have given Black the advantage at once. The source notes that 14...Rxc3, one move earlier, was less good: timing matters. Wait for the moment when White's queen has left the defence (15.Qxh6).

**E8. White wins the race - Karpov vs Korchnoi, Candidates final, Moscow 1974, game 2 (the finish)**
Position after 23...Bc6, White to move.
FEN: 4r1k1/pp2pp1p/2bp1npQ/q2N4/4PN2/5P2/PPP5/2K4R w - - 3 24
Solution: 24.e5! Bxd5 25.exf6 exf6 26.Qxh7+ Kf8 27.Qh8+
Why it matters: this is the end of Board 2c. Every white move is about one thing: removing the Nf6, the only piece that guards h7. 24.e5 attacks it with a pawn; after 25.exf6 the h-file is decisive and Korchnoi resigned after 27.Qh8+. Unique: 24.e5 is +4.3; the next move is about equal. Earlier, Karpov's prophylaxis 16.Nde2 and 19.Rd3 meant that ...Rxc3 could be answered by Rxc3 or Nxc3 without wrecking his pawns: the white side of the ...Rxc3 lesson.

**E9. Siberian trap (Smith-Morra Gambit) - Kolenbet vs Schipkov, Khabarovsk 1987 (per Wikipedia)**
Line: 1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7 7.O-O Nf6 8.Qe2 Ng4 9.h3??, Black to move.
FEN: r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N1P/PP2QPP1/R1B2RK1 b kq - 0 9
Solution: 9...Nd4!
Why it matters: Black's queen on c7 and knight on g4 both aim at h2. 9...Nd4 hits the Qe2 and threatens ...Nxf3+ followed by ...Qh2#; 10.Nxd4?? Qh2# is mate at once. White's best is 10.hxg4 Nxe2+ 11.Bxe2, losing the queen for a knight. Unique (+3.4). The Sicilian lesson: when White plays a gambit for development, Black's own pieces still hit h2 down the b8-h2 diagonal; White's "natural" h3 kicking the knight loses.

**E10. The Magnus Smith trap - Sozin / Dragon with 6.Bc4 (Wikipedia; Fischer's analysis in My 60 Memorable Games)**
Line: 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 Nc6 6.Bc4 g6?! 7.Nxc6 bxc6 8.e5! dxe5??, White to move.
FEN: r1bqkb1r/p3pp1p/2p2np1/4p3/2B5/2N5/PPP2PPP/R1BQK2R w KQkq - 0 9
Solution: 9.Bxf7+! Kxf7 10.Qxd8
Why it matters: when the d-file opens with Black's queen on d8 and White's on d1, Bxf7+ deflects the king and the queen falls. This is the d-file (White's half-open file in the Sicilian) turning into a weapon. Unique (+6.1). The correct defence was 8...Ng4 (Fischer).

**Queen's Gambit Declined**

**E11. The Elephant trap - Mayet vs Harrwitz, Berlin 1848 (earliest known game, per Wikipedia)**
Line: 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5?, Black to move.
FEN: r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6
Solution: 6...Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Kxd8
Why it matters: the Nf6 is pinned, but the Nd5 capture happens with the *other* knight, and when White takes the queen, Black takes it back with check (...Bb4+ forces Qd2). Black ends up a piece for a pawn ahead. Unique (+3.5 to +4.0). 8...Kxd8 (Harrwitz's choice, keeping the pin on the Qd2 so ...Bxd2+ follows) is the engine's preference; the textbook 8...Bxd2+ 9.Kxd2 Kxd8 also leaves Black a piece for a pawn up. The general rule: a pin is not real when the pinned side has a counter-check.

**E12. The Cambridge Springs trap (Wikipedia QGD page)**
Line: 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.e3 c6 6.Nf3 Qa5 7.Nd2 Bb4 8.Qc2 O-O 9.Bd3??, Black to move.
FEN: r1b2rk1/pp1n1ppp/2p1pn2/q2p2B1/1bPP4/2NBP3/PPQN1PPP/R3K2R b KQ - 7 9
Solution: 9...dxc4! 10.Bxf6 cxd3 11.Qxd3 Nxf6
Why it matters: the Qa5 does two jobs: it pins the Nc3 with ...Bb4, and it eyes g5 along the fifth rank behind the d5-pawn. 9...dxc4 removes that pawn with tempo on the Bd3, and the Bg5 is attacked. White cannot save both bishops (the in-between 10...cxd3! is the key). Unique (+4.0); the engine also shows 10.Nxc4 Qxg5. Remember the Cambridge Springs motto: *watch the a5-e1 diagonal and the fifth rank.*

**E13. The minority attack break - Evans vs Opsahl, Dubrovnik Olympiad 1950 (Wikipedia's model game)**
Game moves: 1.d4 Nf6 2.c4 e6 3.Nc3 d5 4.Bg5 Nbd7 5.e3 Be7 6.Qc2 O-O 7.cxd5 exd5 8.Nf3 c6 9.Bd3 Re8 10.O-O Nf8 11.Rab1 Ne4 12.Bxe7 Qxe7 13.b4 a6 14.a4 Nxc3 15.Qxc3 Bg4 16.Nd2 Qg5 17.Rfc1 Re6, White to move.
FEN: r4nk1/1p3ppp/p1p1r3/3p2q1/PP1P2b1/2QBP3/3N1PPP/1RR3K1 w - - 5 18
Solution: 18.b5! axb5 19.axb5 Bh3 20.g3 Rae8 21.bxc6 bxc6
Why it matters: the textbook sequence Rab1, b4, a4, b5. Black played actively on the kingside (...Qg5, ...Re6, ...Bh3), but White's queenside break still produced the weak c6-pawn and the hole on c5. 18.b5 is the engine's top move (+0.35). White went on to win (1-0, score as published by the Exeter Chess Club). Note 13...a6 14.a4: Black's ...a6 does not stop b5; it only makes White prepare it with a4.

**E14. Black's kingside answer - Gligoric vs Larsen, 1966 (score as published by the Exeter Chess Club)**
Game moves: 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.e3 c6 7.Bd3 Be7 8.Qc2 O-O 9.Nf3 Re8 10.O-O Nf8 11.Rab1 a5 12.a3, Black to move.
FEN: r1bqrnk1/1p2bppp/2p2n2/p2p2B1/3P4/P1NBPN2/1PQ2PPP/1R3RK1 b - - 0 12
Solution: 12...Ne4! 13.Bxe7 Qxe7 14.b4 Bf5 15.Bxe4 dxe4 16.Ne5 axb4 17.axb4
Why it matters: Black first used 11...a5 so that b4 could be met by ...axb4 (opening the a-file for the Ra8), then went for the e4-square and the kingside: ...Ne4, ...Bf5, ...Qg5, ...h5-h4 and finally ...f5-f4. Larsen won. 12...Ne4 is level with the engine's top move (12...Ng6). This is the "counterattack on the kingside" defence that Nigel Davies and the Exeter article call the main antidote to the minority attack.

---

### 3. Notes

**A. Ruy Lopez - study notes**

1. *The central question is e5.* All White plans (Bxc6 + Nxe5, d4, Re1) are about the e5-pawn. All Black plans (...a6, ...b5, ...d6, ...Na5/...c5, ...exd4, ...Nxe4) are about keeping e5 or getting compensation for giving it up. Wikipedia: "White's apparent threat to win Black's e-pawn with 4.Bxc6 dxc6 5.Nxe5 is illusory because Black can respond 5...Qd4"; once White defends e4 with 6.Re1 or 6.d3, "7.Bxc6 followed by 8.Nxe5 threatens to win a pawn". Source: https://en.wikipedia.org/wiki/Ruy_Lopez
2. *Recognition sign of a real threat:* count defenders of e4. If e4 is defended by a rook or a pawn, Bxc6 + Nxe5 works. If e4 is loose, ...Qd4 (fork) or ...Nxe4 regains the pawn (see Practice P1, where with White castled both work).
3. *Exchange Variation (4.Bxc6 dxc6):* Black's doubled c-pawns cripple the queenside majority, so a pure pawn endgame favours White; White's plan is to trade pieces (5.d4 exd4 6.Qxd4 Qxd4), create a kingside passed pawn and use the outposts (Nd4-e6/f5). Black's compensation: the bishop pair and open diagonals, so Black must play actively and avoid exchanges. Source: https://en.wikipedia.org/wiki/Ruy_Lopez,_Exchange_Variation and Lasker-Capablanca 1914, moves from https://chessskill.blogspot.com/2021/03/lasker-capablanca-1914.html
4. *Noah's Ark:* the a6-b5-c4 pawn chain traps a bishop on b3. Recognise it when (a) Black has ...a6 and ...b5, (b) White's c-pawn still blocks c2 or White has no a2-a4 resource, (c) White's queen can be chased with tempo (...c5, ...Be6). Also in the Sicilian Rossolimo: 3...a6 4.Ba4?? b5 5.Bb3 c4 (Practice P3). And in the Anti-Marshall (8.d4 exd4 9.Nxd4? Nxd4 10.Qxd4 c5, Checkpoint A6). Source: https://en.wikipedia.org/wiki/Noah%27s_Ark_Trap and the Ruy Lopez page.
5. *Closed Spanish move-order logic:* 8.c3 (prepare d4 and keep a retreat square for the bishop on c2), 9.h3 (stop ...Bg4 pinning the Nf3 and hitting d4). Black's three classical systems: **Chigorin 9...Na5** (chase the bishop, play ...c5 and ...Qc7); **Breyer 9...Nb8** (reroute to d7 to support e5, free the c-pawn); **Zaitsev 9...Bb7** (pressure on e4 after ...Re8). Sources: Wikipedia Ruy Lopez page; Closed Spanish guide https://www.brainbound.blog/closed-spanish-ruy-lopez-guide
6. *The d4-d5 decision (Chigorin):* closing with d5 is right when (a) Black's knight is offside on a5 or has to retreat to d8/b7, (b) White can open the a-file with a4, and (c) White's pieces can swing to the kingside (Nf1-g3, f4/Nf5). Karpov-Unzicker is the model (GM Rafael Leitao's annotations: https://rafaelleitao.com/karpov-x-unzicker). Karpov played 13.d5 Nd8 14.a4 Rb8 15.axb5 axb5 16.b4 (fixing the queenside and stopping ...c4 from becoming active), 17.Nf1, 21.Ng3, 22.Ra2 and 24.Ba7! (blocking the a-file so Black can never trade rooks), then 29.Nh2, 30.f4, 31.f5, 35.Bh5 and the decisive 41.Bxf7+.
7. *The knight tour:* Nb1-d2-f1-g3/e3. Why it works: f1 is empty after O-O and Re1; on g3 the knight eyes f5 and h5 and supports f2-f4; on e3 it eyes d5 and f5. Black's mirror: ...Nf6-d7 (Breyer) or ...Nc6-d8-e6. Typical mistake: playing Nbd2 and leaving it there, which blocks the Bc1 and the queen's view of d-file.
8. *Typical mistakes at club level.* (a) White plays an early Bxc6 + Nxe5 before Re1/d3 and loses the e4-pawn to ...Qd4. (b) Black plays ...b5 and then forgets the a4 lever, so after axb5 axb5 the a-file is White's. (c) White plays d4 too early without c3 (allowing ...exd4 and ...Nxe4 tricks, see the Noah's Ark line with 5.d4). (d) Black castles into the Tarrasch-type trap (Steinitz Defence 7...O-O? 8.Bxc6), Example E2.
9. *Coaches agree and differ.* All sources agree that the early Bxc6/Nxe5 is not a threat until e4 is defended. They differ on the Exchange Variation: Fischer revived it as a serious try (Wikipedia notes his 1992 games), while older textbooks treated it as drawish; Capablanca's comment on Lasker's 12.f5 (that it was not simply winning) is confirmed by Stockfish (about equal), so 12.f5 is best taught as "the right plan", not "the winning move".

**B. Open Sicilian - study notes**

1. *The imbalance:* Black traded a wing pawn (c5) for a centre pawn (d4): two centre pawns against one, half-open c-file. White: development lead, space, half-open d-file, attacking chances. Plan logic follows: White must use time (attack, sacrifices), Black must survive and convert structure.
2. *The ...d5 break:* the most important freeing move in Sicilians. Signs it is coming: Black has ...Nc6, ...Nf6, ...Be7/...g7, and White has not controlled d5 enough (no Bc4, no Nd5 support). In the Yugoslav Attack 9.O-O-O d5! is a main line (Wikipedia: "...d6-d5 frees the centre and is a key break"), which is why many players choose 9.Bc4 (controlling d5) instead. Source: https://en.wikipedia.org/wiki/Sicilian_Defence,_Dragon_Variation,_Yugoslav_Attack
3. *The d5-square:* in ...e5 Najdorf/Sveshnikov structures d5 is a hole. White aims Nc3-d5, Bg5xf6 (removing a defender), Bc4/Be2-g4 (trading Black's Be6 or Bc8). Black answers with ...Be6, ...Bxd5 (making White recapture with the e-pawn, which leaves Black's e5-pawn free and White's d5-pawn a target on the c-file) and ...Nb6/...Nf6. Rule of thumb: if White gets a *piece* on d5 that Black cannot exchange, White is better; if White must recapture on d5 with the e-pawn, Black is usually fine.
4. *...Rxc3:* "giving up the rook for the knight on c3 is almost mandatory in Dragon lines; in other Sicilians the compensation is less clear" (chess.com article https://www.chess.com/article/view/sicilian-exchange-sac). Black's compensation: wrecked queenside pawns, the e4-pawn loses its defender, open lines to the white king, and often a pawn. The exchange sac is also strong in endgames: Black's compact pawns versus White's three pawn islands. Model: Boleslavsky-Geller 1953 (moves from https://tartajubow.blogspot.com/2021/11/the-exchange-sacrifice-in-sicilian.html). Timing tip from the same source: 14...Rxc3 was weaker; 15...Rxc3, after White's queen went to h6, worked.
5. *Opposite-side castling race - checklist:* (a) Which pawns open a file against the enemy king? (b) Which enemy piece is the key defender (Bg7 in the Dragon, Nf6 against h7, Nc3 against ...b4)? (c) Who is faster, counting moves to the first real threat? (d) Any defensive move must kill the opponent's attack completely or it just loses a tempo. Karpov-Korchnoi 1974 game 2 (moves from https://gameknot.com/annotation.pl/world-chamionship-qualifying-match-moscow-1974?gm=45792; annotations summarised by IM Sam Copeland at https://www.chess.com/blog/SamCopeland/anatoly-karpov-explains-the-sicilian-dragon-best-of-the-70s-karpov-vs-korchnoi): h4-h5, Bh6 (trading the Dragon bishop), g4-g5 (driving away the Nf6), the exchange sac 21.Rd5!! and 24.e5!!. Note White's prophylaxis 16.Nde2 and 19.Rd3 against ...Rxc3.
6. *Variation plans in one line each.* **Najdorf**: ...a6 keeps b5 and c5 options; vs English Attack (Be3, f3, Qd2, O-O-O, g4-g5) Black races with ...b5-b4 and ...a5-a4 and keeps the king in the centre if needed. **Dragon**: Bg7 on the long diagonal plus c-file; White's antidote Be3-h6 and h4-h5. **Scheveningen**: small centre d6/e6; breaks ...d5 or ...e5; vs the Keres Attack (g4) Black plays ...h6 or ...d5. **Taimanov/Kan**: ...a6, ...Qc7, flexible pawns; ...d5 in one go if allowed (Kasparov's 8...d5).
7. *Typical mistakes.* White: castling long and then defending instead of attacking; allowing ...d5 for free; leaving the Nc3 without a second defender when a rook is on c8. Black: moving pawns in front of the castled king (it gives White's storm a hook: h4-h5 needs ...g6 to hit); grabbing a pawn when the clock says "attack"; forgetting the Bxf7+ / Qxd8 trick on the open d-file (Magnus Smith trap, Example E10).
8. *Traps to know.* Siberian trap in the Morra: ...Qc7, ...Ng4, ...Nd4 with ...Qh2# (https://en.wikipedia.org/wiki/Sicilian_Defence,_Smith%E2%80%93Morra_Gambit,_Siberian_Trap). Magnus Smith trap: 8.e5 dxe5?? 9.Bxf7+ (https://en.wikipedia.org/wiki/Sicilian_Defence,_Magnus_Smith_Trap). Rossolimo Noah's Ark: 4.Ba4?? b5 5.Bb3 c4.
9. *Coaches agree and differ.* All sources agree on ...Rxc3 and the c-file as Black's main queenside weapon. On Kasparov's 8...d5 gambit: Kasparov's practical result and the chess.com annotation praise the plan, but later analysis (12.Be3) and Stockfish (about -0.5) say White can keep the pawn. Teach it as "a plan worth a pawn in a practical game", not as a refutation.

**C. Queen's Gambit Declined - study notes**

1. *The problem bishop:* Black's c8-bishop is blocked by e6. Every QGD plan for Black either frees it (...e5, ...c5, ...b6 + ...Bb7 in the Tartakower) or makes it irrelevant by exchanges (Lasker).
2. *Capablanca's freeing manoeuvre:* 7.Rc1 c6 8.Bd3 dxc4 9.Bxc4 Nd5 10.Bxe7 Qxe7 11.O-O Nxc3 12.Rxc3 e5 (Wikipedia gives 13.dxe5 Nxe5 14.Nxe5 Qxe5 15.f4 Qe7). Timing: ...dxc4 *after* Bd3 so White loses a tempo recapturing. Source: https://en.wikipedia.org/wiki/Queen%27s_Gambit_Declined
3. *Lasker's manoeuvre:* 6...h6 7.Bh4 Ne4 8.Bxe7 Qxe7: two pairs of minor pieces disappear. Anand used it to retain his title against Topalov in 2010 (Wikipedia).
4. *Carlsbad structure:* White plans are (1) minority attack, (2) central e3-e4 with Nge2 and f3 (Botvinnik), (3) kingside attack. Black plans are kingside play via e4, the ...a5/...b5 queenside counter, ...c5 at the right moment. The lichess blog (https://lichess.org/ublog/kP1UJAlc/redirect) even ranks the minority attack as "Plan C" behind the "Pillsbury post-up" (Ne5 with f4) and Botvinnik's central roller, which is a useful reminder that b4-b5 is not the only plan.
5. *Minority attack step by step:* Rb1 (or Qc2 + Rab1), b2-b4, a2-a4 (if Black has ...a6), b4-b5, then bxc6 at the moment when Black must recapture with the b-pawn. Result: a backward c6-pawn on a half-open file plus a hole on c5 for a knight, or an isolated d5-pawn after ...cxb5. Then put rooks on the c-file and a knight on c5 or e5. Chess.com: "aiming to exchange the b-pawns (or both a- and b-pawns) and leave Black with a backward c-pawn" (https://www.chess.com/terms/minority-attack-chess), with the model games Capablanca-Golombek 1939, Denker-Horowitz 1933 and Karpov-Lautier.
6. *Timing warnings:* Nigel Davies (https://chesscafe.com/the-skittles-room/the-minority-attack-by-nigel-davies/) shows that b5 played too early allows ...cxb5 with tactics against a white bishop on b5, or ...c5 with good play; in Byrne-Eliskases White first exchanged the Nb6 (12.Na4) because that knight could jump to c4 and block the plan.
7. *Defences (ChessBase Winning Academy no. 28, https://en.chessbase.com/newsroom/post/the-winning-academy-28-how-to-defend-against-a-minority-attack):* (1) exchange three pairs of minor pieces and put a knight on d6; (2) answer b5 with ...c5 and use c3/c4/c5, best with the bishop pair; (3) answer b5 with ...cxb5 and ...a5, creating a passed a-pawn; (4) heavy-piece endgames, defending c6 from the side (rook on e6). Davies and the Exeter Chess Club article (https://www.exeterchessclub.org.uk/content/whos-afraid-big-bad-minority-attack) stress the kingside counterattack via e4 as the main practical defence. **Where they differ:** the ChessBase author treats the queenside and endgame methods as the most reliable; Davies treats kingside counterplay as the main weapon. Gligoric-Larsen shows the kingside method; Evans-Opsahl shows that kingside activity alone may not be enough when White's break still lands.
8. *Traps.* Elephant trap (https://www.wikiwand.com/en/articles/Elephant_Trap): 6.Nxd5? Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8. Cambridge Springs trap: 9.Bd3?? dxc4 10.Bxf6 cxd3 (Wikipedia QGD page). Queen's Gambit Accepted: holding the pawn with 3...b5? loses to 4.a4 c6 5.axb5 cxb5 6.Qf3, hitting the a8-rook down the long diagonal (Practice P2). Albin Counter-Gambit (Lasker trap): 4.e3? Bb4+ 5.Bd2 dxe3 6.Bxb4?? exf2+ 7.Ke2 fxg1=N+! (Practice P6).
9. *Typical mistakes.* White: grabbing d5 (Elephant trap), playing b4-b5 before the pieces support it, forgetting Black's ...Ne4 + kingside attack. Black: passive play with the c8-bishop never developed; allowing bxc6 when the c6-pawn can only be defended passively; ...dxc4 before White has spent a tempo on Bd3.

**Further reading (books named by coaches; not opened online for this lesson):** Andrew Soltis, *Pawn Structure Chess* (chapters on the Carlsbad, the Open Sicilian and the Spanish structures); Mauricio Flores Rios, *Chess Structures: A Grandmaster Guide* (Carlsbad, Najdorf/Scheveningen and Closed Spanish chapters); Garry Kasparov, *My Great Predecessors* and the 1985 match book for E6; Fischer, *My 60 Memorable Games* for the Magnus Smith trap analysis.

---

### 4. Practice

Graded from easy (P1) to hard (P14). Each position is from one of the three openings and tests an idea from the Lesson.

**P1 (easy). Ruy Lopez: is the threat real?** Line: 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Bxc6 dxc6 7.Nxe5. Black to move.
FEN: r1bqk2r/1pp1bppp/p1p2n2/4N3/4P3/8/PPPP1PPP/RNBQ1RK1 b kq - 0 7
Solution: 7...Nxe4! 8.d3 Nd6
Explanation: e4 is undefended (no Re1 yet), so Black regains the pawn at once. 7...Qd4 8.Nf3 Qxe4 also works (engine: Nxe4 +0.25, Qd4 equal). This is why 6.Bxc6 is not a threat before Re1.

**P2 (easy). Queen's Gambit Accepted: why you don't hold the c4-pawn.** Line: 1.d4 d5 2.c4 dxc4 3.e3 b5? 4.a4 c6 5.axb5 cxb5. White to move.
FEN: rnbqkbnr/p3pppp/8/1p6/2pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 6
Solution: 6.Qf3!
Explanation: the queen hits the a8-rook along the long diagonal and the knight on b8 is pinned against it. White wins material. Unique (+3.6). The opening lesson: in the Queen's Gambit, Black should give the pawn back, not cling to it with ...b5.

**P3 (easy). Noah's Ark in the Sicilian Rossolimo.** Line: 1.e4 c5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4?? b5 5.Bb3. Black to move.
FEN: r1bqkbnr/3ppppp/p1n5/1pp5/4P3/1B3N2/PPPP1PPP/RNBQK2R b KQkq - 1 5
Solution: 5...c4!
Explanation: the c5-pawn already exists, so one push closes the trap: the Bb3 has no square. Unique (+2.5). Wikipedia: 4.Bxc6 was necessary.

**P4 (easy-medium). The Fishing Pole trap (Ruy Lopez, Berlin).** Line: 1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 4.O-O Ng4 5.h3 h5 6.hxg4 hxg4 7.Nxe5?. Black to move.
FEN: r1bqkb1r/pppp1pp1/2n5/1B2N3/4P1p1/8/PPPP1PP1/RNBQ1RK1 b kq - 0 7
Solution: 7...Qh4! 8.f4 g3 9.Qh5 Qxh5 10.Bxc6 Qh1#
Explanation: the h-file opened by White's own hxg4 is Black's highway; ...Qh4 and ...g3 mate on h2 or h1. Mate in 4 (unique). The real mistake was 6.hxg4?: after 6...hxg4 the knight on f3 is attacked and the h-file is open, and the engine already gives Black about +2.5 whatever White does. White should simply have retreated or ignored the knight (5.h3 h5 6.d4 or 6.c3).

**P5 (easy-medium). Siberian trap, second version (Kramadzhian vs Schipkov, Novosibirsk 1988, per Wikipedia).** Line: 1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7 7.O-O Nf6 8.Qe2 Ng4 9.Bb3??. Black to move.
FEN: r1b1kb1r/ppqp1ppp/2n1p3/8/4P1n1/1BN2N2/PP2QPPP/R1B2RK1 b kq - 7 9
Solution: 9...Nd4!
Explanation: same pattern as Example E9: attack the queen while threatening ...Nxf3+ and ...Qxh2#. Unique (+5.8).

**P6 (medium). Albin Counter-Gambit, Lasker trap.** Line: 1.d4 d5 2.c4 e5 3.dxe5 d4 4.e3? Bb4+ 5.Bd2 dxe3 6.Bxb4??. Black to move.
FEN: rnbqk1nr/ppp2ppp/8/4P3/1BP5/4p3/PP3PPP/RN1QKBNR b KQkq - 0 6
Solution: 6...exf2+! 7.Ke2 fxg1=N+! 8.Ke1 Qh4+
Explanation: promoting to a *knight* gives check, so White never gets time for Qxd8. (8.Rxg1 Bg4+ wins the queen.) Unique (+5.4). Lesson: in gambit lines, count checks before captures.

**P7 (medium). Tarrasch vs Marco, Dresden 1892 - finish the trap.** White to move.
FEN: 5rk1/ppp3pp/8/2nr1pB1/8/5P2/PPP3PP/R3R1K1 w - - 2 17
Solution: 17.Be7! Re8 18.c4
Explanation: the bishop forks the rook on f8 and controls c5; after ...Re8, c2-c4 attacks the Rd5, and the Re8/Be7 pin means White wins the exchange. Unique (+3.9). Black resigned.

**P8 (medium, positional). Avoid the Elephant trap.** Line: 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5. White to move. Does Nxd5 win a pawn? If not, what is the plan?
FEN: r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq - 0 6
Solution: 6.e3
Explanation: 6.Nxd5? loses a piece to 6...Nxd5! 7.Bxd8 Bb4+. The pin on f6 is not real. The right plan is to develop for the Carlsbad structure: e3, Bd3, Qc2, Nge2 or Nf3, and later Rb1 + b4 (minority attack). Engine: 6.e3 +0.4; 6.Qc2 and 6.Nf3 are equal alternatives.

**P9 (medium, positional). Evans vs Opsahl, Dubrovnik 1950 - complete the minority attack.** White to move.
FEN: 4rnk1/1p3ppp/2p1r3/1P1p2q1/3P4/2QBP1Pb/3N1P1P/1RR3K1 w - - 1 21
Solution: 21.bxc6 bxc6
Explanation: this is the moment: after 21.bxc6 Black must recapture with the b-pawn, leaving a backward c6-pawn on the half-open c-file and the c5-hole. (The engine's top move 21.Bf1, trading Black's active Bh3 first, is equally good, +0.27 vs +0.22. Evans played 21.bxc6 and then 22.Bf1.) Next White plays Rb6 and Qb4 to tie Black down.

**P10 (medium). Gligoric vs Larsen, 1966 - Black cashes in.** Black to move.
FEN: 8/4rbpk/2pr1q2/1p6/1P1Pp2p/1N2R2P/5PP1/3QR1K1 b - - 7 37
Solution: 37...Bxb3! 38.Rxb3 Rxd4
Explanation: removing the knight that defends d4 wins the pawn; Black's rooks then dominate the d-file. The isolated d4-pawn is the hidden cost of the Carlsbad when Black's pieces are active. Best (+0.5 for Black); the next move is only equal.

**P11 (medium-hard). Karpov vs Korchnoi, 1974 - the race.** White to move.
FEN: 2r3k1/pp1bpp1p/3p1npQ/q5r1/4P3/2NR1P2/PPP1N3/2K4R w - - 0 21
Solution: 21.Rd5! Rxd5 22.Nxd5
Explanation: White gives the exchange to deflect Black's rook from the fifth rank, so that the Nd5 hits the Nf6 (the only guard of h7) and e7. Unique (+3.4); every other move is worse than equal. In opposite-castling races, material is secondary to removing the key defender.

**P12 (hard). Karpov vs Kasparov, Moscow 1985, game 16 - the octopus strikes.** White has just played 34.Qxd3, taking the d3-knight. Black to move.
FEN: 2r1r3/5pk1/6bp/8/Np1qnRP1/1P1Q2P1/6BP/1N1R3K b - - 0 34
Solution: 34...Nf2+! 35.Rxf2 Bxd3
Explanation: the fork-check deflects the rook from f4, and the bishop takes the queen. Unique (+4.6; 34...Qxd3 is only +2.1). Kasparov won after 36.Rfd2 Qe3 37.Rxd3 Rc1 and ...Re1+.

**P13 (hard). Karpov vs Unzicker, Nice 1974 - the kingside payoff of the Closed Spanish.** White to move.
FEN: r1rnq1k1/B1n2bb1/3p1p1p/1p1PpPpB/1Pp1P3/R1P1N1NP/R5P1/3Q2K1 w - - 12 41
Solution: 41.Bxf7+! Nxf7 42.Qh5 Nd8 43.Qg6 Kf8 44.Nh5
Explanation: with Black's pieces stuck on the queenside, White trades Black's best defender (the f7-bishop) and the queen invades the light squares g6 and h5. Unzicker resigned after 44.Nh5. White is winning in many ways here (engine: 41.Bg6 +3.7, Bxf7+ also wins); the point is the method: switch from the queenside space to the kingside after d4-d5 and f4-f5.

**P14 (hard, theory with understanding). Yugoslav Attack 9.O-O-O d5: what after 12.Bd4?** Line: 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6 9.O-O-O d5 10.exd5 Nxd5 11.Nxc6 bxc6 12.Bd4. Black to move.
FEN: r1bq1rk1/p3ppbp/2p3p1/3n4/3B4/2N2P2/PPPQ2PP/2KR1B1R b - - 1 12
Solution: 12...e5! 13.Bc5 Be6
Explanation: Black's pawn sacrifice is about the centre and the open b-file: 12...e5 kicks the bishop with tempo and 13...Be6 (Wikipedia calls it "!!") develops while giving up the exchange on f8 if White wants it, for a big centre and attack. Engine: 12...Bxd4 and 12...Nxc3 are equally good (all about -0.6 from Black's point of view, i.e. White slightly better, the normal price of the gambit); the thing Black must not do is play slowly.

---

### 5. Checkpoint (test)

**Checkpoint A: Ruy Lopez**

A1. After 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7, why is 6.Bxc6 dxc6 7.Nxe5 *not* a winning plan for White?
- a) Because the Nc3 is missing
- b) Because the e4-pawn is undefended, so Black regains the pawn with ...Nxe4 or ...Qd4
- c) Because Black's king is in the centre
- d) Because the bishop pair is worth more than a pawn
Answer: b. Why: the threat on e5 is only real when e4 is protected (Re1 or d3). With e4 loose, Black gets the pawn back immediately (Practice P1).

A2. In the Closed Spanish, what is the main purpose of 9.h3?
- a) To prepare g4 and a kingside pawn storm
- b) To make luft so the king is safe against back-rank mates
- c) To stop ...Bg4, which would pin the Nf3 and add pressure on d4 before White plays d4
- d) To prepare Nh2-g4
Answer: c. Why: White's whole set-up (c3, d4) depends on the Nf3 defending d4; ...Bg4 would pin it. Luft is a side benefit; the h2-square for a knight (Nh2-g4) is used later, as in Karpov-Unzicker, but it is not the main reason.

A3. After the Chigorin moves 9...Na5 10.Bc2 c5 11.d4 Qc7, White plays 12.Nbd2 and later d4-d5. Which statement best describes the new situation?
- a) The centre is closed; White plays a4 on the queenside and prepares f4/Nf5 on the kingside, while Black's Na5 must find a way back into play
- b) The centre is open, so the bishop pair decides
- c) Black's best plan is now ...d5
- d) White should now castle queenside
Answer: a. Why: closing the centre makes play happen on the wings. White's a4 lever attacks b5; Black regroups the knight (...Nb7, ...Nd8) and looks for ...f5 or ...c4.

A4. Why does White's queen's knight usually go b1-d2-f1-g3 in the Spanish instead of b1-c3?
- a) c3 is occupied by White's c-pawn (played to support d4), and on d2 the knight blocks the c1-bishop
- b) Because Nc3 loses to ...Bb4
- c) Because the knight is needed to defend b2
- d) Because g3 is the only outpost on the board
Answer: a. Why: the c3-pawn is part of White's central plan, so the knight goes the long way round: via f1 (free after Re1) to g3 or e3, where it eyes f5, h5 and d5.

A5. In which of these positions does the Noah's Ark trap threaten White?
- a) White bishop on b5, Black pawns a7, b7, c7
- b) White bishop on b3, White pawn on c2, Black pawns a6, b5, c5, and White's queen can be chased with tempo
- c) White bishop on c4, Black pawn on d5
- d) White bishop on e2 with a pawn on c3
Answer: b. Why: the chain a6-b5 plus ...c5-c4 takes away a4 and c4 and the bishop's other retreat (c2) is blocked by White's own pawn.

A6 (position, Black to move). Anti-Marshall: 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 O-O 8.d4 exd4 9.Nxd4?. Find Black's best move and the follow-up.
FEN: r1bq1rk1/2ppbppp/p1n2n2/1p6/3NP3/1B6/PPP2PPP/RNBQR1K1 b - - 0 9
Solution: 9...Nxd4! 10.Qxd4 c5 11.Qd1 c4
Explanation: after the trade, ...c5 gains a tempo on the queen and ...c4 traps the Bb3 (Noah's Ark). Unique (+2.3). White's best is 10.e5 (giving up the bishop for activity), as the engine shows; 10.Qxd4? c5 is +3.4 for Black. This is why the Ruy Lopez page warns White against 9.Nxd4.

A7 (position, White to move, positional). Karpov vs Unzicker, Nice 1974, after 13.d5 Nd8. White has closed the centre. Which plan and which first move?
FEN: r1bn1rk1/2q1bppp/p2p1n2/1ppPp3/4P3/2P2N1P/PPBN1PP1/R1BQR1K1 w - - 1 14
Solution: 14.a4
Explanation: the a4 lever attacks b5 and opens the a-file for White's rooks before Black can play ...c4 and consolidate. 14.Nf1 (the knight tour) and 14.b3 are equally good (engine +0.95, +0.90, +0.88); all three belong to the same plan. Karpov played 14.a4 Rb8 15.axb5 axb5 16.b4!, fixing the queenside.

A8 (position, White to move, plan). Karpov vs Unzicker, Nice 1974, after 29...Bg7 30.f4 f6. The queenside is locked (a-file controlled, ...c4 fixed). Where and how does White play now?
FEN: r1rnb1k1/B1n1q1bp/3p1pp1/1p1Pp3/1Pp1PP2/2P4P/R2QN1PN/RB4K1 w - - 0 31
Solution: 31.f5!
Explanation: when the centre is closed by d4-d5 and the queenside is frozen, the second front is the kingside, the direction White's e4/d5 chain points. 31.f5 gains space and makes Black's pawns go to dark squares (Unzicker answered 31...g5), so the light squares g6, h5 and f7 become entry points for White's light-squared bishop and queen (Ng4, Bh5, Bxf7+, Qh5-g6; see Practice P13). Unique: +1.4, against +0.8 for the next best (31.Kh1). Typical wrong answer: 31.fxe5?, which opens lines for Black's pieces and releases the cramp; the point of a closed centre is to keep it closed and attack on the wing.

**Checkpoint B: Open Sicilian**

B1. In the Open Sicilian after 4.Nxd4, what did Black gain from the pawn trade on d4?
- a) A lead in development
- b) Two central pawns against one and the half-open c-file
- c) The bishop pair
- d) Control of the d5-square forever
Answer: b. Why: Black traded the c-pawn (a wing pawn) for White's d-pawn (a centre pawn). That long-term structural plus is why White must use the initiative before it fades.

B2. "If Black achieves ...d5 safely, Black usually equalises." Why?
- a) Because ...d5 attacks the white king
- b) Because ...d5 removes Black's potentially backward d6-pawn, exchanges White's e4-pawn and opens lines for Black's developed pieces
- c) Because it wins a pawn
- d) Because it stops White castling
Answer: b. Why: the ...d5 break cures Black's only structural weakness and opens the centre, where Black's pieces are well placed. That is why White plays Bc4, Nd5 or simply controls d5 before castling long.

B3. When is the exchange sacrifice ...Rxc3 most effective?
- a) When White has castled queenside and bxc3 would leave the king exposed and e4 without a defender
- b) Whenever Black's rook is on c8, regardless of position
- c) Only in the endgame
- d) Only when it wins material back by force
Answer: a. Why: the Nc3 guards e4, a2, b1 and d5. Removing it against a queenside-castled king opens lines to the king and leaves White with weak pawns (Geller vs Boleslavsky). It can also be strong in endgames, but the attacking version against O-O-O is the main pattern.

B4. Opposite castling in the Yugoslav Attack. Black has a choice between 1) ...h5 to stop h4-h5 (a defensive move) and 2) ...b5-b4 to open a line against White's king. Which general principle decides?
- a) Always defend first
- b) In a race, a defensive pawn move that only slows the opponent costs a tempo; prefer moves that open lines against the enemy king, unless the defence completely kills the attack
- c) Exchange queens at once
- d) Push the pawn in front of your own king to make luft
Answer: b. Why: counting tempi is the essence of the race. Some defensive moves (like ...h5 in certain Dragon lines) are known to hold, but only because they stop the attack entirely; a half-measure just loses time.

B5. In a Najdorf ...e5 structure, White plays Bg5 and wants to play Bxf6. What is the main strategic reason?
- a) To win a pawn on f6
- b) To remove the knight that guards d5, so a white knight can settle on d5
- c) To double Black's pawns on the kingside so the king is weak
- d) To open the g-file for White's rook
Answer: b. Why: the d5-square is the key hole in ...e5 Sicilians. If a white piece occupies d5 and Black cannot trade it, White is better. Black's answers are ...Be6 and ...Bxd5.

B6 (position, Black to move). Boleslavsky vs Geller, Zurich 1953, one move before the game's ...Rxc3. Find the right order.
FEN: 2rq1rk1/p2bppbp/3p1npB/1p2n3/3NP1PP/2N2P2/PPPQ4/1K1R1B1R b - - 1 14
Solution: 14...Bxh6 15.Qxh6 Rxc3
Explanation: first trade the dark-squared bishop so White's queen is on h6 (far from the queenside), then ...Rxc3 hits a king with no queen nearby. The source notes 14...Rxc3 immediately was less good. Engine: 14...Bxh6 is best (about -0.6 from Black's point of view); 14...b4 is about 0.35 worse for Black.

B7 (position, White to move). Karpov vs Korchnoi, Moscow 1974, game 2. White's attack: which move?
FEN: 5rk1/pp1bppbp/3p1np1/q7/2r1P1P1/2N1BP2/PPPQN3/2KR3R w - - 3 17
Solution: 17.Bh6!
Explanation: swap off the Dragon bishop, the key defender of Black's king and of the long diagonal towards c3. After 17...Bxh6 18.Qxh6 White's queen is on the h-file already opened by h4-h5. The engine's best move (+0.9; 17.Kb1 is only +0.3).

B8 (position, Black to move, plan). English Attack, Najdorf: 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be3 e5 7.Nb3 Be6 8.f3 Be7 9.Qd2 O-O 10.O-O-O Nbd7 11.g4 b5 12.g5. White's g-pawn attacks the Nf6. Where does Black's counterplay come from?
FEN: r2q1rk1/3nbppp/p2pbn2/1p2p1P1/4P3/1NN1BP2/PPPQ3P/2KR1B1R b - - 0 12
Solution: 12...b4!
Explanation: ...b4 hits the Nc3 (the defender of e4 and d5) and opens the b-file towards White's king; after 13.gxf6 bxc3 Black's attack on the queenside races White's. Engine (from Black's point of view): 12...Nh5 and 12...b4 are equal (about -0.4); the bad idea is a passive retreat like 12...Ne8 (-1.2), which lets White play Nd5 for free.

**Checkpoint C: Queen's Gambit Declined**

C1. In the Carlsbad structure (White pawns a2 b2 d4 e3; Black a7 b7 c6 d5), why is b2-b4-b5 called a *minority* attack?
- a) Because White has fewer pieces
- b) Because two white queenside pawns (a and b) advance against three black pawns (a, b and c) in order to create a weakness, not to win space
- c) Because it is played by the side with the worse position
- d) Because it involves only minor pieces
Answer: b. Why: the goal is structural: after b5 and bxc6, Black has a backward c6-pawn or an isolated d5-pawn that White can attack for the rest of the game.

C2. White has played b4-b5 and Black's c6-pawn is attacked. Which reply creates an isolated d5-pawn?
- a) ...axb5
- b) ...cxb5
- c) ...c5
- d) ...Qd6
Answer: b. Why: after ...cxb5 the d5-pawn has no neighbour on the c- or e-file and sits on the half-open c-file. (...c5 also gives Black an isolated d-pawn after dxc5, but Black chooses it for activity; ...cxb5 is the reply that simply leaves d5 isolated.)

C3. In the Orthodox QGD, why does Black wait for White's Bd3 before playing ...dxc4?
- a) Because the bishop has then moved twice to reach c4, so Black gains a tempo
- b) Because Bd3 blocks the d-file
- c) Because Black wants to trade queens
- d) Because ...dxc4 is illegal before
Answer: a. Why: Capablanca's freeing manoeuvre is about time. ...dxc4 after Bd3 means Bxc4 is White's second bishop move, giving Black the tempo for ...Nd5 and ...e5.

C4. What is the common principle behind Lasker's (...h6, ...Ne4) and Capablanca's (...dxc4, ...Nd5) manoeuvres?
- a) Black opens the h-file
- b) The cramped side exchanges minor pieces to reduce the space problem and free the c8-bishop
- c) Black wins a pawn
- d) Black prepares queenside castling
Answer: b. Why: with fewer pieces on the board, the side with less space suffers less. After the trades, ...e5 or ...c5 frees the last problem piece.

C5. In the Elephant trap (4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5?), why does the "pinned" f6-knight not matter?
- a) Because the queen is defended
- b) Because Black recaptures with the f6-knight anyway and the pin is ignored: after Bxd8, ...Bb4+ forces Qd2 and Black regains the queen, winning a piece
- c) Because Black can castle
- d) Because White's knight is pinned
Answer: b. Why: a pin is not real when the "pinned" side has a stronger counter-threat (here a check that wins the queen back). This is the same "check the pin" lesson as 5.Nxe5? Qd4 in the Ruy Lopez.

C6 (position, Black to move, plan). Gligoric vs Larsen, 1966. White has played 11.Rab1, preparing b2-b4. Choose Black's plan.
FEN: r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 9 11
Solution: 11...a5!
Explanation: ...a5 means b4 is answered by ...axb4 axb4, opening the a-file for Black's rook, and Black follows with ...Ne4 and kingside play (Example E14). The engine rates 11...Ng6, 11...Ne4 and 11...a5 within 0.01 of each other; all are part of the same answer: don't wait passively for b5. Larsen won.

C7 (position, White to move, positional). Byrne vs Eliskases, Helsinki 1952. White has traded Black's knight from b6 (12.Na4 Nxa4 13.Qxa4). What now?
FEN: r1b2rk1/pp2qp1p/2p3p1/3p3n/Q2P4/3BP3/PP2NPPP/R4RK1 w - - 1 14
Solution: 14.b4
Explanation: with the Nb6 gone, nothing can occupy c4 and block the plan, so the minority attack starts: b4, a4, b5. Engine: 14.b4, 14.Qa3 and 14.Qa5 are all equal (+0.06); Byrne's choice is the plan the whole structure calls for. He reached the weak c6-pawn by move 23 (Board 3b).

C8 (position, White to move). Cambridge Springs: 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.e3 c6 6.Nf3 Qa5. Black threatens ...Ne4 and ...dxc4 tricks against the pinned Nc3 and the Bg5. Pick a safe, principled move.
FEN: r1b1kb1r/pp1n1ppp/2p1pn2/q2p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQkq - 2 7
Solution: 7.Nd2
Explanation: 7.Nd2 (the main line on Wikipedia) adds a defender to c4 and to the a5-e1 diagonal and prepares Qc2. 7.cxd5 (removing the d5-pawn so the fifth rank X-ray never opens) is the engine's top choice (+0.4) and 7.Bxf6 is also fine. The careless choice is to develop "normally" with 7.Bd3, which allows 7...dxc4 8.Bxc4 Ne4 with pressure on c3 and g5 (engine: Black at least equal).

---

**Answer key summary for the developer:** Lesson boards 11 (Part 1: 1a-1d; Part 2: 2a-2c; Part 3: 3a-3d). Examples 14 (E1-E14: Ruy Lopez 5, Sicilian 5, QGD 4). Practice 14 (P1-P14). Checkpoint 24 items: for each of the three openings 5 multiple-choice questions plus 3 position puzzles (A1-A8, B1-B8, C1-C8).


---

## Topic: Calculation Technique  (Level 2 Intermediate, site id l2m5)

Rating band: about 900-1400. Goal: turn "I looked at a move" into a repeatable method: see the board in your head, choose the right candidates, read them in the right order, stop at the right moment, judge the end position honestly, and check the opponent's best answer before you touch a piece.

The old lesson had three parts (Visualisation, Candidate moves, Tree of analysis). They are kept and deepened, and a fourth part is added for the checking step (opponent's best defence, in-between moves, blunder check, time routine), because that is where most club players actually lose games they had "calculated".

Engine note: every FEN and every Solution line below was checked with python-chess and Stockfish 16 (depth 18) using the shared checker. Where the engine found a second good move, it is said in the text.

---

### 1. Lesson

**Part 1: Visualisation: see the board that is not there**

Board: Réti vs Tartakower, Vienna 1910 (casual game). White to move.
FEN: rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9
Solution: 9.Qd8+!! Kxd8 10.Bg5+ Kc7 11.Bd8#
(Also 10...Ke8 11.Rd8#. Unique: it is mate in 3; every other move lets Black keep an extra piece.)

Moves to show: 9.Qd8+!! Kxd8 10.Bg5+ (double check) Kc7 11.Bd8#.

Text:
Calculation is not "thinking about moves". It is moving pieces in your head and then *looking at the new board* as clearly as you look at the real one. GM Andrew Soltis says it bluntly in The Inner Game of Chess: the key to good calculation is good visualisation of the position in front of you, and most practical calculation needs only about two moves of sight, done accurately. Strong players do not see further because they are geniuses; they see further because every picture along the way is sharp.

Look at what you must "see" in this miniature. White's queen is on d3, the bishop is on d2, the rook is on d1, Black's king is on e8. Nothing in the starting picture looks like mate. Now run the film: 9.Qd8+ Kxd8. The queen has vanished from the board, and the d-file is still closed by White's own bishop on d2. Now 10.Bg5+: the bishop leaves d2, which opens the d-file for the rook on d1, and at the same moment the bishop checks from g5 along g5-f6-e7-d8. That is a double check, so the king must move. On c7 it is mated by 11.Bd8 (the bishop is protected by the rook); on e8 it is mated by 11.Rd8. The whole combination is built on squares that become empty. That is the first rule of visualisation: **a piece that moves leaves a hole, and holes open lines.**

The most common visualisation error has a name. Coaches call it the "retained image" or "ghost piece": in your head you move a piece, but part of your brain still sees it on its old square, still guarding, still blocking. The opposite error is just as common: you forget that a piece you captured *is gone*, or that the capturing piece now stands somewhere new. A chess.com coaching article on "ghosts" puts it well: ghosts come from disorderly thinking, jumping between lines and mixing positions, not from lack of talent. The cure is to finish one line before starting another, and at the end of every line to "freeze" the picture and name aloud (or in your head) where every piece now stands.

How to train it (from CM Azel Chua's "7 Levels of Blindfold Exercises" and IM Kostya Kavutskiy's visualisation video):
1. Square colours: close your eyes, name a square (c5, f2, h7) and say its colour by seeing it, not by formula.
2. Piece tours: route a knight from f5 to b4 in the fewest moves, then find every route of that length. Do the same with a bishop (start and end on the same colour).
3. Count squares: kings and pawns race in endgames. Practise counting moves to a square ("my king needs 4 moves to reach d6, his pawn needs 3 to queen").
4. Replay short known games (the Opera Game, this Réti game) from the move list without a board, then set up the final position and compare.
5. Solve puzzles from the diagram only, never moving pieces, and say the final position before checking.

Remember:
- Calculation is looking at a board that exists only in your head. Train that board.
- Every move empties one square and fills another. Ask: what line just opened, what square just lost its guard?
- Ghost pieces: after each move, update the whole picture, especially captured pieces and pieces that moved away.
- Finish a line before starting another one; jumping between lines creates ghosts.
- Short and clear beats long and blurry: two accurate moves are worth more than six foggy ones.

---

**Part 2: Candidate moves: what to look at, and in what order**

Board: Levitsky vs Marshall, Breslau 1912. Black to move.
FEN: 5rk1/pp4pp/4p3/2R3Q1/3n4/2q4r/P1P2PPP/5RK1 b - - 1 23
Solution: 23...Qg3!!
(Engine: 23...Qg3 about -5.3 for White. 23...Qb4 and 23...Qa3 also win, about -5.1/-5.2, so this is a "several moves win, pick the cleanest" position. See the text.)

Moves to show: 23...Qg3!! and the three captures: 24.hxg3 Ne2#; 24.fxg3 Ne2+ 25.Kh1 Rxf1#; 24.Qxg3 Ne2+ 25.Kh1 Nxg3+ 26.Kg1 Ne2+ with an easily won ending.

Text:
Alexander Kotov's Think Like a Grandmaster (1971) gave the game its most famous word: **candidate moves**. Before you calculate anything, list the moves worth calculating. Kotov's complaint was that players fall in love with their first idea and calculate it endlessly, or jump from idea to idea and back again. GM Jacob Aagaard, the modern authority on calculation, starts his own book Calculation (Grandmaster Preparation) in the same place, with one change: he uses candidates as a tool for *creativity*, a way of finding the ideas "that have not revealed themselves at once". In his words, before you can think, you need to learn how to see. A reviewer of his Excelling at Chess Calculation sums up his view: finding good candidate moves matters more to success than the accuracy of long calculations.

Where do candidates come from? First, **forcing moves: Checks, Captures, Threats (CCT)**, because they limit the opponent's answers and are the fastest to calculate. GM Bryan Smith (chess.com, "Forcing Moves") adds the rule that separates strong players from the rest: check *every* forcing move, even the ones that look silly. IM Charles Hertan's book Forcing Chess Moves calls this developing "computer eyes": engines find brute-force tactics instantly because they do not reject moves for looking unnatural, while humans skip them because they look "counter-intuitive or unnatural" (Hertan, as quoted in John Donaldson's review). A queen put where three pawns can take it is exactly that kind of move.

Now apply it to Marshall's position. The "natural" human list is: 23...Ne2+ (a check), 23...Rxh2 (a capture), retreat the queen. Computer eyes add 23...Qg3, a queen offered to three captures. Calculate it by listing White's answers, because a sacrifice is only as good as the opponent's best reply: hxg3 allows Ne2#; fxg3 opens f-file for a back-rank mate with Ne2+ and Rxf1#; Qxg3 loses to the knight check and the recapture; and if White ignores it, ...Qxh2# follows. Every branch is short and ends in mate or a won ending. That is why the move is so strong *and* so easy to trust once seen.

The engine adds an honest footnote, which Christian Hesse also made: 23...Qb4 wins as well. This is the **comparison** step of calculation. When two moves win, choose the one whose lines you can see to the end with the least risk. The spectacular move is not automatically better; the clearer one is. Do not throw away a clear win to look for a prettier one, but do not stop at the first good move either: The old advice usually attributed to Emanuel Lasker, "when you see a good move, look for a better one", means *compare before you commit*.

Remember:
- List candidates before you calculate. Two to four good candidates are enough for a club player.
- Start with forcing moves (checks, captures, threats) for both sides, including ugly ones: "computer eyes".
- A sacrifice is judged by the opponent's best reply, so list his replies as carefully as your own moves.
- When two moves win, choose the one you can calculate cleanly; "look for a better move" means compare, not dream.
- Do the same scan for the opponent: what are his checks, captures and threats if I make this move?

---

**Part 3: The tree of analysis: how deep to go and when to stop**

Board: Anderssen vs Dufresne ("Evergreen Game"), Berlin 1852. White to move.
FEN: 1r2k1r1/pbppnp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3RR1K1 w - - 0 20
Solution: 20.Rxe7+! Nxe7 21.Qxd7+!! Kxd7 22.Bf5+ Ke8 23.Bd7+ Kf8 24.Bxe7#
(Unique first move: everything else loses, because Black threatens ...Qxg2#. Note that 20...Kd8!, not played, was Black's best defence; White still wins, see Example 8.)

Moves to show: 20.Rxe7+! and the three king/knight replies: 20...Nxe7 21.Qxd7+!! Kxd7 22.Bf5+ (double check) Ke8 (22...Kc6 23.Bd7#) 23.Bd7+ Kf8 (23...Kd8 24.Bxe7#) 24.Bxe7#; 20...Kf8 21.Re3+ (or 21.Rxd7+) winning; 20...Kd8! 21.Rxd7+ Kc8 22.Rd8+ Kxd8 23.Be2+ Nd4 24.Bxf3 Bxf3, White a clear exchange up.

Text:
Kotov pictured calculation as a **tree**: the trunk is the position, the main branches are your candidates, smaller branches are the opponent's replies, and so on. His rules were strict: calculate each branch once, do not wander back and forth, and at the end of each branch give a clear evaluation. Critics (Jonathan Tisdall in Improve Your Chess Now, John Nunn, and the chess.com review of Kotov's book) point out that real grandmasters do not think so mechanically: they test ideas, compare, and go back when a new idea appears in a side line. Both are right for different players. For a 900-1400 player, Kotov's discipline is the medicine, because the typical problem is chaos: half-finished lines, ghost pieces and the move nobody calculated. The modern compromise, which most coaches teach: build the tree in Kotov's order, but allow yourself to *return* to the trunk when a side line reveals a new idea, and never play a move you have not checked at least one move deep.

**Order of branches.** Start with the most forcing branch, because it is the shortest to calculate and the most likely to decide the game. Here 20.Rxe7+ is a check that also removes the defender of d7 and f5. Inside the tree, look at the opponent's replies in order of danger, *not* in order of what he played in the game. Anderssen's combination works brilliantly against 20...Nxe7, but the best defence was 20...Kd8!, after which White wins "only" material. A player who calculated only the beautiful branch would have been fine here, but in many positions the unplayed branch is where the refutation hides.

**How deep? Stop only when the position is quiet.** Engines call it *quiescence*: they never stop a line in the middle of captures and checks. You should not either. A line ends when (1) there is mate, or (2) no checks, captures or strong threats remain for either side, so a static evaluation is possible. Stopping one move early is the classic club-player error: "I take his queen" looks wonderful until his next move is a check that wins your queen back with interest. Count material only at the quiet end, never in the middle of an exchange.

**Evaluate the end position honestly.** At the end of each branch ask four things: material, king safety, active pieces, and what his next move is. "I win a pawn" is not an evaluation if his pieces then flood in. Then **compare** the end positions of your candidates and choose. And once you have decided, stop calculating: Kotov's famous warning (now called "Kotov syndrome") is about the player who calculates two moves for forty minutes, finds no answer, and then plays a third move he has not calculated at all.

Remember:
- Build the tree: candidates first, then the opponent's replies to each, most dangerous first.
- Calculate the most forcing branch first; it is the shortest and the most decisive.
- Stop a line only when it is quiet: no checks, captures or big threats left for either side.
- Evaluate the end position (material, king safety, activity, his next move), then compare branches.
- Decide and play. Never play an uncalculated third move because the first two were hard.

---

**Part 4: Checking the line: best defence, in-between moves, blunder check, and a time routine**

Board: The Elephant Trap, Queen's Gambit Declined (opening trap, line as documented on Wikipedia "Elephant Trap"). White has just played 6.Nxd5??. Black to move.
FEN: r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6
Solution: 6...Nxd5! 7.Bxd8 Bb4+! 8.Qd2 Kxd8
(Unique first move: about -3.5 for White; every other Black move is roughly equal. At move 8 the engine slightly prefers 8...Kxd8 first, keeping ...Bxd2+ in hand; Wikipedia gives both 8...Bxd2+ 9.Kxd2 Kxd8 and 8...Kxd8. Either way Black is a piece up.)

Moves to show: 6...Nxd5! 7.Bxd8 Bb4+! 8.Qd2 Kxd8 (or 8...Bxd2+ 9.Kxd2 Kxd8), and Black is a whole piece up.

Text:
White's thought was perfectly logical, and that is exactly why it is dangerous. "The knight on f6 is pinned to the queen. If 6...Nxd5, I play 7.Bxd8 and win the queen." White stopped the line there, in the middle of the forcing sequence. Black has an **in-between move** (zwischenzug, intermezzo): before recapturing on d8, 7...Bb4+! The check must be answered, 8.Qd2 is forced, and after 8...Kxd8 (or 8...Bxd2+ 9.Kxd2 Kxd8) Black has a knight more. The lesson: never assume the opponent will make the "natural" recapture. At every move of your line, scan *his* checks, captures and threats first, because those are the moves that break a calculation.

Coaches give this checking stage several names. IM Mark Dvoretsky's whole calculation method begins with "we are not alone on the chessboard": look for the opponent's counter-chances in every line. NM Dan Heisman calls it the difference between **"hope chess"** (making a move without analysing the opponent's forcing replies, hoping you'll have an answer) and **"real chess"** (checking, before every move, that no check, capture or threat refutes it). Heisman's most useful warning for this rating band is about "passive hope chess": players at 1200-1700 *think* they are checking safety, but they only glance for familiar patterns. A real check means asking, move by move: what are all his checks? all his captures? all his threats?

The other hidden killers are **quiet moves and backward moves**, the moves that are not on anyone's CCT list but still decide the game. At the world-champion level, Vladimir Kramnik lost to Deep Fritz in 2006 by allowing a mate in one along the h7 square, guarded by a knight on f8 that had just arrived "backwards"; he called it "some kind of blackout" (ChessBase report). Old fashioned **blunder check** (Soltis devotes whole chapters to oversights and rechecking): after you have chosen your move and before you play it, look at the board *once more as if it were your opponent's turn*. What does my move leave undefended? Which of his pieces just became more active? GM John Nunn's slogan from Secrets of Practical Chess, "LPDO: loose pieces drop off", reminds you to note every unprotected piece in the final position.

**A time-saving routine for tournament games (recommended for this level):**
1. After his move: what does it threaten? (Checks, captures, threats for him.)
2. Candidates: my forcing moves first (CCT), then the main positional ideas. Two to four candidates.
3. Calculate forcing branches first, each to a quiet position. Opponent's best reply in every branch, not his most likely one.
4. Evaluate the end positions and compare. Choose.
5. Blunder check on the board in front of you: his checks, captures, threats after my move; my loose pieces.
6. Spend time where it matters: quiet positions get a quick safety check; critical moments (sacrifices, exchanges into endgames, the move before the time control) get real time. Then play and do not recalculate the same line again.

Remember:
- At each step of your line, ask what *he* can do: checks, captures, threats, including in-between moves.
- A line is not finished until his best defence has been tried, not just his most natural reply.
- Watch for quiet and backward moves; they are the blind spots of human calculation.
- Before you touch a piece: blunder check from his side of the board, and count your loose pieces.
- Spend thinking time on critical moments; decide, play, and do not re-calculate the same line twice.

---

### 2. Examples

**A. Visualisation**

**Example 1: Morphy vs Duke of Brunswick and Count Isouard, Paris 1858 ("Opera Game")**
Source: game score from Wikipedia "Opera Game". White to move.
FEN: 3rkb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 3 13
Solution: 13.Rxd7! Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+!! Nxb8 17.Rd8#
Why it illustrates calculation: this is a visualisation exercise in pins. The knight on d7 is pinned twice (by the bishop on b5 to the king), so Morphy keeps hitting d7. The final picture is the key: after 15...Nxd7 the knight that defended has *moved* from f6, the b5-bishop has *gone*, and the rook on d1 aims at d8. Can you see, four moves earlier, that 16.Qb8+ deflects the last knight from d7 so that d8 is covered only by White? Engine note: 13.Rxd7 is the best move; the engine prefers 13...Nxd7 for Black, which also loses. The final mate only works because Bg5 covers e7 and d8: picture every guard of the king's squares in the final position.

**Example 2: Réti endgame study, 1921 (composed study, published in Kagans Neueste Schachnachrichten)**
Source: Wikipedia "Réti endgame study". White to move and draw.
FEN: 7K/8/k1P5/7p/8/8/8/8 w - - 0 1
Solution: 1.Kg7! h4 2.Kf6 Kb6 3.Ke5! Kxc6 4.Kf4
Why it illustrates calculation: this is counting squares at its purest. "Obviously" White's king is too far from the h-pawn (it is outside the pawn's square) and Black will also win the c6-pawn. But a diagonal king move counts the same as a straight one, and the king walks the diagonal toward *two* targets at once: the square of the h-pawn and the d6-square that supports c6. If 2...h3 3.Ke7 h2 4.c7 Kb7 5.Kd7, both sides queen. If 3...h3 4.Kd6 h2 5.c7, same. After 3...Kxc6 4.Kf4 the king catches the pawn. Unique: 1.Kh7 or 1.c7 lose; only 1.Kg7 (engine 0.00) draws. Coaches use it to show that "count the moves" beats "it looks too far".

**Example 3: Deep Fritz vs Kramnik, Man vs Machine, Bonn 2006 (game 2)**
Source: ChessBase report "How could Kramnik overlook the mate?" (game score). Black to move after 34.Nxf8.
FEN: 5N1k/q5p1/7p/4P3/pp2Q3/8/1P4PP/2b4K b - - 0 34
Solution: 34...Kg8
(Not unique: 34...g6 also holds, about equal. The game went 34...Qe3?? 35.Qh7#.)
Why it illustrates calculation: Kramnik had been calculating 34...Qe3 "very long in advance" as a queen-trade line and played it after re-checking. What his picture missed was a *backward* move: the knight that had just gone to f8 now guards h7, so Qh7 is mate. Organiser Alexander Roshal explained that with the knight on g5 or f6 the square h7 would have flashed like a red light; with the knight retreating to f8 the pattern was not stored. Lesson: blunder-check the final position of your line from the opponent's side, and pay special attention to the squares that just gained a guard.

**B. Candidate moves and "computer eyes"**

**Example 4: Rotlewi vs Rubinstein, Łódź 1907**
Source: Wikipedia "Rotlewi versus Rubinstein". Black to move. White has just played 22.g3, attacking the queen on h4.
FEN: 2rr2k1/1b3ppp/pb2p3/1p2P3/1P2BPnq/P1N3P1/1B2Q2P/R4R1K b - - 0 22
Solution: 22...Rxc3!! 23.gxh4 Rd2!! 24.Qxd2 Bxe4+ 25.Qg2 Rh3
Why it illustrates calculation: the natural candidate list is "move the queen". CCT says: before you retreat, look at every capture and check. 22...Rxc3 ignores the attacked queen and destroys the knight that guards e4. Now every White answer has to be calculated: 23.Bxc3 Bxe4+ 24.Qxe4 Qxh2#; 23.Bxb7 Rxg3; and the game's 23.gxh4 is met by a second quiet bomb, 23...Rd2!!, deflecting the queen from the e4-bishop's diagonal. After 25...Rh3 the mate on h2 cannot be stopped. Engine note: 22...Rxc3 is clearly best (about -6.6; 22...Qe7 about -3.6). Later in the line the engine sometimes finds even faster wins for Black; the game line is the classic and wins by force.

**Example 5: D. Byrne vs Fischer, Rosenwald Memorial, New York 1956 ("Game of the Century")**
Source: Wikipedia "The Game of the Century (chess)". Black to move. Black's queen on b6 is attacked by the bishop on c5.
FEN: r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17
Solution: 17...Be6!!
(Unique: about +2.2 for Black; 17...Nb5 is about -1.2.)
Why it illustrates calculation: the "obvious" candidate is to save the queen. Fischer said 17...Nb5 fails to 18.Bxf7+, so he looked for a forcing alternative and found a move that offers the queen. The calculation is a tree of White's replies: 18.Bxb6 Bxc4+ starts a "windmill" of discovered checks (Practice P10); 18.Bxe6 Qb5+ 19.Kg1 Ne2+ 20.Kf1 Ng3+ 21.Kg1 Qf1+ 22.Rxf1 Ne2# is a smothered mate; 18.Qxc3 Qxc5! 19.dxc5 Bxc3 20.Bxe6 Rxe6 leaves Black a pawn up in an ending that Wikipedia's notes judge as winning for Black. A candidate move is only accepted after its strongest replies are refuted.

**C. The tree: depth, quiet positions, evaluation**

**Example 6: Botvinnik vs Capablanca, AVRO 1938 (round 11)**
Source: Wikipedia "Botvinnik versus Capablanca, AVRO 1938". White to move.
FEN: 8/p3q1kp/1p2Pnp1/3pQ3/2pP4/1nP3N1/1B4PP/6K1 w - - 5 30
Solution: 30.Ba3!! Qxa3 31.Nh5+! gxh5 32.Qg5+ Kf8 33.Qxf6+ Kg8
Why it illustrates calculation: Black's queen on e7 blockades the passed e-pawn. 30.Ba3 deflects it (30...Qxa3), then 31.Nh5+ removes the g-pawn so the queen can reach f6 and the pawn can run: 34.e7 in the game. Botvinnik's real work was the *end* of the tree: after 34.e7 Black has nothing but queen checks, and White had to see that the checks run out (the game went 34...Qc1+ 35.Kf2 Qc2+ 36.Kg3 Qd3+ 37.Kh4 Qe4+ 38.Kxh5 Qe2+ 39.Kh4 Qe4+ 40.g4 Qe1+ 41.Kh5, and Black resigned). That is quiescence: the line is not "won" when the pawn reaches e7, it is won when the checks are exhausted. Engine note: 30.Ba3 is clearly best (+4.7 vs +2.6); Black's best defence was 30...Qe8 (still lost), not the game's 30...Qxa3. At move 34 the engine slightly prefers 34.Qf7+ first; the game's 34.e7 also wins.

**Example 7: Spassky vs Fischer, World Championship, Reykjavík 1972 (game 1): the bishop that Fischer could not rescue**
Source: Wikipedia "World Chess Championship 1972" (game score and notes citing Gligorić, Kasparov, Speelman). Fischer played 29...Bxh2 30.g3, trapping his own bishop. Commentators believe he counted on 30...h5 31.Ke2 h4 32.Kf3 h3 33.Kg4 Bg1, and below is the position at the end of that intended line. White to move.
FEN: 5k2/pp4p1/4pp2/1P6/6K1/P3P1Pp/5P2/2B3b1 w - - 2 34
Solution: 34.Kxh3! Bxf2 35.Bd2!
(Unique: 34.Kxh3 is about +0.4 by engine, but the human point is that Black's bishop stays trapped; any other move lets Black free it and Black is better.)
Why it illustrates calculation: this is "evaluating the final position" and "stopping too early" in one. Fischer's line ended with the bishop escaping to g1 and f2, and he stopped there, as if escape were guaranteed. One more move shows 35.Bd2, which keeps the bishop boxed in on f2/g1 (it covers e1 and e3 while the king guards g2 and g3). In the game Fischer still had drawing chances, but he never got the bishop out. Lesson: at the end of a line, ask "is it really over?" and look one move further for the opponent's quiet move.

**D. Checking: opponent's best defence and in-between moves**

**Example 8: Anderssen vs Dufresne, Berlin 1852: the defence Dufresne did not play**
Source: Wikipedia "Evergreen Game" (game score); branch checked with Stockfish. Position after 20.Rxe7+ Kd8!, White to move.
FEN: 1r1k2r1/pbppRp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3R2K1 w - - 1 21
Solution: 21.Rxd7+! Kc8 22.Rd8+! Kxd8
(Unique first move: about +3.9 for White; any slower move lets Black play ...Qxf2+ or ...Rxg2+ and Black wins. After 22...Kxd8 White continues 23.Be2+ Nd4 24.Bxf3 Bxf3; the engine rates the other discovered checks 23.Be4+ and 23.Bf5+ about the same, so the solution line stops at 22...Kxd8.)
Why it illustrates calculation: in Part 3 you saw the famous mate after 20...Nxe7. A good calculator also checks the reply that is *not* natural: the king running to d8. Here White must keep checking and even give back a rook with 22.Rd8+, because after 22...Kxd8 the move 23.Be2+ is a discovered check from the rook on d1 along the opened d-file, and at the same time the bishop attacks the queen on f3 (23...Nd4 24.Bxf3 Bxf3). White ends a clean exchange and pawn ahead. The game was won by the flashy line, but the combination was correct only because this quieter branch also works.

**Example 9: Steinitz vs von Bardeleben, Hastings 1895**
Source: Edward Winter, "Steinitz v von Bardeleben" (chesshistory.com), game score; lines checked with Stockfish. White to move.
FEN: r1r1k3/pp1qn2p/5pp1/3p2N1/6Q1/8/PP3PPP/2R1R1K1 w - - 2 22
Solution: 22.Rxe7+! Kf8 23.Rf7+ Kg8 24.Rg7+ Kh8 25.Rxh7+
(Unique first move: about +5 for White; 22.Nxh7 is about +2.)
Why it illustrates calculation: Black's d7-queen guards both the e7-knight's square and the g4-queen's diagonal, and White exploits that overload. List every reply: 22...Kd8?? 23.Qxd7#; 22...Kxe7 23.Qb4+ (or 23.Re1+) and the king is hunted down to lose the queen (engine line 23...Ke8 24.Re1+ Kd8 25.Ne6+); 22...Qxe7 23.Rxc8+ Rxc8 24.Qxc8+ wins a rook. The engine rates 22...Qxe7, 22...Kxe7 and the game's 22...Kf8 almost equally (about five pawns for White), so there was no saving move. After 22...Kf8 the rook keeps checking from f7, g7 and h7 because it is "untouchable": if the king takes it, 24.Qxd7 comes with check; if the queen takes it (24.Rg7+ Qxg7), 25.Rxc8+ wins the back-rank rook. Von Bardeleben left the hall without resigning. A commonly published mating line (whose historical demonstration Winter says is not documented) is 25...Kg8 26.Rg7+ Kh8 27.Qh4+ Kxg7 28.Qh7+ Kf8 29.Qh8+ Ke7 30.Qg7+ Ke8 31.Qg8+ Ke7 32.Qf7+ Kd8 33.Qf8+ Qe8 34.Nf7+ Kd7 35.Qd6# (verified legal and mate with python-chess). Lesson: list every capture of your sacrificed piece and see what each one allows.

(The Elephant Trap in Lesson Part 4 is the model example of the in-between check; Practice P10, Byrne vs Fischer, is the model example of a whole chain of in-between checks.)

---

### 3. Notes

**3.1 What calculation is (and is not)**
- Calculation = moving pieces in your head, accurately, to a position you can judge. It has four skills: seeing (visualisation), choosing (candidates), ordering and stopping (the tree, quiescence), and checking (opponent's best defence, blunder check).
- Soltis: "Chess is really 99 percent calculation"; the key is clear visualisation; most practical calculation is not deep but must be exact, often "not more than two moves into the future" (Soltis, The Inner Game of Chess, as summarised in the ChessCafe review: https://chesscafe.com/book-reviews/the-inner-game-of-chess/).
- Watson (reviewing Aagaard): concrete calculation "doesn't mean just lining up moves in your head"; it can also mean seeing that the opponent cannot stop a plan, such as a passed pawn (https://theweekinchess.com/john-watson-reviews/excelling-at-chess).

**3.2 Visualisation: recognition signs and training**
- Signs your visualisation is the problem: you "see" a defender that has already moved (ghost piece, retained image); you forget that a captured piece is gone; you lose track of which side is to move after 3-4 plies; your final position differs from the real one when you set it up.
- Training ladder (CM Azel Chua, "7 Levels of Blindfold Chess Exercises", https://www.chess.com/blog/AdviceCabinet/7-levels-of-blindfold-chess-exercises-for-everyone): square colours; piece tours (e.g. bishop g1 to f8 via c5); replay your opening lines blind and punish deviations (he suggests this at about 1000-1400); play known endgames blind (Q vs R, B+N mate); knight tours avoiding a queen's squares; solve studies blind; analyse your games blind.
- IM Kostya Kavutskiy's three methods (https://lichess.org/video/6w-f16kVz6k): square colours with eyes closed; route a knight between two squares and find all shortest routes; play blindfold chess.
- Tisdall (Improve Your Chess Now) uses blindfold play and "resetting the mind's eye" on intermediate positions: pause in the middle of a long line, rebuild the whole board in your head, then continue (Watson's review: https://theweekinchess.com/john-watson-reviews/three-improvement-books). The Aagaard review on chess.com mentions the same "stepping stones" idea (https://www.chess.com/blog/sputnick/calculation-in-the-engine-age-a-review-of-jacob-aagaards-excelling-at-chess-calculation).
- Anti-ghost habits (chess.com "Why Grandmasters Almost Never See Ghosts", https://www.chess.com/blog/Chessertalks/why-grandmasters-almost-never-see-ghosts): pick candidates first; analyse one candidate to the end; do not jump branches; compare only after finishing. Its claim that this "eliminates 90%" of ghosts is the author's opinion, not a measured figure.
- Counting squares: king races and the "square of the pawn". The Réti study (Wikipedia: https://en.wikipedia.org/wiki/R%C3%A9ti_endgame_study) shows that a king can chase two goals at once on a diagonal.

**3.3 Candidate moves**
- Origin: Kotov, Think Like a Grandmaster (1971). Kotov advised finding several feasible moves and analysing them one by one; typical lists are about four to six moves (Wikipedia "Candidate move", https://en.wikipedia.org/wiki/Candidate_move). For a 900-1400 player, two to four is realistic.
- Aagaard (Calculation, Grandmaster Preparation, sample chapter https://www.newinchess.com/media/wysiwyg/product_pdf/7114.pdf): candidates are a tool for creativity, for ideas that "have not revealed themselves at once"; "Before you can think, you need to learn how to see"; and "all calculation techniques are based on looking for moves we have not seen immediately". He rejects Kotov's later "land of trees and mechanical thinking".
- Forcing moves first (GM Bryan Smith, "Forcing Moves, Part 1", https://www.chess.com/article/view/forcing-moves-part-1): forcing moves limit replies, so they are faster to calculate and more likely to decide; check every forcing move "even ones that look silly"; "Assumptions are your enemy when calculating"; scan the opponent's forcing moves too.
- Computer eyes (Hertan, Forcing Chess Moves; Donaldson review at https://www.jeremysilman.com/book-review/forcing-chess-moves/): humans skip tactics that look "counter-intuitive or unnatural". Make a habit of naming *every* check and capture, then discarding, rather than never seeing them.
- Where candidates also come from: the opponent's last move (what changed?), loose pieces (LPDO), the enemy king's weak squares, and the position's plan. Calculation and strategy are not opposites; the positional candidate is often the right one in quiet positions.
- Common mistakes: one-candidate thinking (falling in love with the first idea); "it's a queen sacrifice so it can't work"; listing only your own moves and none of his; not comparing when two moves win (Levitsky vs Marshall: 23...Qg3 and 23...Qb4 both win; Hesse's comment that 23...Qg3 is overrated is in Wikipedia's article, https://en.wikipedia.org/wiki/Levitsky_versus_Marshall).

**3.4 The tree of analysis, quiescence and evaluation**
- Kotov's tree: candidates are branches; calculate each branch once; evaluate at the end; do not wander. The chess.com article on Kotov's book (https://www.chess.com/article/view/quotthink-like-a-grandmasterquot-by-alexander-kotov) quotes his example of a master circling back to the same move and then, in time trouble, playing "a safe move" that "didn't demand any real analysis".
- Critics: Tisdall and Nunn find "a number of serious flaws in the extreme version of Kotov's technique" (Watson, https://theweekinchess.com/john-watson-reviews/three-improvement-books). The chess.com article argues that real thinking includes "testing hypotheses, comparing variations, and backtracking once a new idea is found", and that strength comes from analysing the *right* candidates, not from tidiness. Coaches agree on the goal (no chaos) and differ on the rigidity. Our recommendation for this level: Kotov's order, with permission to return to the trunk when a new idea appears.
- Kotov syndrome (https://chess.com/terms/kotov-syndrome-chess): long indecision between two moves, then a hasty third move with no calculation. Cure: set a time limit for the decision, pick the better-calculated of the two.
- Order: most forcing branch first. Inside the branch, opponent's replies in order of danger (checks, captures, threats), not in order of likelihood.
- Quiescence (the engine idea): stop only when no forcing moves remain for either side, or there is mate. Signs you stopped too early: you "won" material in the middle of an exchange; the opponent has a check at the end of your line; your last move left a piece hanging.
- Evaluation at the end: material, king safety, piece activity and the opponent's next move. Examples: Botvinnik vs Capablanca (the queen checks must run out), Spassky vs Fischer 1972 game 1 (the trapped bishop: Wikipedia notes Gligorić, Kasparov and others think Fischer overlooked 34.Kxh3 Bxf2 35.Bd2, https://en.wikipedia.org/wiki/World_Chess_Championship_1972).

**3.5 Checking: best defence, in-between moves, quiet and backward moves**
- Dvoretsky's starting point (Chess.com video series "Calculation With Dvoretsky", https://www.chess.com/video/player/counter-chances-part-1-calculation-with-dvoretsky): "we are not alone on the chessboard"; look for the opponent's counter-chances in every line.
- Heisman's hope chess vs real chess (https://www.chess.com/article/view/passive-vs-basic-hope-chess): hope chess is "consistently making moves without analyzing the opponent's possible forcing replies"; passive hope chess (typical at 1200-1700) is a quick pattern glance instead of a real check; "tactical vision is necessary but simply not sufficient".
- In-between moves (zwischenzug): the opponent does not have to recapture at once. In every exchange in your line, ask "does he have a check or a bigger threat first?" Elephant Trap (Wikipedia, https://www.wikiwand.com/en/articles/Elephant_Trap): 6.Nxd5?? Nxd5 7.Bxd8 Bb4+. Lasker Trap (Wikipedia "Albin Countergambit", https://en.wikipedia.org/wiki/Albin_Countergambit): the underpromotion 7...fxg1=N+ is a promotion *with check*, keeping the initiative. Byrne vs Fischer 1956 (https://en.wikipedia.org/wiki/Game_of_the_Century_(chess)): instead of recapturing the queen at once, Black collects material with a chain of discovered checks.
- Quiet and backward moves: the human blind spot. Kramnik's mate in one (ChessBase, https://en.chessbase.com/post/how-could-kramnik-overlook-the-mate-): the knight retreated to f8 and guarded h7. Siberian Trap (Wikipedia, https://en.wikipedia.org/wiki/Siberian_Trap): 9...Nd4! is quiet but threatens queen and mate.
- Loose pieces: "LPDO" (loose pieces drop off), popularised by GM John Nunn in Secrets of Practical Chess; ChessBase credits the phrase to Mike Cook (https://en.chessbase.com/post/loose-pieces-drop-off-lpdo).
- Blunder check: after choosing, look once more from the opponent's side. Soltis has chapters on "Oversights" and "Rechecking" (ChessCafe review above).

**3.6 Links to other motifs**
- Double check (Réti vs Tartakower, Lasker vs Thomas): the king must move, so the tree has very few branches: calculate them all.
- Deflection and decoy (Opera Game 16.Qb8+, Botvinnik 30.Ba3): sacrifices that force a piece to a square; the tree is short because the reply is forced.
- Discovered check / windmill (Byrne vs Fischer, Steinitz vs von Bardeleben): the checking piece can take things "for free" each move.
- Underpromotion and stalemate defences (Saavedra, Lasker Trap): the "natural" promotion to a queen can be the mistake; check stalemate tricks and in-between checks before promoting.

**3.7 Coach tips**
- Say the line in words: "I play Rxe7 check, he takes with the knight, I play queen takes d7 check..." Saying it slows you down enough to see each new board.
- At the end of every line write (or say) the material count and whose move it is.
- When you find a winning line, spend one more minute on his best defence, not on a prettier win.
- In time trouble, use the routine in shortened form: his threats, my forcing moves, blunder check.
- Training: 10-15 minutes a day of puzzles solved without moving pieces; once a week, a harder position solved blind with the full tree written down, then compared with an engine.

**3.8 Sources opened for this topic (game scores and coach material)**
- Réti vs Tartakower: Edward Winter, https://www.chesshistory.com/winter/extra/retitartakower.html (Winter notes doubts about the finish and the circumstances; the moves above are the standard score).
- Lasker vs Thomas, London 1912: Winter, https://www.chesshistory.com/winter/extra/laskerthomas.html (final move 18.Kd2#, not 18.O-O-O).
- Steinitz vs von Bardeleben: Winter, https://chesshistory.com/winter/extra/steinitzvonbardeleben.html
- Opera Game, Evergreen Game, Immortal Game, Levitsky vs Marshall, Rotlewi vs Rubinstein, Game of the Century, Botvinnik vs Capablanca AVRO 1938, World Chess Championship 1972, Saavedra position, Réti study, Légal Trap, Elephant Trap, Albin Countergambit (Lasker Trap), Siberian Trap, Englund Gambit, Blackburne Shilling Gambit, Tarrasch Trap, Fishing Pole Trap, Rubinstein Trap: the corresponding Wikipedia/Wikiwand articles (e.g. https://en.wikipedia.org/wiki/Opera_Game, https://en.wikipedia.org/wiki/Evergreen_Game, https://en.wikipedia.org/wiki/Immortal_Game, https://en.wikipedia.org/wiki/Rotlewi_versus_Rubinstein, https://en.wikipedia.org/wiki/Botvinnik_versus_Capablanca,_AVRO_1938, https://en.wikipedia.org/wiki/Saavedra_position, https://en.wikipedia.org/wiki/L%C3%A9gal_Trap, https://en.wikipedia.org/wiki/Englund_Gambit, https://en.wikipedia.org/wiki/Blackburne_Shilling_Gambit, https://en.wikipedia.org/wiki/Tarrasch_Trap, https://en.wikipedia.org/wiki/Fishing_Pole_Trap, https://en.wikipedia.org/wiki/Rubinstein_Trap).
- Deep Fritz vs Kramnik 2006: ChessBase, https://en.chessbase.com/post/how-could-kramnik-overlook-the-mate-

---

### 4. Practice

Solve each from the diagram without moving pieces. Write the whole line and the final position before checking. Graded easy to hard.

**P1 (easy): Légal Trap, from the game Légal vs Saint Brie, Paris (traditionally dated 1750, probably 1787)**
Source: Wikipedia "Légal Trap". Black has just taken the queen with 5...Bxd1. White to move.
FEN: rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6
Solution: 6.Bxf7+ Ke7 7.Nd5#
Explanation: after the bishop check the king has only e7. Then picture every flight square: the f7-bishop covers e6 and e8, the e5-knight covers d7, the new d5-knight gives check and covers f6, and d6 and f8 are blocked by Black's own pieces. Unique (mate in 2).

**P2 (easy): Anderssen vs Kieseritzky, London 1851 ("Immortal Game")**
Source: Wikipedia "Immortal Game". White to move (White is down two rooks and a bishop).
FEN: r1b1k1nr/p2p1ppp/n2B4/1p1NPN1P/6P1/3P1Q2/P1P1K3/q5b1 w kq - 2 21
Solution: 21.Nxg7+ Kd8 22.Qf6+! Nxf6 23.Be7#
Explanation: material does not matter when every move is check. Visualise the final picture: the d6-bishop checks from e7 and is protected by the d5-knight, which also covers c7; the g7-knight covers e8; c8 and d7 are blocked by Black's own bishop and pawn. Unique (mate in 3).

**P3 (easy): Blackburne Shilling Gambit trap**
Source: Wikipedia "Blackburne Shilling Gambit" (opening trap). White has just played the greedy 5.Nxf7, forking queen and rook. Black to move.
FEN: r1b1kbnr/pppp1Npp/8/6q1/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 5
Solution: 5...Qxg2! 6.Rf1 Qxe4+ 7.Be2 Nf3#
Explanation: White's calculation stopped at "I fork queen and rook". Black's forcing moves come first: capture with threat on h1, then check, then a smothered-style mate on f3 because e2 is blocked by White's own bishop. Unique first move (about -6 for White).

**P4 (medium): Fishing Pole Trap (Ruy Lopez, Exchange Variation version)**
Source: Wikipedia "Fishing Pole Trap". White has just taken on e5 after opening the h-file. Black to move.
FEN: r2qkbnr/1pp2pp1/p1p5/4N3/4P1p1/8/PPPP1PP1/RNBQ1RK1 b kq - 0 8
Solution: 8...Qh4! 9.f4 g3 10.Qh5 Rxh5 11.Rf3 Qh1#
Explanation: a quiet queen move that threatens ...Qh2#. After 9.f4 (making f2 for the king), 9...g3 shuts the door again. The engine also mates with 10...Qxh5 11.d4 Qh1#; both win. Unique first move (forced mate).

**P5 (medium): Englund Gambit trap**
Source: Wikipedia "Englund Gambit" (opening trap). White has just played 6.Bc3?, attacking the queen. Black to move.
FEN: r1b1kbnr/pppp1ppp/2n5/4P3/8/2B2N2/PqP1PPPP/RN1QKB1R b KQkq - 1 6
Solution: 6...Bb4! 7.Qd2 Bxc3 8.Qxc3 Qc1#
Explanation: the natural move is to move the attacked queen. The quiet pin 6...Bb4 is stronger: the c3-bishop is pinned and cannot take the queen, and after the exchange the c1-square is free for mate. If 7.Bxb4 Nxb4 Black threatens ...Qc1# and ...Nxc2#. Unique (about -4 for White).

**P6 (medium): Siberian Trap (Smith-Morra Gambit)**
Source: Wikipedia "Siberian Trap". White has just played 9.h3??, attacking the g4-knight. Black to move.
FEN: r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N1P/PP2QPP1/R1B2RK1 b kq - 0 9
Solution: 9...Nd4! 10.Nxd4 Qh2#
Explanation: computer eyes: a knight move that is not a check or capture but attacks the queen and removes the f3-knight's defence of h2. If 10.hxg4 Nxe2+ 11.Bxe2 Black has won the queen for a knight. Unique (about -3.5 for White).

**P7 (medium): Tarrasch Trap (Ruy Lopez, Open Variation)**
Source: Wikipedia "Tarrasch Trap" (Zukertort fell for it at Frankfurt 1887, Gunsberg at Manchester 1890). Black has just played 11...Qd7?. White to move.
FEN: r4rk1/2pqbppp/p1n1b3/1p1pP3/3Nn3/1BP5/PP3PPP/RNBQR1K1 w - - 5 12
Solution: 12.Nxe6! fxe6 13.Rxe4! dxe4 14.Qxd7
Explanation: after 12...fxe6 the d5-pawn is the only thing that blocks the d-file between White's queen and Black's queen. 13.Rxe4 wins a whole knight: if 13...dxe4 the file opens and 14.Qxd7 wins the queen. Engine: Black's best after 13.Rxe4 is to leave it and stay a piece down. Unique first move (about +3.8).

**P8 (medium-hard): Lasker Trap (Albin Countergambit)**
Source: Wikipedia "Albin Countergambit". White has just played 6.Bxb4?, taking a bishop. Black to move.
FEN: rnbqk1nr/ppp2ppp/8/4P3/1BP5/4p3/PP3PPP/RN1QKBNR b KQkq - 0 6
Solution: 6...exf2+! 7.Ke2 fxg1=N+! 8.Rxg1 Bg4+
Explanation: 7...fxg1=Q? looks natural but lets White trade queens on d8 with check and keep the extra piece. The knight promotes *with check*, so White has no time for 8.Qxd8+. If 8.Ke1 Qh4+ wins (the engine line); if 8.Rxg1 Bg4+ skewers king and queen. A promotion is a candidate like any other: check all four pieces. Unique at both moves (6...exf2+ about -6; 7...fxg1=N+ about -5.9 vs 7...Qh4 about -1.2).

**P9 (medium-hard): Alekhine vs Rubinstein, San Remo 1930 (the Rubinstein Trap)**
Source: Wikipedia "Rubinstein Trap" (also Euwe vs Rubinstein 1928; first recorded Burn vs Wolf, Ostend 1905). Black has just played 12...f5. White to move.
FEN: r1bqr1k1/1p1nb1pp/p1p5/3p1p2/3PnB2/2NBPN2/PPQ2PPP/2R2RK1 w - - 0 13
Solution: 13.Nxd5! cxd5 14.Bc7
Explanation: the d5-pawn looks protected by the c6-pawn. Visualise the board after 13...cxd5: the c-file opens and 14.Bc7 attacks the queen on d8, which has no square (e7 bishop, d7 knight, e8 rook, c8 bishop) and can only take on c7, losing queen for bishop. Black's best is to decline with 13...Bd6, and White is still a pawn up with the better game. Unique first move (about +3.2).

**P10 (hard): D. Byrne vs Fischer, New York 1956 (the windmill)**
Source: Wikipedia "The Game of the Century (chess)". White has just taken the queen: 18.Bxb6. Black to move.
FEN: r3r1k1/pp3pbp/1Bp1b1p1/8/2BP4/Q1n2N2/P4PPP/3R1K1R b - - 0 18
Solution: 18...Bxc4+! 19.Kg1 Ne2+ 20.Kf1 Nxd4+ 21.Kg1 Ne2+ 22.Kf1 Nc3+ 23.Kg1 axb6
Explanation: the natural move 18...axb6 is a mistake: in-between checks first. Each discovered check lets the knight grab something (the d4-pawn, then a return to c3 attacking the d1-rook) before Black finally takes the bishop. Count material at the quiet end: Black has rook, two bishops and a knight for the queen, and White's rook is still attacked. Unique first move (about +5.5 vs about -4.7 for 18...Nxd1). During the windmill the engine finds equally good knight checks (20...Nf4+, 22...Ng3+); Fischer's route is just as winning.

**P11 (hard): Saavedra position (1895, study; final form by Lasker 1902)**
Source: Wikipedia "Saavedra position". The study starts with White Kb6, pawn c6; Black Ka1, rook d5, White to move and win. The main line runs 1.c7 Rd6+ 2.Kb5 Rd5+ 3.Kb4 Rd4+ 4.Kb3 Rd3+ 5.Kc2 Rd4! (the king walks toward the rook to end the checks; at several points other king moves also win). The puzzle is the position after 5...Rd4!. White to move and win.
FEN: 8/2P5/8/8/3r4/8/2K5/k7 w - - 9 6
Solution: 6.c8=R!! Ra4 7.Kb3
Explanation: Black's trap is 6.c8=Q? Rc4+! 7.Qxc4, stalemate (verified: the a1-king has no move). 6.c8=R threatens 7.Ra8+ and mate; after 6...Ra4 7.Kb3! attacks the rook and threatens 8.Rc1#, and Black loses the rook or is mated. This is "check the opponent's best defence before you promote": the natural queen promotion only draws. Unique key move (6.c8=Q draws).

**P12 (hard): Edward Lasker vs G. A. Thomas, London 1912**
Source: Edward Winter, "Edward Lasker v G.A. Thomas" (chesshistory.com). White to move.
FEN: rn3rk1/pbppq1pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R w KQ - 6 11
Solution: 11.Qxh7+!! Kxh7 12.Nxf6+ Kh6 13.Neg4+ Kg5 14.h4+ Kf4 15.g3+ Kf3 16.Be2+ Kg2 17.Rh2+ Kg1 18.Kd2#
Explanation: after 12.Nxf6+ (double check) the king cannot go back: 12...Kh8 13.Ng6#. Then every move is check, so the tree is a single line with one branch per move. The engine mates faster with 14.f4+, and later even with 16.O-O; the game's 14.h4+ and 16.Be2+ also force mate. The final move is a king move: a quiet-looking move that is mate because it uncovers the a1-rook along the first rank. Unique first move.

---

### 5. Checkpoint (test)

**Sub-topic A: Visualisation**

A1. You calculate 1.Bxf7+ Kxf7 2.Ng5+ and "see" your bishop still covering e6. What is this error called and what is the cure?
- a) Horizon effect; calculate deeper
- b) Retained image (ghost piece); update the whole board after every move and freeze the final picture
- c) Kotov syndrome; decide faster
- d) Quiescence; stop only when quiet
Answer: b. Why: the bishop was captured on f7; your mind kept its old image. The cure is to rebuild the full picture after each move, especially after captures.

A2. In Réti vs Tartakower (9.Qd8+ Kxd8 10.Bg5+), why is 10.Bg5 check so powerful?
- a) It attacks the knight on e4
- b) It is a double check: the bishop checks and, by leaving d2, opens the d-file for the rook
- c) It pins the queen
- d) It prevents castling
Answer: b. Why: a moving piece leaves a hole; here the hole is the whole d-file. In double check the king must move, which makes the tree tiny.

A3. Which drill best trains the skill used in the Réti study (Kg7! toward two goals)?
- a) Playing blitz
- b) Memorising openings
- c) Counting king and pawn moves to target squares (the square of the pawn) without moving pieces
- d) Solving mate-in-one puzzles
Answer: c. Why: the study is solved by counting moves, and realising that diagonal king moves count the same as straight ones.

A4. You calculated a 5-move line and feel unsure where the pieces are at the end. Best practical step?
- a) Play it anyway
- b) Stop at move 2-3, rebuild the whole board in your head ("reset the mind's eye", Tisdall), then continue
- c) Calculate a different line
- d) Make a waiting move
Answer: b. Why: an accurate intermediate picture is the foundation for the rest; a blurry long line is worth little.

A5 (position). Réti vs Tartakower after 9.Qd8+ Kxd8. White to move: find the finish and name every square the king can go to.
FEN: rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10
Solution: 10.Bg5+ Kc7 11.Bd8#
Answer: double check; the king has only c7 (11.Bd8#) and e8 (11.Rd8#). Unique (mate in 2).

A6 (position). Opera Game, White to move. Before playing, say how many black pieces guard d8 after 16.Qb8+ Nxb8, and which white piece guards e7.
FEN: 4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16
Solution: 16.Qb8+! Nxb8 17.Rd8#
Answer: after the knight is deflected to b8 nothing black guards d8 (the queen on e6 does not), and the g5-bishop guards both d8 and e7. Unique (mate in 2).

**Sub-topic B: Candidate moves**

B1. Your queen is attacked. Which order of thinking is correct?
- a) Move the queen to the safest square at once
- b) First list all checks, captures and threats (yours and his), then decide whether to move the queen
- c) Trade queens
- d) Count material, then move the queen
Answer: b. Why: Rotlewi vs Rubinstein (22...Rxc3!!) and Byrne vs Fischer (17...Be6!!) both won by ignoring an attacked queen. The queen move is a candidate, not an automatic reply.

B2. What does Hertan mean by "computer eyes"?
- a) Using an engine during preparation
- b) Considering every forcing move, including ones that look unnatural or counter-intuitive, before discarding any
- c) Calculating very deep lines
- d) Memorising engine evaluations
Answer: b. Why: humans skip moves like 23...Qg3 because they look absurd; engines do not reject a move before checking it.

B3. In Levitsky vs Marshall both 23...Qg3 and 23...Qb4 win. A coach would say:
- a) Always play the most beautiful move
- b) Always play the first winning move you find
- c) Compare: choose the move whose lines you can see to the end most clearly and safely
- d) Pick the one that keeps more material
Answer: c. Why: "when you see a good move, look for a better one" means comparing, and "better" includes "clearer to calculate".

B4. How many candidate moves should a 1200 player typically list in a tactical position?
- a) One, the best one
- b) Two to four, starting with forcing moves
- c) Every legal move
- d) Ten or more
Answer: b. Why: one candidate is one-track thinking; too many and nothing is calculated properly. Kotov's typical lists are four to six for masters.

B5 (position). Légal Trap: White has just played 5.Nxe5, offering the queen. Black to move. Which candidate is best?
FEN: rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5
Solution: 5...dxe5
Answer: 5...dxe5 6.Qxg4 and Black is only a pawn down (about -1.9). 5...Bxd1?? 6.Bxf7+ Ke7 7.Nd5# is the trap; 5...Be6 is similar to dxe5 (about -2.1). A disciplined candidate list includes the queen capture *and* the quieter recapture, and checks White's forcing reply (6.Bxf7+) to the greedy one.

B6 (position). Blackburne Shilling Gambit after 4.Nxe5 Qg5. White to move. Which candidate must you reject, and what is safe?
FEN: r1b1kbnr/pppp1ppp/8/4N1q1/2BnP3/8/PPPP1PPP/RNBQK2R w KQkq - 1 5
Solution: 5.Bxf7+
Answer: reject 5.Nxf7?? (5...Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3#). 5.Bxf7+ and 5.O-O are about equal (engine about -0.5 for both); not unique. The test is the method: the fork looks great until you look at Black's captures first (...Qxg2).

**Sub-topic C: The tree, depth and stopping**

C1. Where should a calculated line normally stop?
- a) After exactly three moves
- b) As soon as you win material
- c) When no checks, captures or strong threats remain for either side (a quiet position), or there is mate
- d) When you get tired
Answer: c. Why: this is quiescence. Stopping in the middle of an exchange or before his checks is the most common calculation error.

C2. Which branch should you calculate first?
- a) The quietest one
- b) The one your opponent is most likely to play
- c) The most forcing one (checks, then captures, then threats)
- d) The one with the fewest pieces left
Answer: c. Why: forcing branches are shortest and most likely to decide the game; if one wins, you have saved time.

C3. What is "Kotov syndrome"?
- a) Calculating too fast
- b) Spending long on two candidates, finding no answer, then playing an uncalculated third move
- c) Refusing to sacrifice
- d) Analysing only the opponent's moves
Answer: b. Why: Kotov's example shows a master who circled the same move and then played "a safe move" without analysis, which lost. Decide between the calculated moves instead.

C4. In Botvinnik vs Capablanca, after 34.e7 Black starts giving queen checks. What exactly did Botvinnik need to see to evaluate the line as winning?
- a) That he would queen the pawn on the next move
- b) That the checks eventually run out and his king finds shelter, after which e8=Q cannot be stopped
- c) That Black's knight was trapped
- d) That he was a piece up
Answer: b. Why: the line is not over while the opponent has checks. The evaluation must be made at the quiet end.

C5 (position). Botvinnik vs Capablanca after 30.Ba3 Qxa3. White to move. Find the forcing line and say where the forcing part ends.
FEN: 8/p5kp/1p2Pnp1/3pQ3/2pP4/qnP3N1/6PP/6K1 w - - 0 31
Solution: 31.Nh5+! gxh5 32.Qg5+ Kf8 33.Qxf6+ Kg8
Answer: 31.Nh5+ removes the g-pawn, 32.Qg5+ and 33.Qxf6+ win back the piece with check. After 33...Kg8 White plays 34.e7 (or 34.Qf7+ first, the engine's preference) and the remaining question is only whether Black's checks run out. Unique (31.Nh5+ about +5.6; 31.Qc7+ is only a perpetual).

C6 (position). D. Byrne vs Fischer, New York 1956, after 17...Be6!!. You are White: the queen on b6 is offered and Black threatens discovered checks. Build the tree of your captures and evaluate each end position. Which reply is least bad?
FEN: r3r1k1/pp3pbp/1qp1b1p1/2B5/2BP4/Q1n2N2/P4PPP/3R1K1R w - - 4 18
Solution: 18.Qxc3
Answer: 18.Qxc3 Qxc5! 19.dxc5 Bxc3 20.Bxe6 Rxe6 leaves Black a clean pawn up in an ending with far better pieces (White's h1-rook is still shut in; engine about -2.3), which Wikipedia's notes also judge as winning for Black. 18.Bxb6 Bxc4+ is the game's windmill (Practice P10, about -5.5); 18.Bxe6 Qb5+ 19.Kg1 Ne2+ 20.Kf1 Ng3+ 21.Kg1 Qf1+ 22.Rxf1 Ne2# is mate; 18.Bd3 or 18.Be2 Nb5 is about -3.5. Not unique by a large margin (18.Be2 is second), but the method is the point: list every capture, follow each to a quiet end, and evaluate.

**Sub-topic D: Checking: best defence, in-between moves, blunder check**

D1. You plan 1.Nxd5 Nxd5 2.Bxd8, winning the queen because the f6-knight "was pinned". What must you check at move 2 before calling it winning?
- a) Whether you can castle
- b) Whether Black has an in-between check or capture before recapturing on d8 (Elephant Trap: ...Bb4+)
- c) Whether your knight is protected
- d) Nothing; queen for knight is always winning
Answer: b. Why: in-between moves break lines that stop at a capture.

D2. Heisman's "passive hope chess", typical at 1200-1700, means:
- a) Never attacking
- b) Believing you checked the move is safe, but only glancing for familiar patterns instead of listing all his checks, captures and threats
- c) Playing too slowly
- d) Offering draws
Answer: b. Why: a real safety check is a list, not a glance.

D3. Kramnik's 34...Qe3?? allowed Qh7#. Which blind spot does this illustrate?
- a) Long diagonals
- b) Backward and quiet defensive moves (the knight that just went back to f8 guards h7)
- c) Underpromotion
- d) En passant
Answer: b. Why: patterns with pieces moving forward are stored easily; a retreat that adds a guard is easy to miss. Blunder-check the squares that just gained a guard.

D4. In the Saavedra position, why is 6.c8=Q a mistake?
- a) The queen is captured for free
- b) 6...Rc4+! 7.Qxc4 is stalemate
- c) Black queens his own pawn
- d) It allows a perpetual check
Answer: b. Why: the opponent's best defence includes stalemate tricks; promote to the piece that wins.

D5. After choosing your move, the last step of the routine is:
- a) Play it immediately
- b) Look at the board from your opponent's side: his checks, captures, threats after your move, and your loose pieces (LPDO)
- c) Recalculate every line from the start
- d) Look for a prettier move
Answer: b. Why: the blunder check catches the single reply you never considered, without wasting time on full recalculation.

D6 (position). Queen's Gambit Declined, White to move. The d5-pawn looks free because the f6-knight is pinned. Blunder-check: what should White play?
FEN: r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq - 0 6
Solution: 6.e3
Answer: a normal developing move such as 6.e3 (6.Qc2 and 6.Nf3 are equally good; not unique). 6.Nxd5?? Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8 loses a piece.

D7 (position). Englund Gambit after 5...Qxb2. White to move. Which move defends correctly, and which natural move loses?
FEN: r1b1kbnr/pppp1ppp/2n5/4P3/8/5N2/PqPBPPPP/RN1QKB1R w KQkq - 0 6
Solution: 6.Nc3!
Answer: 6.Nc3 (about +2) develops and defends; Black's queen is in danger of being trapped. The natural 6.Bc3?? attacks the queen but loses to the quiet 6...Bb4! (Practice P5). Unique (gap of more than four pawns).

D8 (position). Steinitz vs von Bardeleben after 22.Rxe7+. You are Black. List every legal reply and find the one that loses at once; then say what the others have in common.
FEN: r1r1k3/pp1qR2p/5pp1/3p2N1/6Q1/8/PP3PPP/2R3K1 b - - 0 22
Solution: 22...Qxe7
Answer: 22...Kd8?? 23.Qxd7# loses at once. The other three replies all lose heavily and almost equally (engine about -5 each): 22...Qxe7 23.Rxc8+ Rxc8 24.Qxc8+ (a rook down), 22...Kxe7 23.Qb4+ and the king is hunted, 22...Kf8 23.Rf7+ (the game). Not unique: 22...Qxe7 and 22...Kxe7 are within a few hundredths. Lesson: when every branch loses, choose the one that leaves you the most practical chances, but only after checking all of them.


---

---

# Pawnsposes Learn: Level 3 Advanced (full rewrite)

For the developer: this file holds the new content for all four Level 3 topics (players rated about 1400 to 1900), in the order the site shows them: Deep Strategy (l3m1), Advanced Dynamics (l3m2), Endgame Mastery (l3m3), Pro Repertoire (l3m4). Each topic has the same five tabs as the site today: Lesson, Examples, Notes, Practice, Checkpoint. Nothing on the live site has been changed.

How to read each item
- Board: a FEN string plus side to move. Load it into the site's board component as is.
- Moves to show / Solution: standard algebraic notation (SAN) from that position, with move numbers.
- Source: the real game (players, event, year, and the move before which the position arises), the named theory position with its author, or "Pawnsposes training position" for a position built for the lesson.
- Engine notes: every board was checked for legality with python-chess, and every solution was checked with Stockfish 16. Where more than one move works, the item says so ("alternatives"). Where the item is about a plan rather than one exact move, it is marked as a plan.
- Practice items are graded easy, medium, hard, and carry a Task, a Solution and an Explanation (usable for the site's Hint and Show answer buttons).
- Checkpoint: one section per sub-topic, with multiple-choice questions (A to D, correct letter given, with the reason) and position questions (board, task, solution, explanation). The pass mark is given at the end of each Checkpoint (75 percent).

Sources: Nimzowitsch, My System and Chess Praxis; Dvoretsky and Yusupov, Positional Play; Dvoretsky, Secrets of Chess Training and Dvoretsky's Endgame Manual; Aagaard, Grandmaster Preparation (the three questions); Shereshevsky, Endgame Strategy; Silman, How to Reassess Your Chess; Kmoch, Pawn Power in Chess; Watson, Secrets of Modern Chess Strategy and Mastering the Chess Openings; Spielmann, The Art of Sacrifice in Chess; Vukovic, The Art of Attack in Chess; Kotov, Think Like a Grandmaster; Kaufman, The Evaluation of Material Imbalances (1999); Capablanca, Chess Fundamentals; Müller and Lamprecht, Fundamental Chess Endings; de la Villa, 100 Endgames You Must Know; Flores Rios, Chess Structures; Sielecki, Keep It Simple: 1.e4 and 1.d4; teaching material by GM Daniel Naroditsky, IM Andrey Ostrovskiy (prophylactic thinking) and IM Daniel Rensch (principle of two weaknesses). Every game is a real, recorded game with players, place and year; no game was invented.

Checked with care, but please note: game scores were written out from standard published sources and then checked move by move for legality and with the engine; they were not compared one by one against an online database. Endgame evaluations come from Stockfish 16 without tablebases, so "draw" and "win" in the endgame topic rest on known theory plus the engine.

## Topic: Deep Strategy  (Level 3 Advanced, site id l3m1)

Topic goal: the student learns to make plans the way masters do. Four sub-topics, taught in this order because each one feeds the next: (1) prophylaxis, (2) the principle of two weaknesses, (3) space, (4) the worst-placed piece. Every lesson board is a real game or a standard opening position; every puzzle was checked with Stockfish 16.

Core method used throughout (Jacob Aagaard's three questions, from his Grandmaster Preparation training method, built on Mark Dvoretsky's school): before choosing a move in a quiet position, ask (1) Where are the weaknesses? (2) Which is my worst piece? (3) What does my opponent want? Each question opens one sub-topic of this module.

### 1. Lesson

**Part 1: How masters think in quiet positions**

- Board: `r1rq1bk1/1n1b1p1p/3p1np1/1p1Pp3/1Pp1P3/2P1BNNP/R2Q1PP1/1B2R1K1 w - - 2 24`  (White to move)
- Source: Anatoly Karpov vs Wolfgang Unzicker, Nice Olympiad, 1974; position before 24.
- Moves to show (SAN): 24.Ba7 Ne8 25.Bc2 Nc7 26.Rea1
- Board caption: Karpov vs Unzicker, Nice Olympiad 1974. White to play; Karpov found 24.Ba7!

Most club players think only about their own ideas: 'Where can I attack?' Masters think about the whole position first. In a quiet position, where there are no captures or threats to calculate, the best players run a short checklist. Jacob Aagaard teaches it as three questions: Where are the weaknesses? Which is my worst piece? What does my opponent want? Mark Dvoretsky, the most famous Russian trainer, built his whole method of 'prophylactic thinking' on the third question.

Look at the board. The a-file is open and both sides want it. Black's rook stands on a8 and his queen has just come to d8 to fight for it. Karpov asked what Black wanted (to trade rooks on the a-file and free his game) and answered with 24.Ba7!. The bishop sits on a square where no black pawn can ever attack it, it cuts the a-file in half, and the rook on a8 now has nothing to do. Black's queenside is frozen. With the queenside locked, Karpov later opened a second front on the kingside with f4-f5, which you will see in Part 3.

That is the whole module in one game: stop the opponent's idea (prophylaxis), use the extra space to tie the opponent down, then switch to a second target. Deep strategy is not about finding one brilliant move. It is about many small, logical moves that make the opponent's position worse and yours better.

Remember:
- In quiet positions ask three questions: weaknesses, worst piece, opponent's idea
- A plan is a chain of small, logical moves, not one trick
- Restricting the opponent is as strong as attacking him
- If the opponent has no useful moves, you are winning even without material

**Part 2: Prophylaxis: stop the idea before it happens**

- Board: `rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R b KQkq - 0 4`  (Black to move)
- Source: Queen's Indian Defence, Petrosian Variation: 1.d4 Nf6 2.c4 e6 3.Nf3 b6 4.a3
- Moves to show (SAN): 4...Bb7 5.Nc3 d5 6.cxd5 Nxd5
- Board caption: 4.a3 takes the b4-square away from the black bishop before Black can use it.

The word prophylaxis comes from medicine: preventing a disease instead of curing it. Aron Nimzowitsch introduced it to chess in My System (1925) and Chess Praxis (1929). Tigran Petrosian and Anatoly Karpov made it a weapon at world-championship level. Their opponents often complained that they could never get their own plans started.

In the Queen's Indian, Black wants to play ...Bb4, pin the knight on c3 and control the e4-square. White's 4.a3 looks slow, but it simply removes that plan. Now Nc3 and a central d4-d5 or e2-e4 can follow without a pin. This line is named the Petrosian Variation after the great master of prophylaxis, and Garry Kasparov used it as his main weapon early in his career.

There are four common kinds of prophylactic move. (1) Taking a square from a piece: a3 against ...Bb4 or ...Nb4, h3 against ...Bg4 or ...Ng4. (2) Stopping a pawn break: placing a piece or pawn so the opponent's freeing ...c5 or ...f5 does not work. (3) Overprotection (Nimzowitsch's term): defending a key point more times than needed, so your pieces are free to move later. (4) King safety in advance: a quiet Kh1, a luft move like h3, or moving the king off a diagonal before the opponent's pieces arrive.

How to train it (Dvoretsky's method): before every move in a slow position, write down the opponent's best move if it were his turn. If that move is dangerous, look for your strongest move that also stops it. Karpov said he always asked first what his opponent wanted. Daniel Naroditsky says the same thing again and again in his 'speedrun' videos: 'What does my opponent want?' Masters ask this every move.

Remember:
- Ask on every move: what would my opponent play if it were his turn?
- Four types: take a square, stop a break, overprotect, make the king safe early
- A prophylactic move must also improve your own position
- Prevention costs one tempo; cure often costs a pawn or the game

**Part 3: The principle of two weaknesses**

- Board: `r1rnbbk1/B1n1qp1p/3p2p1/1p1Pp3/1Pp1P3/2P2N1P/R2QNPP1/RB4K1 w - - 12 29`  (White to move)
- Source: Anatoly Karpov vs Wolfgang Unzicker, Nice Olympiad, 1974; position before 29.
- Moves to show (SAN): 29.Nh2 Bg7 30.f4 f6 31.f5 g5 32.Bc2 Bf7 33.Ng3 Nb7
- Board caption: Karpov vs Unzicker again: the queenside is frozen, so Karpov opens a second front with Nh2, f4 and f5.

A good defender can usually hold one weakness. He puts pieces next to it and waits. The principle of two weaknesses says: when one weakness is not enough to win, create a second one far away. The defending pieces cannot be on both wings at the same time, and sooner or later one target falls or the defence breaks. Mikhail Shereshevsky made this principle the centre of his classic Endgame Strategy (1985), together with the rule 'do not hurry'.

Here Black's position is cramped and his rook on a8 is shut in by the bishop on a7. But one frozen wing is not enough, because White cannot break through on the queenside alone. Karpov regrouped (Nh2, Ng3) and played f4-f5 to gain space on the kingside. Now Black had to defend the king's wing as well, and his pieces had no room to run between the two sides. The game ended with Bh5, Qg6 and Nh5, and Black resigned on move 44.

What counts as a weakness? Not only pawns. A weak square (a hole), an exposed king, a back rank, an open file the opponent cannot contest, even a badly placed piece can be the 'second weakness'. In the endgame the most common second weakness is a passed pawn on the other wing: it ties the enemy king down, and then your king eats the pawns on the other side.

Method in four steps: (1) fix the first weakness and tie the opponent's pieces to it; (2) improve all your pieces, including the king, without hurrying; (3) open the second front, usually with a pawn break; (4) switch between the two targets faster than the defender can, because your pieces have more space.

Remember:
- One weakness can be defended; two far apart usually cannot
- A weakness can be a pawn, a square, a file, the king or a piece
- Improve everything before you open the second front
- Do not hurry: the defender cannot improve, you can

**Part 4: Space: more squares, more choices**

- Board: `r1b1r1k1/1pp1n1pp/p1pb1p2/8/4PP2/1NN5/PPP3PP/R1B2RK1 w - - 0 12`  (White to move)
- Source: Emanuel Lasker vs José Raúl Capablanca, St Petersburg, 1914; position before 12.
- Moves to show (SAN): 12.f5 b6 13.Bf4 Bb7 14.Bxd6 cxd6 15.Nd4 Rad8 16.Ne6
- Board caption: Lasker vs Capablanca, St Petersburg 1914. 12.f5! gains space and makes e6 a permanent home for a white knight.

Space is the number of squares behind your pawn chain that your pieces can use. The side with more space can move pieces from one wing to the other quickly. The cramped side's pieces get in each other's way. Siegbert Tarrasch wrote that cramped positions carry the seeds of defeat.

Lasker needed to win this game to win the tournament. He played 12.f5!, which surprised everyone because it gives up the e5-square and leaves the e4-pawn backward. But the pawn on f5 takes e6 and g6 away from Black's pieces, makes the e6-square a hole for a white knight, and fixes the black pawns. After 16.Ne6 the knight cannot be removed. Black's rooks and bishop are passive. White later gained kingside space with g4 and h4, opened the h-file, struck in the centre with 35.e5 and switched a rook to the a-file.

Rules with more space: (1) Avoid unnecessary trades. Every trade gives the cramped side more room. (2) Do not rush. Improve your pieces behind the pawn wall. (3) Prepare a pawn break that opens lines where you are stronger. (4) Watch for the opponent's freeing break and stop it (prophylaxis again).

Rules with less space: (1) Trade pieces, especially your worst one. (2) Prepare one freeing pawn break, such as ...c5 or ...f5 against a big centre. (3) Do not let the bind become complete. Alekhine vs Nimzowitsch, San Remo 1930 (see Examples) shows what happens if you wait too long: every black piece was stuck and Black could not move without losing material.

Remember:
- Advanced pawns give your pieces room behind them
- More space: avoid trades and prepare a break where you are stronger
- Less space: trade pieces and prepare one freeing pawn break
- Space advantages turn into weak squares for the opponent (outposts)

**Part 5: The worst-placed piece**

- Board: `4rrk1/1bpR1p2/1pq1pQp1/p3P2p/P1PR3P/5N2/2P2PP1/6K1 w - - 0 31`  (White to move)
- Source: Nigel Short vs Jan Timman, Tilburg, 1991; position before 31.
- Moves to show (SAN): 31.Kh2 Rc8 32.Kg3 Rce8 33.Kf4 Bc8 34.Kg5
- Board caption: Short vs Timman, Tilburg 1991. Black has no counterplay, so even the white king becomes an attacker.

Tarrasch said: 'If one piece stands badly, the whole game stands badly.' In a quiet position, the strongest plan is often to find your worst piece and bring it to a good square. A piece is badly placed when it has few squares, defends nothing important, attacks nothing, or is blocked by its own pawns (a 'bad bishop').

How to find it: look at each of your pieces and ask 'What is this piece doing?' The one with the weakest answer is your worst piece. Then ask 'Where would it be ideal?' and find a route. Knights need several moves, so plan the route in advance (for example Nb1-d2-f1-g3-f5). Rooks want open files and the seventh rank. Bishops want long diagonals without their own pawns in the way.

In this famous position Nigel Short saw that Black could not move: the queen on c6, the rooks and the bishop were all tied to defence. The only white piece not working was the king. So he marched it up the board: Kh2-g3-f4-g5, heading for h6 and a mate on g7. Timman resigned. The lesson: when the opponent has no counterplay, there is no hurry. Improve your worst piece, even if it is the king.

The same idea works the other way round. Make the opponent's pieces worse: drive a knight to the edge, trade his best piece, keep his bad bishop bad by fixing pawns on its colour. Nimzowitsch vs Sämisch and Kasparov vs Karpov in the Practice tab both show this.

Remember:
- Ask every piece: what are you doing?
- Improve the worst one first; plan knight routes in advance
- Trade the opponent's best piece, keep his worst piece on the board
- With no enemy counterplay, even the king can attack

### 2. Examples

Each example shows one idea from a real game. Play through the solution on the board, then read why it matters. Positions are taken directly from the game score.

**Example 1: Petrosian's a3: prophylaxis in the opening**  _(concept: prophylaxis (taking a square))_

- Source: Queen's Indian Defence, Petrosian Variation (standard opening theory)
- FEN: `rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 0 4`
- Side to move: White
- Solution / moves (SAN): 4.a3 Bb7 5.Nc3 d5 6.cxd5 Nxd5 7.Qc2

Black's natural plan is ...Bb4 (pin) and ...Bxc3 or ...Ne4, fighting for e4. 4.a3 stops this before it starts. White then plays Nc3, Qc2 and e2-e4 without being pinned.

Coach point: this is the cleanest example of 'taking a square away'. Show the student the alternative 4.Nc3 Bb4 and ask what changed. The answer is that White's plan of e4 is now harder to achieve. Kasparov used 4.a3 for years in top events.

**Example 2: Karpov's Ba7: freezing a whole wing**  _(concept: prophylaxis (restriction))_

- Source: Anatoly Karpov vs Wolfgang Unzicker, Nice Olympiad, 1974; position before 24.
- FEN: `r1rq1bk1/1n1b1p1p/3p1np1/1p1Pp3/1Pp1P3/2P1BNNP/R2Q1PP1/1B2R1K1 w - - 2 24`
- Side to move: White
- Solution / moves (SAN): 24.Ba7 Ne8 25.Bc2 Nc7 26.Rea1
- Engine check: Stockfish 16: Ba7 +1.15; other tries: Rb2 +0.45, Nh2 +0.63

Black wanted to challenge the a-file with ...Ra8xa2. After 24.Ba7! the bishop blocks the file, can never be attacked by a black pawn (black pawns only attack squares below them), and the rook on a8 is buried. White then doubles rooks behind the bishop.

Karpov said that he did not calculate a concrete win here: he simply saw that Black would have nothing to do. That is the mark of prophylactic thinking. Stockfish rates 24.Ba7 as good as any move here: quiet alternatives such as Rb2 score the same, but none of them kills Black's plan so cleanly, which is why Karpov chose it.

Teaching question: 'What does Black want?' Students should find ...Rxa2 and ...Ra8. Then: 'Which white move makes that impossible and also improves a piece?'

**Example 3: Botvinnik's f3: stopping ...Ne4 and preparing e4**  _(concept: prophylaxis (stopping a piece and a plan))_

- Source: Mikhail Botvinnik vs José Raúl Capablanca, AVRO, Netherlands, 1938; position before 18.
- FEN: `r3r1k1/p2q1ppp/1p3n2/n2p4/P1pP4/2P1P1N1/1BQ2PPP/4RRK1 w - - 6 18`
- Side to move: White
- Solution / moves (SAN): 18.f3 Nb3 19.e4 Qxa4 20.e5 Nd7 21.Qf2
- Engine check: Stockfish 16: f3 +1.61; other tries: Re2 +0.53, Bc1 +0.24

Black's knight wants to jump to e4, the best square in this structure, and Black also has a strong queenside majority. 18.f3! takes e4 away from the knight and prepares e3-e4, which opens lines toward the black king. Botvinnik accepted that Black would win the a-pawn: the centre and kingside were worth more.

The engine rates 18.f3 clearly best (about +1.5, everything else about equal). After 19.e4 and 20.e5 Black's queen and the knight on b3 were far away on the queenside, White's pawns rolled forward, and the game ended with the famous 30.Ba3!!.

Coach point: a prophylactic move is best when it also serves your own plan. Here one pawn move stopped Black's plan and started White's.

**Example 4: Opening the second front**  _(concept: principle of two weaknesses)_

- Source: Anatoly Karpov vs Wolfgang Unzicker, Nice Olympiad, 1974; position before 29.
- FEN: `r1rnbbk1/B1n1qp1p/3p2p1/1p1Pp3/1Pp1P3/2P2N1P/R2QNPP1/RB4K1 w - - 12 29`
- Side to move: White
- Solution / moves (SAN): 29.Nh2 Bg7 30.f4 f6 31.f5 g5
- Engine check: Stockfish 16: Nh2 +0.73; other tries: Qe3 +0.95, h4 +0.82

The queenside is locked: White cannot break through there, and Black cannot move there either. Karpov reroutes the knight (Nf3-h2) and opens a kingside front with f4-f5. Black's pieces are already tied to the queenside, so they cannot defend the kingside well.

After 31.f5 the e6- and g6-squares are controlled, the bishop on g7 is bad (blocked by f6 and e5) and the white pieces can aim at h5 and g6. Karpov finished with Bh5, Qg6 and Nh5.

Notice the order: first freeze one wing, then improve pieces, then open the second front. Doing it the other way round gives the defender time.

**Example 5: Switching wings to win**  _(concept: principle of two weaknesses)_

- Source: Emanuel Lasker vs José Raúl Capablanca, St Petersburg, 1914; position before 40.
- FEN: `4kr2/3b3R/2p2p2/1p1npPp1/1P2N1P1/6K1/2P5/7R w - - 2 40`
- Side to move: White
- Solution / moves (SAN): 40.Ra1 Kd8 41.Ra8+ Bc8 42.Nc5
- Engine check: Stockfish 16: Ra1 +9.75; other tries: Nd6+ +5.89, Rg7 +5.71

Lasker had already used the h-file (the first front) to bring a rook to h7. Black's pieces rushed to the kingside to defend. Now 40.Ra1! switches the second rook to the open a-file and the back rank, the second weakness. Black cannot defend both a8 and the seventh rank.

After 42.Nc5 Black cannot meet all the threats (Ne6+ and Rb8 among them), and Capablanca resigned. The engine shows 40.Ra1 as clearly best (about +8 compared with +5.5 for the next move).

This switch only works because White has more space: his rooks can travel along the third and first ranks while Black's pieces are stuck behind their pawns.

**Example 6: f5!: space and a permanent outpost**  _(concept: space advantage)_

- Source: Emanuel Lasker vs José Raúl Capablanca, St Petersburg, 1914; position before 12.
- FEN: `r1b1r1k1/1pp1n1pp/p1pb1p2/8/4PP2/1NN5/PPP3PP/R1B2RK1 w - - 0 12`
- Side to move: White
- Solution / moves (SAN): 12.f5 b6 13.Bf4 Bb7 14.Bxd6 cxd6 15.Nd4 Rad8 16.Ne6
- Engine check: Stockfish 16: f5 -0.20; other tries: Kf2 -0.60, a3 -0.68

12.f5 gives Black the e5-square, which surprised the spectators. Lasker judged that Black could not use e5 well, while the e6-square was far more important for White. The pawn on f5 also stops ...Ng6, ...Be6 and ...Nf5.

The engine prefers 12.f5 to every other move. After 16.Ne6 the knight is a monster: it attacks c7, d8, f8 and g7 and cannot be exchanged by a minor piece easily. Black's rooks have to stay passive.

Lesson: a pawn advance that gains space is good when it also creates a strong outpost or fixes enemy weaknesses. Count what you give (e5) and what you take (e6, g6, the black bishop's scope).

**Example 7: Total paralysis: what a full space bind looks like**  _(concept: space advantage)_

- Source: Alexander Alekhine vs Aron Nimzowitsch, San Remo, 1930; position before 30.
- FEN: `2rk4/p1rqn1p1/P1n1p2p/3pPp2/BP1P1P2/2R2N2/2R3PP/2Q3K1 w - - 3 30`
- Side to move: White
- Solution / moves (SAN): 30.h4
- Engine check: Stockfish 16: h4 +5.27; other tries: Rc5 +5.58, Qd2 +5.15

Every black piece is tied to the c6-knight and the c-file. White has tripled on the c-file and the bishop on a4 pins the knight to the queen on d7. Black cannot move a piece without losing material, and every pawn move only creates a new weakness.

Alekhine simply played 30.h4, a waiting move, and Nimzowitsch resigned. White's plan was b4-b5, winning the pinned knight. The engine shows many moves winning by +5, which is exactly the point: when the bind is complete, almost any sensible move wins.

This is what the cramped side must avoid. Black should have freed himself with ...b5 or ...c5 ideas much earlier, while there was still space to breathe.

**Example 8: Short's king walk**  _(concept: worst-placed piece)_

- Source: Nigel Short vs Jan Timman, Tilburg, 1991; position before 31.
- FEN: `4rrk1/1bpR1p2/1pq1pQp1/p3P2p/P1PR3P/5N2/2P2PP1/6K1 w - - 0 31`
- Side to move: White
- Solution / moves (SAN): 31.Kh2 Rc8 32.Kg3 Rce8 33.Kf4 Bc8 34.Kg5
- Engine check: Stockfish 16: Kh2 +4.07; other tries: Qf4 +3.43, c3 +2.61

White's queen on f6 and rook on d7 already dominate. Black's pieces have no good squares. The king on g1 is the only white piece doing nothing, so Short brings it to g5 and h6 to support mate on g7. Timman resigned after 34.Kg5.

The engine finds 31.Kh2 best and later shows forced mate after 33.Kf4. This works only because Black has no checks and no counterplay. Always check that first.

Teaching point: 'worst piece' includes the king. In endgames the king is a fighting piece; in this middlegame it became one because the opponent was paralysed.

**Example 9: Fischer trades his good knight for a bad bishop**  _(concept: worst-placed piece (trade the opponent's best defender))_

- Source: Robert Fischer vs Tigran Petrosian, Candidates final, Buenos Aires, game 7, 1971; position before 22.
- FEN: `r4k2/r2b1ppp/p4n2/2NpR3/1P6/3B1P2/P5PP/R5K1 w - - 3 22`
- Side to move: White
- Solution / moves (SAN): 22.Nxd7+ Rxd7 23.Rc1 Rd6 24.Rc7
- Engine check: Stockfish 16: Nxd7+ +1.09; other tries: a4 +1.49, Kf2 +0.92

Most players would keep the strong knight on c5. Instead he played 22.Nxd7+, giving up his best minor piece for Black's 'bad' bishop. Why? The bishop on d7 was Black's only piece that defended the light squares and the c-file entry points. After the trade, White's rooks reach c7 and e7, and the white bishop is far stronger than Black's knight.

The engine slightly prefers 22.a4 (about +1.4 against +1.0), so this is a decision of style, not the only move. Fischer chose the clearer version: a rook ending plus bishop against knight with rooks on the seventh rank. He won smoothly.

The lesson is general: decide which pieces should stay and which should be traded. A 'bad' piece that is the only defender of key squares is worth trading.

### 3. Notes

#### 1. Prophylaxis
Definition: preventing the opponent's plan or move before it happens, while also improving your own position. Term introduced by Aron Nimzowitsch (My System, 1925; Chess Praxis, 1929). Developed as a thinking method ("prophylactic thinking") by Mark Dvoretsky (Positional Play, with Artur Yusupov; Secrets of Chess Training). World champions famous for it: Petrosian, Karpov, Kramnik, Carlsen.

Recognition signs (when to look for a prophylactic move):
- The position is quiet: no forcing sequence for either side.
- The opponent has one clear freeing idea: a pawn break (...c5, ...f5, ...d5), a strong square for a piece (an outpost), a pin, or an exchange that frees his game.
- You have time: your own plan is not urgent, or it works better after the opponent's idea is gone.

Types of prophylaxis, with typical moves:
- Taking a square: a3 (against ...Bb4/...Nb4), h3 (against ...Bg4/...Ng4), a4 (against ...a4 or ...b5 expansion), Kh1 (against checks on the g1-a7 diagonal).
- Stopping a pawn break: blockading the square in front of a pawn, adding a defender to the break square, or making the break tactically bad.
- Overprotection (Nimzowitsch): protecting a strong central point (for example e5 in the French Advance) more often than needed, so that each defending piece is also well placed.
- Restriction or "restraint": a bishop or knight on a square from which it shuts out an enemy piece (Karpov's Ba7).
- King safety in advance: luft (h3/g3), moving the king off a dangerous diagonal or file before the opponent's pieces arrive.
- Prophylaxis in defence: giving back material or trading the opponent's best attacker before his attack starts.

Thinking routine (Dvoretsky): (1) Ask what the opponent would play if it were his move. (2) Judge how dangerous it is. (3) Look for your useful moves that also stop it. (4) If there is none, ask whether you can ignore it (your plan is faster).

Typical mistakes:
- Making "prophylactic" moves against ideas that are not real threats. Every move costs a tempo; prophylaxis must prevent something that matters.
- Passive prophylaxis: a move that stops the idea but makes your own position worse (for example a piece that stays on a bad defensive square).
- Forgetting your own plan. Petrosian's and Karpov's prophylaxis always served their own plan.

Links to other topics: prophylaxis is how the side with more space keeps the bind (Space), how you prepare a second front without giving counterplay (Two weaknesses), and the third of Aagaard's three questions.

Coach tips:
- In training games, stop the student every few moves and ask "What does your opponent want?" before he moves. Make it a habit, not a special skill.
- Use the "opponent's best move" exercise: show a position, ask for the opponent's best move first, then the student's.
- Naroditsky's speedrun videos and IM Andrey Ostrovskiy's "Prophylactic Thinking" lecture both teach this exact habit in practical games.

#### 2. The principle of two weaknesses
Definition: one weakness is often not enough to win because the defender can protect it. Create a second weakness on the other side of the board and switch between them. The defender's pieces cannot cover both. Explained systematically by Mikhail Shereshevsky (Endgame Strategy) and seen in Capablanca's and Botvinnik's games. Classic examples: Alekhine vs Capablanca, World Championship 1927 (game 34), Karpov vs Unzicker 1974, Lasker vs Capablanca 1914.

What counts as a weakness:
- A pawn that cannot be defended by another pawn (isolated, backward, doubled).
- A hole: a square the opponent can no longer control with pawns.
- The king (an exposed king is a weakness that can be attacked from many sides).
- An open file or rank the opponent cannot contest, especially the seventh rank and the back rank.
- A passed pawn of yours that ties down an enemy piece (in the endgame this is the most common second weakness).

Method:
1. Fix the first weakness and attack it with your pieces so that the enemy pieces must defend it.
2. Improve everything: king, rooks, knights. Shereshevsky's "do not hurry": the defender cannot improve, so time is on your side.
3. Create the second weakness on the far wing, usually with a pawn break or by creating a passed pawn.
4. Switch the attack quickly between the two targets. Your pieces need room to move across the board, which is why space helps.
5. Only then calculate the concrete breakthrough.

Recognition signs: you are better (an extra pawn, better structure or more active pieces) but direct attack on one target does not win, because the defender has enough pieces there.

Typical mistakes:
- Attacking the same weakness again and again ("one-sided play").
- Creating the second weakness too early, before your pieces are ready, so the opponent gets counterplay.
- Trading the wrong pieces. Usually you keep the pieces that can switch wings quickly (rooks, queen, bishop) and trade the defender's best piece.

Defence against it: keep your weaknesses close together, avoid creating new pawn weaknesses, activate your pieces even at the cost of a pawn, and look for counterplay so the attacker cannot take his time.

#### 3. Space
Definition: the area behind your pawn chain that your pieces can use. Measured mostly by how far your central pawns have advanced and how many squares in the opponent's half you control.

Advantages of space: your pieces can switch wings faster; the opponent's pieces get in each other's way; enemy squares in front of your pawns become outposts; the opponent often has to make weakening pawn moves to free himself.

Plans with more space:
- Avoid exchanges, especially of your worst-placed pieces? No: avoid trades in general, but you may trade your bad pieces for his good ones.
- Keep the opponent's freeing breaks under control (prophylaxis).
- Prepare your own pawn break on the wing where you have more space (Karpov's f4-f5, Lasker's g4-g5).
- Use outposts created by advanced pawns (Lasker's Ne6).

Plans with less space:
- Trade pieces, especially one of your pieces that has no squares.
- Prepare and play one freeing pawn break at the right moment (...c5, ...f5, ...e5, ...b5). If you wait too long, it becomes impossible.
- Avoid weakening pawn moves that create holes for the enemy pieces.
- Look for squares where your pieces are active even in a small area.

Warnings: space can be over-extended. Advanced pawns can become targets if the pieces cannot support them (hypermodern openings such as the Alekhine Defence, the Grünfeld and the King's Indian deliberately give White space to attack it later). Lasker's f5 gave up e5, which only worked because Black could not use it.

Sources and further study: Nimzowitsch, My System (restraint and blockade); Hans Kmoch, Pawn Power in Chess; John Watson, Secrets of Modern Chess Strategy (the hypermodern view of space).

#### 4. The worst-placed piece
Definition: in quiet positions, improve the piece that is doing the least. Tarrasch: "If one piece stands badly, the whole game stands badly." Popularised in modern training by Jeremy Silman and by Aagaard's three questions.

How to find it: for every piece ask (1) how many safe squares does it have? (2) what does it attack? (3) what does it defend? (4) is it blocked by its own pawns? The weakest answers point to the worst piece.

How to improve it:
- Knights: plan the route (for example Nf3-d2-f1-e3-d5). Knights need outposts: squares that enemy pawns cannot attack.
- Bishops: open the diagonal by moving your pawns, reroute (Bf1-e2-d1-b3), or trade a bad bishop for an enemy good piece.
- Rooks: open files, the seventh rank, rook lifts (Ra3-g3).
- King: in the endgame, and in middlegames where the opponent has no counterplay (Short vs Timman).
- Queen: centralise, but avoid letting it be chased with tempo.

The reverse plan: make the opponent's pieces worse. Drive a knight to the rim with a pawn (Sämisch vs Nimzowitsch, 17...b4; Karpov vs Kasparov 1985, 18...b4). Keep his bad bishop bad by fixing his pawns on its colour. Trade his best defender (Fischer's 22.Nxd7+).

Typical mistakes: moving a piece to a "nice" square that does nothing (activity without a target); improving a piece while allowing an opponent's tactic; forgetting the king in the endgame.

Coach tips: give the student a quiet position and ask him to rank his pieces from best to worst. Then ask for the route that improves the worst one. This builds planning faster than any opening study.

### 4. Practice

Graded easy to hard. All positions are from real games; the solution is the move played in the game, and the engine confirms it as the best or equal-best move. For 'plan' puzzles more than one move order can work: the alternatives are listed.

**l3m1-P01** (easy) Use the hole

- FEN: `3rr1k1/1b2n1pp/pppp1p2/5P2/3NP3/2N5/PPP3PP/R4RK1 w - - 2 16`
- Side to move: White
- Task: White's f5-pawn has made e6 a hole. Find the best square for the knight.
- Source: Emanuel Lasker vs José Raúl Capablanca, St Petersburg, 1914; position before 16.
- Solution (SAN): 16.Ne6
- Engine check: Stockfish 16: Ne6 +0.66; other tries: Rad1 +0.09, Rfe1 +0.00
- Explanation: The knight on e6 cannot be attacked by a pawn and hits c7, d8, f8 and g7. Black must keep his rooks passive. Every other move lets Black untangle; the engine values Ne6 at about +0.7 and the rest about equal.

**l3m1-P02** (easy) Take away the pin

- FEN: `r1bq1rk1/ppp1ppbp/1nnp2p1/4P3/3P4/1B3N2/PPP1QPPP/RNB2RK1 w - - 8 9`
- Side to move: White
- Task: Find the prophylactic move. What does Black want to play next?
- Source: Nigel Short vs Jan Timman, Tilburg, 1991; position before 9.
- Solution (SAN): 9.h3
- Engine check: Stockfish 16: h3 +0.75; other tries: Nbd2 +0.17, a4 +0.17
- Explanation: Black wants ...Bg4, pinning the knight that defends e5, and then ...dxe5 or ...Nxe5 ideas. 9.h3 takes g4 away from the bishop. The engine rates it about +0.7; other moves are about equal.

**l3m1-P03** (medium) Shut the file

- FEN: `r1rq1bk1/1n1b1p1p/3p1np1/1p1Pp3/1Pp1P3/2P1BNNP/R2Q1PP1/1B2R1K1 w - - 2 24`
- Side to move: White
- Task: Black wants to trade rooks on the open a-file and free his game. Find the restricting move Karpov played.
- Source: Anatoly Karpov vs Wolfgang Unzicker, Nice Olympiad, 1974; position before 24.
- Solution (SAN): 24.Ba7
- Engine check: Stockfish 16: Ba7 +0.96; other tries: Rf1 +0.52, Rb2 +0.44. Rb2 and Rf1 score the same for the engine, but they do not stop Black's plan
- Explanation: The bishop on a7 can never be attacked by a black pawn. It blocks the a-file, buries the rook on a8, and White can double rooks behind it with Bc2 and Rea1. This is a judgement puzzle: the engine sees several quiet moves as equal, but only Ba7 takes the a-file away from Black for good.

**l3m1-P04** (medium) Drive the knight to the corner

- FEN: `r4rk1/3qb1pp/p1b1p3/1p1p1p1n/3P4/2N3PP/PP1BPPBK/2RQ1R2 b - - 1 17`
- Side to move: Black
- Task: Black to play. Make one of White's pieces the worst piece on the board.
- Source: Friedrich Sämisch vs Aron Nimzowitsch, Copenhagen ('The Immortal Zugzwang Game'), 1923; position before 17...
- Solution (SAN): 17...b4 18.Nb1 Bb5
- Engine check: Stockfish 16: b4 +0.92; other tries: Nf6 +0.39, Qe8 +0.34
- Explanation: 17...b4 forces the knight from c3 to b1, where it blocks the rook and bishop and has no good squares. Then ...Bb5 hits the rook on f1 and drives it to g1. Nimzowitsch called it making the opponent's pieces "lose air". Engine: about +0.8 for Black against +0.3 for the next move.

**l3m1-P05** (medium) Gain space and stop ...e5

- FEN: `2r2qk1/r2n2p1/p3p2p/2p5/3pP3/Q7/PP2BPPP/2R2RK1 w - - 0 21`
- Side to move: White
- Task: White to play. Gain space and take central squares away from Black's knight.
- Source: Robert Fischer vs Boris Spassky, World Championship, Reykjavik, game 6, 1972; position before 21.
- Solution (SAN): 21.f4
- Engine check: Stockfish 16: f4 +1.11; other tries: h3 +0.37, Rc2 +0.30
- Explanation: 21.f4 stops ...e5 and ...Ne5, and prepares e4-e5 to fix the e6-pawn and open the f-file for the rooks. Fischer later broke through with f5. The engine gives about +0.9, much better than other moves.

**l3m1-P06** (medium) Pile up on the pinned piece

- FEN: `1r2q1k1/p1r1n1p1/Ppn1p2p/1B1pPp2/1P1P1P2/4QN2/2R3PP/2R3K1 w - - 8 24`
- Side to move: White
- Task: The knight on c6 is pinned. How do you increase the pressure?
- Source: Alexander Alekhine vs Aron Nimzowitsch, San Remo, 1930; position before 24.
- Solution (SAN): 24.Rc3 Qd7 25.R1c2
- Engine check: Stockfish 16: Rc3 +3.86; other tries: Qa3 +2.85, Qb3 +2.79
- Explanation: Bring every heavy piece to the c-file: rook to c3, the other rook to c2, then the queen to c1 (Alekhine's tripling). Black cannot add enough defenders and is slowly squeezed. The engine prefers 24.Rc3 (about +3.4).

**l3m1-P07** (medium) Restrict the knight

- FEN: `r2qr1k1/5pp1/p4n1p/1pbP1b2/7B/2Nn1B2/PP1Q1PPP/1N1R1RK1 b - - 1 18`
- Side to move: Black
- Task: Black to play (Kasparov). Find the pawn move that makes a white knight the worst piece on the board.
- Source: Anatoly Karpov vs Garry Kasparov, World Championship, Moscow, game 16, 1985; position before 18...
- Solution (SAN): 18...b4 19.Na4
- Engine check: Stockfish 16: b4 +1.45; other tries: Bd6 +0.83, g5 +0.73
- Explanation: 18...b4 drives the c3-knight to a4, where it has no squares and no influence on the centre. Combined with the black knight on d3, White is badly tied up. Engine: about +1.5 for Black; the next best move is about +0.6.

**l3m1-P08** (medium) The second front opens

- FEN: `b5r1/4rk2/1nppNp2/1p3Pp1/1P2P1P1/2N2KR1/2P5/3R4 w - - 0 32`
- Side to move: White
- Task: White has already won space on the kingside. Find the move that takes over the open file.
- Source: Emanuel Lasker vs José Raúl Capablanca, St Petersburg, 1914; position before 32.
- Solution (SAN): 32.Rh3
- Engine check: Stockfish 16: Rh3 +4.55; other tries: e5 +2.55, Rh1 +1.99
- Explanation: After hxg5 hxg5 the h-file is open. 32.Rh3 and Rdh1 seize it, and the rook later reaches h7. Later Lasker switched to the a-file (Example 5). The engine rates 32.Rh3 at about +4.1 against +2.5 for the next move.

**l3m1-P09** (medium) Remove the best defender

- FEN: `r1b1r1k1/2p2pbp/1pq1p1p1/p3P3/P1P4Q/4BN1P/2P2PP1/R2R2K1 w - - 2 23`
- Side to move: White
- Task: Black's dark squares around the king are defended by one piece. Remove it.
- Source: Nigel Short vs Jan Timman, Tilburg, 1991; position before 23.
- Solution (SAN): 23.Bh6 Bh8
- Engine check: Stockfish 16: Bh6 +1.73; other tries: Ng5 +0.25, Rd4 +0.06
- Explanation: 23.Bh6 offers to trade Black's fianchettoed bishop, the only defender of the dark squares f6, g7 and h6. Black avoided the trade with 23...Bh8, but the bishop there is passive. The engine gives about +1.5; other moves are much weaker.

**l3m1-P10** (hard) Cash in the bind

- FEN: `2r2k2/p1rqn1p1/P1n1p2p/1p1pPp2/BP1P1P2/2R2N2/2R3PP/2Q3K1 w - - 0 28`
- Side to move: White
- Task: Black's pieces are all on the c-file. Find the move that wins material.
- Source: Alexander Alekhine vs Aron Nimzowitsch, San Remo, 1930; position before 28.
- Solution (SAN): 28.Bxb5
- Engine check: Stockfish 16: Bxb5 +4.84; other tries: Bb3 +0.14, Rc5 -0.42
- Explanation: 28.Bxb5 simply wins the b5-pawn: no black piece can recapture (the queen's diagonal is blocked by the pinned knight on c6). The bishop then returns to a4, the pin stays, and White prepares b4-b5. Engine about +4.5; every other move is about equal. The point of a bind is that tactics start to work for the side with more space.

**l3m1-P11** (hard) King to the attack

- FEN: `4rrk1/1bpR1p2/1pq1pQp1/p3P2p/P1PR3P/5NK1/2P2PP1/8 w - - 4 33`
- Side to move: White
- Task: White to play. Black has no useful moves. Which piece is not yet working, and where should it go?
- Source: Nigel Short vs Jan Timman, Tilburg, 1991; position before 33.
- Solution (SAN): 33.Kf4 Bc8 34.Kg5
- Engine check: Stockfish 16: Kf4 #9; other tries: Qf4 +3.88, Kh2 +3.71
- Explanation: The white king walks to g5 and then h6, supporting Qg7 mate. Black has no checks and no counterplay. The engine shows a forced mate. Short played exactly this and Timman resigned.

**l3m1-P12** (hard) The whole board

- FEN: `r1rnb1k1/B1n1q1bp/3p1pp1/1p1Pp3/1Pp1PP2/2P4P/R2QN1PN/RB4K1 w - - 0 31`
- Side to move: White
- Task: The queenside is frozen. Black has just played ...f6. Gain kingside space.
- Source: Anatoly Karpov vs Wolfgang Unzicker, Nice Olympiad, 1974; position before 31.
- Solution (SAN): 31.f5
- Engine check: Stockfish 16: f5 +1.22; other tries: Bc2 +0.71, Qe3 +0.68
- Explanation: 31.f5 locks Black's bishop behind the f6- and e5-pawns and takes e6 and g6 from the black pieces. White can now regroup (Ng4, Bc2-d1-h5) on the kingside while Black is still tied to the queenside. The engine gives about +1.3 against +0.75 for the next move.

### 5. Checkpoint (test)

Questions are grouped by sub-topic so the developer can also show them as four short quizzes. Positions are engine-checked. Recall-only questions were avoided: each question needs understanding.

#### Checkpoint section: Prophylaxis

**Q1 (multiple choice).** You are slightly better in a quiet position. Your opponent's only active idea is a pawn break ...c5 that would free his game. Your own plan is a slow kingside attack. What is usually best?
- A) Start the attack at once: it is faster
- B) Allow ...c5 and win the pawn that becomes weak
- C) Make a useful move that also prevents ...c5, then attack
- D) Offer a queen trade to stop all counterplay
- Correct: C
- Why: When the opponent has only one freeing idea and your plan is slow, stopping that idea first leaves him with no plan at all. The best prophylactic move also improves your position (for example a rook to the c-file or a pawn to c4/b4).

**Q2 (multiple choice).** Which statement about prophylaxis is correct?
- A) A good prophylactic move both stops the opponent's idea and helps your own plan
- B) A prophylactic move must be a defensive move
- C) Prophylaxis is only used in the endgame
- D) Prophylaxis means avoiding all exchanges
- Correct: A
- Why: Petrosian's a3 in the Queen's Indian, Botvinnik's 18.f3 and Karpov's 24.Ba7 all stop an enemy plan AND serve the player's own plan. A move that only defends usually costs too much time.

**Q3 (multiple choice).** Nimzowitsch used the word "overprotection". What does it mean?
- A) Defending every pawn twice
- B) Moving the king to the corner early
- C) Keeping all pieces behind your pawns
- D) Defending a strong central point more times than necessary so the defenders are also well placed
- Correct: D
- Why: Overprotection is protecting a key strategic point (for example e5) with extra pieces. The pieces gain strength from that point and are ready to act when the opponent attacks it.

**Q4 (position).** White to play. Black's knight wants e4. Find the move that stops it and starts White's own plan.
- FEN: `r3r1k1/p2q1ppp/1p3n2/n2p4/P1pP4/2P1P1N1/1BQ2PPP/4RRK1 w - - 6 18`
- Side to move: White
- Source: Mikhail Botvinnik vs José Raúl Capablanca, AVRO, Netherlands, 1938; position before 18.
- Answer (SAN): 18.f3
- Engine check: Stockfish 16: f3 +1.63; other tries: Re2 +0.38, Bc1 +0.23
- Explanation: 18.f3 takes e4 from the knight and prepares e3-e4 to open the centre and kingside. White lets Black take the a4-pawn because the centre matters more. The engine rates it about +1.5, all other moves about equal.

**Q5 (position).** White to play. Black has just played ...a5. What does Black intend, and what is the best answer?
- FEN: `r1bq1rk1/1pp1ppbp/1nnp2p1/p3P3/3P4/1B3N1P/PPP1QPP1/RNB2RK1 w - - 0 10`
- Side to move: White
- Source: Nigel Short vs Jan Timman, Tilburg, 1991; position before 10.
- Answer (SAN): 10.a4
- Engine check: Stockfish 16: a4 +0.79; other tries: c3 +0.21, a3 -0.05
- Explanation: Black wants ...a4, chasing the bishop from b3 and grabbing queenside space. 10.a4 fixes the pawn on a5 for ever and keeps the bishop on its best diagonal. The engine gives about +0.9; 10.c3 and 10.a3 are only equal (after 10.a3 a4 the bishop is short of squares).

#### Checkpoint section: Principle of two weaknesses

**Q6 (multiple choice).** You are a pawn up in a rook endgame. Your extra pawn is on the queenside, and the enemy rook and king blockade it well. What does the principle of two weaknesses suggest?
- A) Push the extra pawn at all costs
- B) Trade rooks immediately
- C) Create a second target on the kingside, for example with a pawn break, and use your king actively
- D) Keep your king back to defend
- Correct: C
- Why: The defender has organised his pieces around one weakness. Make him defend a second one on the other wing; the rook and king cannot cover both.

**Q7 (multiple choice).** Shereshevsky's rule "do not hurry" is used together with the principle of two weaknesses. Why?
- A) Because slow play is always better
- B) Because the 50-move rule never matters
- C) Because hurrying leads to stalemate
- D) Because the defender cannot improve his position, so the attacker should improve all his pieces before the decisive break
- Correct: D
- Why: If the defender has no counterplay, time is on the attacker's side. Improve the king and pieces, put pawns on the best squares, and only then open the second front. (Watch the 50-move rule in long endings, but a pawn move or capture resets it.)

**Q8 (multiple choice).** Which of these is NOT a typical "second weakness"?
- A) A pawn that is defended by another pawn and cannot be attacked
- B) A passed pawn on the other wing
- C) The enemy king
- D) A hole on the other wing
- Correct: A
- Why: A pawn protected by a pawn and not attackable is not a weakness. Passed pawns, an exposed king and holes are all targets that tie the defender down.

**Q9 (position).** White to play. The h-file is in White's hands. Find the move that brings in the second front.
- FEN: `4kr2/3b3R/2p2p2/1p1npPp1/1P2N1P1/6K1/2P5/7R w - - 2 40`
- Side to move: White
- Source: Emanuel Lasker vs José Raúl Capablanca, St Petersburg, 1914; position before 40.
- Answer (SAN): 40.Ra1 Kd8 41.Ra8+
- Engine check: Stockfish 16: Ra1 +11.49; other tries: Nd6+ +6.26, Rg7 +6.10
- Explanation: The rook switches to the a-file and the back rank. Black cannot defend the seventh rank and the eighth rank at once. The engine rates 40.Ra1 at about +8 against +5.5 for the next move.

**Q10 (position).** White to play. Name the winning plan.
- FEN: `8/5pk1/6p1/7p/P6P/6P1/5PK1/8 w - - 0 1`
- Side to move: White
- Source: Pawnsposes training position (constructed, engine-checked)
- Answer (SAN): 1.Kf3 Kf8 2.g4
- Engine check: Stockfish 16: Kf3 +7.69; other tries: a5 +6.79, g4 +6.79. Also winning: 1.g4 and 1.a5
- Explanation: The a-pawn is the second weakness: the black king must go and stop it, and then the white king eats the kingside pawns (or vice versa). Typical winning moves: Kf3, g4 to fix or exchange, a5 later. Engine: Kf3, g4 and a5 all win (+7); the plan matters more than the order.

#### Checkpoint section: Space

**Q11 (multiple choice).** You have a big space advantage. Your opponent offers to trade a pair of knights. Usually you should:
- A) Accept: trades are always good for the side with more space
- B) Avoid the trade unless it removes his best piece or gains something concrete
- C) Trade queens instead
- D) Give back space so the position is balanced
- Correct: B
- Why: The cramped side wants trades because his pieces have too few squares. Each trade gives him more room. Trade only if it removes his best piece, keeps his bad piece on the board or wins something.

**Q12 (multiple choice).** Lasker's 12.f5 against Capablanca (1914) gave Black the e5-square. Why was it still strong?
- A) It created a permanent outpost on e6 and took squares from Black's pieces, which mattered more than e5
- B) It won a pawn by force
- C) It prepared castling queenside
- D) It opened the a-file
- Correct: A
- Why: Positional decisions compare what you give with what you get. e5 was hard for Black to use; e6 became a home for the knight, and Black's bishop and rooks lost squares.

**Q13 (multiple choice).** You are cramped. Which plan is usually correct?
- A) Wait and make only waiting moves
- B) Trade pieces and prepare one freeing pawn break
- C) Push all your pawns forward at once
- D) Move your king to the centre
- Correct: B
- Why: Trading reduces the number of pieces fighting for too few squares; a well-timed break (...c5, ...f5, ...e5) frees the position. Waiting too long lets the bind become complete, as in Alekhine vs Nimzowitsch.

**Q14 (position).** White to play. Gain space and stop Black's central counterplay.
- FEN: `2r2qk1/r2n2p1/p3p2p/2p5/3pP3/Q7/PP2BPPP/2R2RK1 w - - 0 21`
- Side to move: White
- Source: Robert Fischer vs Boris Spassky, World Championship, Reykjavik, game 6, 1972; position before 21.
- Answer (SAN): 21.f4
- Engine check: Stockfish 16: f4 +1.06; other tries: e5 +0.31, Bc4 +0.31
- Explanation: 21.f4 prevents ...e5 and ...Ne5, prepares e5 and opens the f-file. Engine about +0.9 against +0.4 for the next move.

**Q15 (position).** White to play. Gain more queenside space and fix Black's weaknesses.
- FEN: `r1n2rk1/pq4pp/1pn1p3/P2pPp2/1P1P1P2/5N2/3Q2PP/R3KB1R w KQ - 0 17`
- Side to move: White
- Source: Alexander Alekhine vs Aron Nimzowitsch, San Remo, 1930; position before 17.
- Answer (SAN): 17.a6
- Engine check: Stockfish 16: a6 +2.83; other tries: Be2 +0.84, Kf2 +0.81
- Explanation: 17.a6 fixes the a7-pawn and takes b7 from Black's pieces, so the c-file and c6 become weak for good. Engine: about +2.2 against +0.75 for the next move. Space on the queenside led directly to the paralysis of Example 7.

#### Checkpoint section: Worst-placed piece

**Q16 (multiple choice).** How do you find your worst piece?
- A) Ask each piece how many squares it has, what it attacks and what it defends
- B) It is always the piece of lowest value
- C) It is always the king
- D) It is the piece that moved last
- Correct: A
- Why: The worst piece is the one doing the least: few squares, no targets, no defensive role. That can be any piece, including the queen or the king.

**Q17 (multiple choice).** Fischer vs Petrosian 1971: Fischer traded his strong knight for Black's "bad" bishop with 22.Nxd7+. What was the main idea?
- A) He wanted a draw
- B) Knights are always weaker than bishops
- C) He was short of time
- D) The bishop was Black's key defender of the light squares and the c-file; after the trade, White's rooks and bishop dominated
- Correct: D
- Why: Trading a piece is judged by its job, not its label. The "bad" bishop was Black's best defender. After the trade, Fischer's rooks reached c7 and e7.

**Q18 (multiple choice).** When is it safe to bring your king forward in the middlegame, as Short did against Timman?
- A) Whenever you are ahead in material
- B) Never in the middlegame
- C) Only when queens are off
- D) When the opponent has no checks, no counterplay and his pieces are tied down
- Correct: D
- Why: The king can attack only if the enemy pieces cannot reach it. Short checked that Black's pieces were paralysed before 31.Kh2.

**Q19 (position).** Black to play. Make a white piece much worse.
- FEN: `r4rk1/3qb1pp/p1b1p3/1p1p1p1n/3P4/2N3PP/PP1BPPBK/2RQ1R2 b - - 1 17`
- Side to move: Black
- Source: Friedrich Sämisch vs Aron Nimzowitsch, Copenhagen ('The Immortal Zugzwang Game'), 1923; position before 17...
- Answer (SAN): 17...b4 18.Nb1
- Engine check: Stockfish 16: b4 +1.04; other tries: Nf6 +0.38, Qe8 +0.32
- Explanation: The knight must retreat to b1, where it blocks White's queenside and has no future. Engine about +0.8 for Black against +0.3.

**Q20 (position).** Black to play (Kasparov). Drive a white knight to a bad square.
- FEN: `r2qr1k1/5pp1/p4n1p/1pbP1b2/7B/2Nn1B2/PP1Q1PPP/1N1R1RK1 b - - 1 18`
- Side to move: Black
- Source: Anatoly Karpov vs Garry Kasparov, World Championship, Moscow, game 16, 1985; position before 18...
- Answer (SAN): 18...b4 19.Na4
- Engine check: Stockfish 16: b4 +1.63; other tries: Bd6 +0.84, g5 +0.67
- Explanation: The knight on a4 is cut off from the centre and the kingside. Engine about +1.5 for Black.

**Pass mark:** 15 of 20 correct (75%).


---

## Topic: Advanced Dynamics  (Level 3 Advanced, site id l3m2)

Topic goal: the student learns to judge sharp positions correctly and to play them with energy. Four sub-topics: (1) evaluating complex positions, (2) the initiative, (3) sacrificing for compensation, (4) unbalanced positions. Deep Strategy taught slow plans; this topic teaches what to do when time matters more than material.

Key idea for the whole topic: material is only one factor. In dynamic positions, king safety, development, piece activity and the initiative can be worth more than a pawn, an exchange or even a queen. The skill is knowing when that is true and when it is wishful thinking.

### 1. Lesson

**Part 1: Evaluating a complex position**

- Board: `b2r3r/k4p1p/p2q1np1/NppP4/3p1Q2/P4PPB/1PP4P/1K1RR3 w - - 1 24`  (White to move)
- Source: Garry Kasparov vs Veselin Topalov, Wijk aan Zee (Hoogovens), 1999; position before 24.
- Moves to show (SAN): 24.Rxd4 cxd4 25.Re7+ Kb6 26.Qxd4+ Kxa5 27.b4+ Ka4 28.Qc3
- Board caption: Kasparov vs Topalov, Wijk aan Zee 1999 ('Kasparov's Immortal'). White to play.

How do strong players judge a position full of tension? Jeremy Silman (How to Reassess Your Chess) teaches you to list the imbalances: material, pawn structure, minor pieces, space, development, open files, king safety, initiative. Alexander Kotov (Think Like a Grandmaster) adds the method for sharp positions: list your candidate moves first, then calculate each one once, carefully, instead of jumping between them.

The most important split is static versus dynamic factors. Static factors last: a weak pawn, a bad bishop, an extra pawn. Dynamic factors are temporary: a lead in development, an exposed king, active pieces. If your advantages are dynamic, you must act now before they disappear. If they are static, you can play slowly. Many club players lose because they play slowly with a dynamic advantage, or rush with a static one.

Here Black threatens ...Nxd5 and is solid on the queenside. Material is level. But Kasparov saw the dynamic factor: the black king on a7 has almost no defenders. He played 24.Rxd4!!, giving a whole rook to drag the king out with 25.Re7+, 26.Qxd4+ and 27.b4+. The king was chased to a3 and later to d1, and White won.

An honest modern note: Stockfish shows that Black could have defended better (24...Kb6! instead of taking the rook), and rates the position after 24.Rxd4 as roughly balanced. But 24.Rxd4 was still the engine's top move: every quiet move was worse for White. That is the real lesson of evaluation: when your static factors are worse and your dynamic factors are better, you must use the dynamic ones immediately.

Remember:
- List the imbalances before choosing a plan
- Static factors last; dynamic factors disappear, so use them fast
- King safety usually outweighs a pawn or even a piece
- In sharp positions, list candidate moves first, then calculate each once

**Part 2: The initiative: keep making threats**

- Board: `rn2kb1r/p3qppp/2p2n2/1p2p1B1/2B1P3/1QN5/PPP2PPP/R3K2R w KQkq - 0 10`  (White to move)
- Source: Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris Opera (casual game), 1858; position before 10.
- Moves to show (SAN): 10.Nxb5 cxb5 11.Bxb5+ Nbd7 12.O-O-O Rd8 13.Rxd7 Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8#
- Board caption: Morphy vs Duke Karl of Brunswick and Count Isouard, Paris Opera 1858. White to play.

The initiative means you are the one making threats and your opponent must answer them. While he answers, he cannot carry out his own plans. Wilhelm Steinitz, the first world champion, taught that an attack is only justified when you have an advantage, and the initiative is how you use a temporary advantage such as better development.

Count the developed pieces here. White has the queen, both bishops and a knight out, and can castle. Black has only the queen and one knight out, and the king is still in the centre. That is a dynamic advantage: in a few moves Black will catch up. Morphy used it at once with 10.Nxb5!, giving a knight for two pawns to open lines against the king. Every following move was a threat: check, pin, capture of the pinned piece. Black never had time to castle or develop.

Rules for keeping the initiative: (1) Prefer forcing moves: checks, captures, threats. (2) Bring the next piece into the attack with tempo, as Morphy did with 12.O-O-O and 14.Rd1. (3) Do not stop to win material if it gives the opponent a free move. (4) Open lines towards the enemy king, even at the cost of material.

This game is shown to beginners as a mating pattern, but at Advanced level study it as a lesson in time: Morphy gave up material at moves 10, 13 and 16, and each time he received more time than the material was worth.

Remember:
- The initiative = your threats force his replies
- A lead in development is temporary: use it or lose it
- Bring new pieces into the attack with tempo
- Open lines towards a king in the centre, even at a cost

**Part 3: The initiative in a modern form: Steinitz**

- Board: `r3k2r/pp1qn1pp/2p2p2/8/3P4/5N2/PP2QPPP/2R1R1K1 w kq - 0 17`  (White to move)
- Source: Wilhelm Steinitz vs Curt von Bardeleben, Hastings, 1895; position before 17.
- Moves to show (SAN): 17.d5 cxd5 18.Nd4 Kf7 19.Ne6 Rhc8 20.Qg4 g6 21.Ng5+ Ke8 22.Rxe7+
- Board caption: Steinitz vs von Bardeleben, Hastings 1895. White to play.

Black has a solid-looking position but two weaknesses: the king has not castled and ...f6 has weakened the light squares (e6, f7). White's isolated d-pawn looks like a liability. Steinitz turned it into an attacking tool with 17.d5!, giving up the pawn to open the c-file and free the d4-square for his knight.

After 18.Nd4 and 19.Ne6 the knight sits on the hole created by ...f6. Then 20.Qg4 threatens g7, and 21.Ng5+ drives the king back. Now comes the famous 22.Rxe7+!!. White's rook on c1, queen on g4 and rook on e7 are all attacked, but Black can take none of them without being mated or losing his queen. The rook checked again and again on the seventh rank (Rf7+, Rg7+, Rxh7+), and von Bardeleben left the tournament hall instead of resigning. Steinitz then showed a forced mate.

What made it work: the initiative was built on a real weakness (the king in the centre and the light-square holes). A pawn sacrifice that opens lines towards such a king is often worth much more than a pawn. Stockfish rates 17.d5 at about +1.9; the quiet moves are only about +0.6.

Remember:
- A pawn sacrifice that opens lines can be the strongest move
- Put pieces on the holes your opponent created
- Check whether the opponent can really take your pieces before assuming they hang
- Initiative needs a target: usually the king

**Part 4: Sacrificing for compensation**

- Board: `r2qr1k1/5ppp/p4n2/1pbP1bB1/1n6/N1N2B2/PP1Q1PPP/3R1RK1 b - - 1 16`  (Black to move)
- Source: Anatoly Karpov vs Garry Kasparov, World Championship, Moscow, game 16, 1985; position before 16...
- Moves to show (SAN): 16...Nd3 17.Nab1 h6 18.Bh4 b4 19.Na4 Bd6
- Board caption: Karpov vs Kasparov, World Championship Moscow 1985, game 16. Black is a pawn down after the gambit 8...d5. Black to play.

Rudolf Spielmann (The Art of Sacrifice in Chess, 1935) divided sacrifices into two groups. A sham sacrifice gets the material back by force, usually within a few moves: it is really a combination. A real sacrifice gives material for something you cannot count: time, space, activity, a weak king, a bind. For a real sacrifice you cannot calculate to the end; you must evaluate.

Kasparov sacrificed a pawn in the opening (8...d5) to get rapid development. Here he plants a knight on d3. Look how it cuts White's position in two: it attacks b2 and f2, blocks the d-file and stops White's rooks from coordinating. The white knights on a3 and c3 are clumsy. Later Kasparov added ...b4 to push the c3-knight to a4, the edge of the board. White still had the extra pawn, but his pieces could barely move, and Kasparov won.

Engines rate the gambit as slightly better for White, so it is not a forced win. It is a practical decision: Kasparov accepted a small objective risk for a position that is very hard for a human to play as White. That is how strong players think about sacrifices.

Types of real sacrifice: (1) for development (gambits); (2) to keep the enemy king in the centre; (3) to open lines towards a castled king; (4) the positional exchange sacrifice (Petrosian's speciality: a rook for a minor piece to get a dominant knight or to destroy the opponent's structure); (5) to create a passed pawn or a blockade square.

Remember:
- Sham sacrifice: material comes back by force. Real sacrifice: you must evaluate
- Compensation must be concrete: time, a weak king, a dominant piece, a bind
- Lasting compensation (an outpost, a weak king) is better than temporary
- After a sacrifice, keep playing actively: passive play gives the material back

**Part 5: Unbalanced positions**

- Board: `r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17`  (Black to move)
- Source: Donald Byrne vs Robert Fischer, Rosenwald Memorial, New York ('Game of the Century'), 1956; position before 17...
- Moves to show (SAN): 17...Be6 18.Bxb6 Bxc4+ 19.Kg1 Ne2+ 20.Kf1 Nxd4+ 21.Kg1 Ne2+ 22.Kf1 Nc3+ 23.Kg1 axb6 24.Qb4 Ra4 25.Qxb6 Nxd1
- Board caption: Donald Byrne vs Bobby Fischer, New York 1956 ('the Game of the Century'). Black to play.

An unbalanced position is one where the two sides have different kinds of advantages: different material (queen against pieces, rook against two minors), opposite-side castling, or opposite pawn majorities. Unbalanced positions are where stronger players win most of their games, because accurate judgement matters more than solid moves.

13-year-old Fischer let his queen be taken with 17...Be6!!. In return he got a windmill of knight checks (Ne2+, Nxd4+, Ne2+, Nc3+) that collected pieces and pawns. After 25...Nxd1 Black had two rooks, two bishops and a knight against White's queen, rook and knight. The engine rates this as winning for Black (about -6 for White). The black pieces work together; the white queen is alone and the white king is stuck on g1 with the h1-rook shut in.

Guidelines for material imbalances (Larry Kaufman's study 'The Evaluation of Material Imbalances', 1999, and long practice): a queen is about equal to two rooks, but the rooks are better when they cooperate and the queen is better when the enemy king is exposed. Two minor pieces are usually better than a rook and a pawn in the middlegame; in the endgame the rook gains value. Three minor pieces usually beat a queen if they are coordinated. The bishop pair is worth about half a pawn in open positions.

Opposite-side castling is another kind of imbalance: both sides attack, and the race decides. Speed matters more than material: open files towards the enemy king, use pawns as battering rams, and sacrifice to save time (see Larsen vs Spassky in the Examples).

Remember:
- Different advantages on each side = an unbalanced game
- Pieces that cooperate beat a lone queen
- Two minors usually beat rook + pawn in the middlegame
- With opposite castling, count tempi, not pawns

### 2. Examples

Each example is a famous dynamic decision from a real game. The engine score after each solution tells you how the computer judges the decision today.

**Example 1: Kasparov's rook sacrifice**  _(concept: evaluating complex positions / king safety)_

- Source: Garry Kasparov vs Veselin Topalov, Wijk aan Zee (Hoogovens), 1999; position before 24.
- FEN: `b2r3r/k4p1p/p2q1np1/NppP4/3p1Q2/P4PPB/1PP4P/1K1RR3 w - - 1 24`
- Side to move: White
- Solution / moves (SAN): 24.Rxd4 cxd4 25.Re7+ Kb6 26.Qxd4+ Kxa5 27.b4+ Ka4 28.Qc3
- Engine check: Stockfish 16: Rxd4 -0.23; other tries: Nc6+ -0.84, c4 -1.06

Material is level, but the black king is on a7 with few defenders and White's pieces are aimed at it. Quiet moves let Black consolidate with ...Nxd5 and his extra space on the queenside.

24.Rxd4! opens the c- and d-files with a check sequence. The engine says this is White's best move, although Black's best defence (24...Kb6) would have held a balanced game. Topalov took the rook and lost.

Lesson: when the opponent's king is exposed and your own position will get worse with time, look for forcing moves first, even if they cost a rook.

**Example 2: Morphy's knight for time**  _(concept: the initiative (lead in development))_

- Source: Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris Opera (casual game), 1858; position before 10.
- FEN: `rn2kb1r/p3qppp/2p2n2/1p2p1B1/2B1P3/1QN5/PPP2PPP/R3K2R w KQkq - 0 10`
- Side to move: White
- Solution / moves (SAN): 10.Nxb5 cxb5 11.Bxb5+ Nbd7 12.O-O-O
- Engine check: Stockfish 16: Nxb5 +3.82; other tries: Bxf6 +1.33, Be2 +0.28

Black is far behind in development and the king is in the centre. 10.Nxb5! gives a knight for two pawns and opens the a4-e8 diagonal and the d-file.

The engine prefers 10.Nxb5 (+3.2) to the quieter 10.Bxf6 (+1.2). After 12.O-O-O White's rook joins with tempo on the pinned knight on d7.

Lesson: when your lead in development is large and the enemy king is in the centre, open lines at once.

**Example 3: Steinitz's pawn break**  _(concept: the initiative (opening lines))_

- Source: Wilhelm Steinitz vs Curt von Bardeleben, Hastings, 1895; position before 17.
- FEN: `r3k2r/pp1qn1pp/2p2p2/8/3P4/5N2/PP2QPPP/2R1R1K1 w kq - 0 17`
- Side to move: White
- Solution / moves (SAN): 17.d5 cxd5 18.Nd4 Kf7 19.Ne6
- Engine check: Stockfish 16: d5 +2.07; other tries: Qc4 +0.58, Nd2 +0.57

17.d5! gives the isolated pawn to open the c-file and to free d4 for the knight, which then jumps to the hole on e6.

The engine rates 17.d5 at about +1.9; normal moves such as Nd2 or Qc4 are only about +0.6.

Lesson: an isolated pawn is often strongest when it is pushed and sacrificed to open lines.

**Example 4: Fischer chooses activity over material**  _(concept: the initiative)_

- Source: Donald Byrne vs Robert Fischer, Rosenwald Memorial, New York ('Game of the Century'), 1956; position before 11...
- FEN: `r2q1rk1/pp2ppbp/1np2np1/2Q3B1/3PP1b1/2N2N2/PP3PPP/3RKB1R b K - 6 11`
- Side to move: Black
- Solution / moves (SAN): 11...Na4 12.Qa3 Nxc3 13.bxc3 Nxe4
- Engine check: Stockfish 16: Na4 +2.38; other tries: Re8 +0.37, Bxf3 +0.00

Black's knight jumps to a4 to remove the c3-knight, which guards e4. If 12.Nxa4 Nxe4, the white queen on c5 and the pawn on e7 are attacked and White's king is still in the centre.

The engine gives 11...Na4 about +1.6 for Black; quiet moves like ...h6 are equal. After 13...Nxe4 Black had won a central pawn and opened the e-file against the uncastled white king.

Lesson: when the opponent's king has not castled, look for moves that open the centre, even if your pieces look loose.

**Example 5: Botvinnik creates a monster pawn**  _(concept: dynamic play (initiative in the centre))_

- Source: Mikhail Botvinnik vs José Raúl Capablanca, AVRO, Netherlands, 1938; position before 24.
- FEN: `r3r1k1/p6p/1p3np1/3p4/q1pP1P2/1nP3N1/1B3QPP/4RRK1 w - - 0 24`
- Side to move: White
- Solution / moves (SAN): 24.f5 Rxe1 25.Rxe1 Re8 26.Re6 Rxe6 27.fxe6
- Engine check: Stockfish 16: f5 +2.24; other tries: h3 +0.27, Re5 -0.64

Black has won a pawn on the queenside, but his queen and knight are far away. 24.f5! pushes against the black king and prepares to get a passed pawn on e6.

After 27.fxe6 the pawn on e6 is protected by nothing but is very hard to stop, and the black king's cover is weakened. The engine gives +1.9 against +0.4 for the next move.

Lesson: when the opponent's pieces are away from the king, act in the centre or on the kingside before they return.

**Example 6: Fischer's exchange sacrifice**  _(concept: sacrificing for compensation (exchange sacrifice))_

- Source: Robert Fischer vs Boris Spassky, World Championship, Reykjavik, game 6, 1972; position before 38.
- FEN: `4q2k/2r1r1p1/4Pn1p/p1p2R2/P2pQ2P/1P1B1R2/6P1/6K1 w - - 9 38`
- Side to move: White
- Solution / moves (SAN): 38.Rxf6 gxf6 39.Rxf6 Kg8 40.Bc4 Kh8 41.Qf4
- Engine check: Stockfish 16: Rxf6 +7.21; other tries: Qe5 +5.94, Qf4 +5.39

38.Rxf6! gives a rook for the knight that defends the black king. After 39.Rxf6 the h6-pawn and the long light diagonal are weak, and the e6-pawn is supported by the bishop.

The engine likes 38.Rxf6 best (+6.6), but 38.Qe5 and 38.Qf4 also win (+5.5). This is typical: in a dominating position several moves win, and the strongest players choose the one that removes the key defender.

Lesson: an exchange sacrifice is good when it removes the opponent's most important defender. Count the defenders, not only the material.

**Example 7: Kasparov's octopus knight**  _(concept: sacrificing for compensation (positional gambit))_

- Source: Anatoly Karpov vs Garry Kasparov, World Championship, Moscow, game 16, 1985; position before 16...
- FEN: `r2qr1k1/5ppp/p4n2/1pbP1bB1/1n6/N1N2B2/PP1Q1PPP/3R1RK1 b - - 1 16`
- Side to move: Black
- Solution / moves (SAN): 16...Nd3 17.Nab1 h6 18.Bh4 b4 19.Na4
- Engine check: Stockfish 16: Nd3 +0.33; other tries: Qd6 +0.51, h6 +0.35

Black is a pawn down. 16...Nd3 puts the knight on a square from which it can never be driven away by a pawn. It hits b2 and f2 and splits White's position.

The engine rates 16...Nd3 at about +0.3 for White (Black's compensation is enough to keep the game balanced), and 16...Qd6 is a little better. But the practical effect was huge: White's knights went to b1 and a4, the two worst squares on the board.

Lesson: compensation is often a single piece that the opponent can never remove. Petrosian and Kasparov both called such a piece worth more than a pawn.

**Example 8: The Game of the Century: queen for pieces**  _(concept: unbalanced positions)_

- Source: Donald Byrne vs Robert Fischer, Rosenwald Memorial, New York ('Game of the Century'), 1956; position before 17...
- FEN: `r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17`
- Side to move: Black
- Solution / moves (SAN): 17...Be6 18.Bxb6 Bxc4+ 19.Kg1 Ne2+ 20.Kf1 Nxd4+ 21.Kg1 Ne2+ 22.Kf1 Nc3+ 23.Kg1 axb6
- Engine check: Stockfish 16: Be6 +2.39; other tries: Nb5 -0.93, Nb1 -1.48

Black's queen is attacked by the bishop on c5. Instead of moving it, Fischer played 17...Be6!!, attacking the white bishop on c4 and preparing the windmill of discovered checks.

After 23...axb6 Black has a rook, two bishops and a knight for the queen, and soon wins more material. The engine rates 17...Be6 at about +2.3 for Black; the next best move (17...Nb5) is about -1.2.

Lesson: in an unbalanced position, count what the pieces do, not their points. Here the queen alone could not stop the coordinated black pieces.

**Example 9: Opposite-side castling race**  _(concept: unbalanced positions (opposite castling))_

- Source: Bent Larsen vs Boris Spassky, USSR vs Rest of the World, Belgrade, 1970; position before 12...
- FEN: `2kr3r/ppp1qpp1/2p5/2b2b1p/2P1pPn1/1P2P1PP/PBQPB3/RN2K2R b KQ - 0 12`
- Side to move: Black
- Solution / moves (SAN): 12...h4 13.hxg4 hxg3 14.Rg1 Rh1 15.Rxh1 g2
- Engine check: Stockfish 16: h4 +4.92; other tries: Nxe3 +2.37, Nf6 +0.94

The kings have castled on opposite sides, so speed is everything. Spassky gives the knight on g4 to open the h-file at once: 12...h4! 13.hxg4 hxg3.

The engine rates 12...h4 at about +4 for Black, ahead of the knight retreat or ...Nxe3. In the game Black continued 14...Rh1!! 15.Rxh1 g2 and the pawn queened with check (17...gxf1=Q+). The engine notes that 14...Bxe3 was even stronger than 14...Rh1.

Lesson: in a race with opposite castling, a piece sacrificed to open a file towards the king is often worth less than one tempo.

### 3. Notes

#### 1. Evaluating complex positions
Method (based on Silman, How to Reassess Your Chess; Kotov, Think Like a Grandmaster; Dvoretsky, Secrets of Chess Training):
1. Check forcing moves first: checks, captures and threats for both sides. If something tactical works, the evaluation is decided by calculation.
2. If nothing is forcing, list the imbalances: material; pawn structure; minor pieces (bishop pair, good or bad bishop, outposts); space; development; open files and the seventh rank; king safety; initiative.
3. Sort them into static (lasting) and dynamic (temporary). Ask which side benefits from time.
4. Choose a plan that uses your factors and neutralises the opponent's.
5. Candidate moves: list 2 to 4 serious moves. Calculate each once, to a quiet position, and evaluate the end positions with the same list of imbalances.

Rules of thumb that strong coaches teach:
- King safety comes first. An unsafe king can cancel any material advantage.
- A lead of three tempi in development in an open position is usually worth a pawn.
- Activity matters more in open positions; structure matters more in closed positions.
- "When you see a good move, look for a better one" (often attributed to Emanuel Lasker).
- The side with the dynamic advantage must hurry. The side with the static advantage must slow the game down, trade attacking pieces and neutralise the initiative.

Typical mistakes:
- Counting material only.
- Calculating one line very deeply and missing a simpler candidate.
- Changing the evaluation after every move ("flip-flopping"). Make an evaluation and a plan, and change them only when something concrete changes.
- Using a computer evaluation without understanding why. Engines show that famous sacrifices (Kasparov's 24.Rxd4, Anderssen's 'Immortal Game' 17.Nd5 and 18.Bd6) were not always objectively best, but practical decisions must be judged by what a human defender can find.

#### 2. The initiative
Definition: the ability to make threats that force the opponent to react. It is a dynamic advantage: if you stop making threats, it disappears.

How to gain it: a lead in development, a weak enemy king, an open file, a pawn break with tempo, a sacrifice that opens lines.

How to keep it (coaching rules):
- Prefer moves with tempo: checks, attacks on pieces, threats of mate.
- Bring the next piece in: the attack usually fails if only two pieces take part. Vukovic (The Art of Attack in Chess) stresses counting attackers against defenders near the king.
- Do not cash in too early. Winning a pawn while giving the opponent one free move often lets him consolidate.
- Convert at the right moment: when the threats end, change the initiative into a lasting advantage (material, a better ending, a weak pawn).

How to defend against it:
- Return material to stop the attack (a counter-sacrifice).
- Trade the attacker's most dangerous piece.
- Look for counter-threats; even one tempo can break the chain.
- Bring the king to safety first, even if it costs a pawn.

Recommended study game named on the current site: the initiative games of Rashid Nezhmetdinov (for example his games from 1958), which show sacrifices made purely for time. We did not include a position from them here because we could not verify the game scores with a database for this document.

#### 3. Sacrificing for compensation
Spielmann's classification (The Art of Sacrifice in Chess): sham sacrifices (material returns by force) versus real sacrifices (compensation is positional or dynamic). Spielmann's own list of real sacrifices includes development sacrifices, obstruction sacrifices, line-opening and king-hunt sacrifices.

Checklist before a real sacrifice:
1. What exactly do I get? Name it: time, open lines to the king, a dominant piece, a passed pawn, a bind.
2. Is the compensation lasting or temporary? Temporary compensation must be used quickly.
3. Can the opponent give material back to stop the attack?
4. What happens if the attack fails? Is the ending lost?
5. Practical factors: clock, the opponent's style, the tournament situation.

Types with famous examples:
- Gambit for development: Morphy vs Duke Karl and Count Isouard 1858; Kasparov's 8...d5 in game 16 of the 1985 World Championship.
- Exchange sacrifice: Petrosian made it famous (a rook for a minor piece to get an outpost or destroy the pawn structure). Fischer vs Spassky 1972 game 6, 38.Rxf6, removed the key defender.
- King-hunt: Kasparov vs Topalov 1999.
- Deflection sacrifice: Botvinnik vs Capablanca, AVRO 1938, 30.Ba3!! (the bishop deflects the queen from the defence of the king).
- Queen sacrifice for pieces: Byrne vs Fischer 1956; Rotlewi vs Rubinstein 1907.

Typical mistakes: sacrificing because a move "looks brilliant" without a concrete aim; playing passively after a sacrifice; ignoring the opponent's chance to give back material.

#### 4. Unbalanced positions
Kinds of imbalance:
- Material: queen against two rooks; queen against three minor pieces; rook against two minors; rook against minor piece and pawns; the bishop pair.
- Opposite-side castling: both sides attack; speed decides.
- Opposite pawn majorities: one side has a queenside majority, the other a central or kingside majority.
- Different pawn structures: an isolated pawn against a solid structure, hanging pawns.

Material guidelines (from Kaufman's 1999 study of master games and standard coaching values):
- Bishop and knight are about equal (about 3.25 pawns each); the bishop pair adds about half a pawn.
- Rook = about 5; queen = about 9.5 to 10.
- Two minors versus rook and pawn: the minors are usually better in the middlegame; the rook improves as pieces come off.
- Queen versus two rooks: roughly equal. Rooks are better when they work together and the king is safe; the queen is better with loose pawns and an exposed king.
- Three minors versus queen: the minors are usually better if they are coordinated and there are no loose pieces.

How to play unbalanced positions:
- Know what your imbalance wants. Minor pieces want closed or semi-open positions and outposts; rooks want open files; a queen wants loose enemy pieces and an exposed king.
- In opposite-side castling: open files towards the enemy king, use pawn storms, count tempi; a sacrifice that gains a tempo is often correct (Larsen vs Spassky, Belgrade 1970).
- Do not play "normal" moves. Every move should increase your own imbalance or limit the opponent's.

Coach tips: give the student positions with a material imbalance and ask him to list what each side's pieces want, before any calculation. Then play the position out against him or against an engine from both sides.

### 4. Practice

Graded easy to hard. All positions are from the famous games used in the lesson. Each solution is the move or line played in the game; the engine check shows that the first move is the best move.

**l3m2-P01** (easy) Finish the attack

- FEN: `4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16`
- Side to move: White
- Task: White to play and mate in two.
- Source: Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris Opera (casual game), 1858; position before 16.
- Solution (SAN): 16.Qb8+ Nxb8 17.Rd8#
- Engine check: Stockfish 16: Qb8+ #2; other tries: Qb7 +3.49, Qc3 +3.49
- Explanation: The queen deflects the knight from d7 so the rook can mate on d8, supported by the bishop on g5. Queen sacrifice, forced mate in two.

**l3m2-P02** (easy) Bring in the last piece

- FEN: `4kb1r/p2rqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2K4R w k - 0 14`
- Side to move: White
- Task: White has given up material. Bring the last piece into the attack with tempo.
- Source: Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris Opera (casual game), 1858; position before 14.
- Solution (SAN): 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+
- Engine check: Stockfish 16: Rd1 +6.20; other tries: Qc3 +1.92, Qc4 +1.90
- Explanation: 14.Rd1 attacks the pinned rook on d7 a second time. Black's pieces are all pinned or tied, and the attack ends with 16.Qb8+ and 17.Rd8 mate. Engine: about +6, other moves about +2.

**l3m2-P03** (easy) Open the long diagonal

- FEN: `6k1/1b3ppp/pb2p3/1p2P3/1P2BPnP/P1r5/1B1Q3P/R4R1K b - - 0 24`
- Side to move: Black
- Task: Black has sacrificed the queen. Find the check that finishes the attack.
- Source: Georg Rotlewi vs Akiba Rubinstein, Lodz, 1907; position before 24...
- Solution (SAN): 24...Bxe4+ 25.Qg2 Rh3
- Engine check: Stockfish 16: Bxe4+ #5; other tries: Nf2+ -6.19, Bc6 -9.75
- Explanation: The bishop takes on e4 with check on the long diagonal; after 25.Qg2 Rh3 mate on h2 cannot be stopped. The engine shows mate in eight.

**l3m2-P04** (easy) The pawn marches on

- FEN: `2kr4/ppp1qpp1/2p5/2b2b2/2P1pPP1/1P2P1p1/PBQPB3/RN2K2R b Q - 0 15`
- Side to move: Black
- Task: Black has given a rook. Continue the attack.
- Source: Bent Larsen vs Boris Spassky, USSR vs Rest of the World, Belgrade, 1970; position before 15...
- Solution (SAN): 15...g2 16.Rf1 Qh4+ 17.Kd1 gxf1=Q+
- Engine check: Stockfish 16: g2 +5.46; other tries: Bxe3 -3.82, g5 -6.10
- Explanation: The pawn attacks the rook on h1; when the rook escapes, ...Qh4+ and ...gxf1=Q+ win. Larsen resigned. Any other move lets White consolidate.

**l3m2-P05** (easy) Count before you panic

- FEN: `r2qrnk1/ppp1bNp1/7p/2P2b2/3P4/3Q1N2/PPB3PP/5RK1 w - - 1 18`
- Side to move: White
- Task: Black's bishop has just attacked your queen. Find the best reply.
- Source: Boris Spassky vs David Bronstein, USSR Championship, Leningrad, 1960; position before 18.
- Solution (SAN): 18.Qxf5
- Engine check: Stockfish 16: Qxf5 +3.79; other tries: Qc3 -2.54, Nxh6+ -2.64
- Explanation: The bishop on f5 is undefended, so White simply takes it, and the knight on f7 still attacks the black king. Moving the queen away (18.Qc3) would leave White an exchange down with no attack: the engine gives about -2 for that.

**l3m2-P06** (medium) Occupy the hole

- FEN: `r6r/pp1qnkpp/5p2/3p4/3N4/8/PP2QPPP/2R1R1K1 w - - 2 19`
- Side to move: White
- Task: Black's ...f6 left a hole. Put a piece on it.
- Source: Wilhelm Steinitz vs Curt von Bardeleben, Hastings, 1895; position before 19.
- Solution (SAN): 19.Ne6
- Engine check: Stockfish 16: Ne6 +2.83; other tries: Qh5+ +0.13, Rc7 +0.00
- Explanation: The knight on e6 hits c7, d8 and g7, and cannot be attacked by a pawn. White's queen and rooks will join on the light squares. Engine about +2.5; 19.Qh5+ is only about equal.

**l3m2-P07** (medium) Drive the king back

- FEN: `r1r5/pp1qnk1p/4Npp1/3p4/6Q1/8/PP3PPP/2R1R1K1 w - - 0 21`
- Side to move: White
- Task: Find the check that prepares the decisive blow.
- Source: Wilhelm Steinitz vs Curt von Bardeleben, Hastings, 1895; position before 21.
- Solution (SAN): 21.Ng5+ Ke8 22.Rxe7+
- Engine check: Stockfish 16: Ng5+ +5.15; other tries: Rxc8 +0.23, Qh3 +0.01
- Explanation: 21.Ng5+ forces the king back to e8 so that the e7-knight loses its defender. Then 22.Rxe7+!! starts the rook checks on the seventh rank. Engine about +5; 21.Rxc8 is only about equal.

**l3m2-P08** (medium) Take the centre pawn

- FEN: `r2q1rk1/pp2ppbp/2p2np1/6B1/3PP1b1/Q1P2N2/P4PPP/3RKB1R b K - 0 13`
- Side to move: Black
- Task: White's king is still in the centre. Find the move that opens the e-file.
- Source: Donald Byrne vs Robert Fischer, Rosenwald Memorial, New York ('Game of the Century'), 1956; position before 13...
- Solution (SAN): 13...Nxe4
- Engine check: Stockfish 16: Nxe4 +2.14; other tries: Qd6 +0.58, h6 +0.46
- Explanation: The knight takes the e4-pawn. If 14.Bxe7 Qb6, the black pieces are very active and the white king cannot castle easily. Engine about +2.2 for Black, against +0.6 for the next move.

**l3m2-P09** (medium) Keep the pieces coming

- FEN: `r4rk1/pp2Bpbp/1qp3p1/8/2BPn1b1/Q1P2N2/P4PPP/3RK2R b K - 2 15`
- Side to move: Black
- Task: Find the most active move for Black.
- Source: Donald Byrne vs Robert Fischer, Rosenwald Memorial, New York ('Game of the Century'), 1956; position before 15...
- Solution (SAN): 15...Nxc3 16.Bc5 Rfe8+ 17.Kf1
- Engine check: Stockfish 16: Nxc3 +2.28; other tries: Rfe8 +1.36, Bxf3 +1.23
- Explanation: The knight takes the c3-pawn and attacks the rook on d1, and after 16...Rfe8+ the white king must move to f1, giving up castling for good. Engine about +2.2, ahead of 15...Rfe8 (+1.2).

**l3m2-P10** (medium) Deflect the defender

- FEN: `2r1r3/5pk1/6bp/8/Np1qnRP1/1P1Q2P1/6BP/1N1R3K b - - 0 34`
- Side to move: Black
- Task: Black to play and win material.
- Source: Anatoly Karpov vs Garry Kasparov, World Championship, Moscow, game 16, 1985; position before 34...
- Solution (SAN): 34...Nf2+ 35.Rxf2 Bxd3
- Engine check: Stockfish 16: Nf2+ +5.62; other tries: Qxd3 +2.33, Nxg3+ +0.46
- Explanation: The knight checks on f2, and in the game the rook took it. That removes the rook from the defence of the queen on d3, and the bishop on g6 takes it. Engine about +4.9 for Black.

**l3m2-P11** (medium) Destroy the shelter

- FEN: `8/p5kp/1p2Pnp1/3pQ3/2pP4/qnP3N1/6PP/6K1 w - - 0 31`
- Side to move: White
- Task: White has given a bishop. Continue the attack.
- Source: Mikhail Botvinnik vs José Raúl Capablanca, AVRO, Netherlands, 1938; position before 31.
- Solution (SAN): 31.Nh5+ gxh5 32.Qg5+ Kf8 33.Qxf6+ Kg8 34.e7
- Engine check: Stockfish 16: Nh5+ +5.71; other tries: Qc7+ +0.00, Nf1 -1.83
- Explanation: The knight check deflects the g6-pawn. The white queen then takes the knight on f6 and the e-pawn runs to e8. Black has some checks, but the pawn decides. Engine about +5.6; 31.Qc7+ is only equal.

**l3m2-P12** (medium) Discovered check

- FEN: `r3rnk1/ppp1qNp1/7p/2P1b3/3P1Q2/1B6/PP4PP/5RK1 w - - 0 22`
- Side to move: White
- Task: Find the most forcing move.
- Source: Boris Spassky vs David Bronstein, USSR Championship, Leningrad, 1960; position before 22.
- Solution (SAN): 22.Nxe5+ Kh7 23.Qe4+
- Engine check: Stockfish 16: Nxe5+ +5.74; other tries: dxe5 +2.97, Qg4 +1.32
- Explanation: The knight takes the bishop on e5 with a discovered check from the bishop on b3. White wins a piece and the attack goes on. Engine about +5.2; 22.dxe5 is about +2.9.

**l3m2-P13** (hard) The passed pawn as an attacker

- FEN: `3q3k/1r2r1pn/7p/p1p1PR2/2Bp3P/1P4Q1/P5P1/5RK1 w - - 1 31`
- Side to move: White
- Task: White to play. Find the move that cramps Black for the rest of the game.
- Source: Robert Fischer vs Boris Spassky, World Championship, Reykjavik, game 6, 1972; position before 31.
- Solution (SAN): 31.e6
- Engine check: Stockfish 16: e6 +4.17; other tries: Qg6 +3.34, R1f4 +3.17
- Explanation: The pawn on e6 is protected by the bishop on c4, frees e5 for the queen, cuts the black rooks off from the kingside and keeps the h7-knight out of play. Engine about +4.1, ahead of 31.Qg6 (+3.4).

**l3m2-P14** (hard) Rubinstein's second blow

- FEN: `3r2k1/1b3ppp/pb2p3/1p2P3/1P2BPnP/P1r5/1B2Q2P/R4R1K b - - 0 23`
- Side to move: Black
- Task: Black has given the queen. Find the quiet move that wins.
- Source: Georg Rotlewi vs Akiba Rubinstein, Lodz, 1907; position before 23...
- Solution (SAN): 23...Rd2 24.Qxd2 Bxe4+ 25.Qg2 Rh3
- Engine check: Stockfish 16: Rd2 #8; other tries: Re3 +0.18, Bxe4+ -2.79
- Explanation: 23...Rd2!! attacks the queen and deflects it from the defence of the bishop on e4 and the long diagonal. Whatever White does, the black bishops and rooks mate on h2 or g2. The engine shows mate in nine; every other move throws away the win.

**l3m2-P15** (hard) Kasparov's last trick

- FEN: `3r3r/1R3p1p/6p1/1p6/2q5/5PPB/1Q5P/1K1k4 w - - 4 36`
- Side to move: White
- Task: The black king is on d1. Find the only move that keeps White winning.
- Source: Garry Kasparov vs Veselin Topalov, Wijk aan Zee (Hoogovens), 1999; position before 36.
- Solution (SAN): 36.Bf1 Rd2 37.Rd7 Rxd7 38.Bxc4 bxc4 39.Qxh8
- Engine check: Stockfish 16: Bf1 +3.28; other tries: Bc8 -7.34, Qa3 -7.91
- Explanation: 36.Bf1! attacks the black queen. After 36...Rd2 37.Rd7!! the rook deflects Black's rook; 38.Bxc4 and 39.Qxh8 win material. Engine about +2.7; every other move loses (about -7.7).

### 5. Checkpoint (test)

These questions test judgement, not memory. Each section has three multiple-choice questions and two positions from real games.

#### Checkpoint section: Evaluating complex positions

**Q1 (multiple choice).** Your advantage is a lead of three tempi in development in an open position, but you are a pawn down. Your opponent's king is still in the centre. Which plan is usually correct?
- A) Win back the pawn first, then attack
- B) Open lines quickly, even at the cost of more material, before he castles
- C) Trade queens to reduce his attacking chances
- D) Close the centre and play on the queenside
- Correct: B
- Why: A lead in development is a dynamic advantage that disappears once the opponent castles and develops. It must be used at once by opening lines. Winning the pawn back usually costs the time you need.

**Q2 (multiple choice).** Which of these is a static (lasting) advantage?
- A) An isolated pawn in the opponent's camp
- B) Better development
- C) Your opponent's king is in the centre
- D) You have the initiative
- Correct: A
- Why: A weak pawn stays weak for the rest of the game. Development, a king in the centre and the initiative can all disappear in a few moves.

**Q3 (multiple choice).** In Kasparov vs Topalov 1999, Stockfish shows Black could have defended after 24.Rxd4. Why is 24.Rxd4 still considered a great move?
- A) It was objectively winning
- B) It was White's best move, and the position after it was very hard for a human to defend
- C) It won material by force
- D) It forced a draw
- Correct: B
- Why: Every quiet move was worse for White according to the engine. Rxd4 used the dynamic factor (the exposed king) and set problems that Topalov could not solve at the board. Practical evaluation matters.

**Q4 (position).** White has just sacrificed a rook. Find the only move that keeps the attack going.
- FEN: `b2r3r/k4p1p/p2q1np1/Np1P4/3p1Q2/P4PPB/1PP4P/1K2R3 w - - 0 25`
- Side to move: White
- Source: Garry Kasparov vs Veselin Topalov, Wijk aan Zee (Hoogovens), 1999; position before 25.
- Answer (SAN): 25.Re7+ Kb6 26.Qxd4+
- Engine check: Stockfish 16: Re7+ +0.78; other tries: Qxd4+ -2.12, Nc6+ -5.26
- Explanation: The check drives the king forward; 26.Qxd4+ follows with tempo. The engine gives about +0.7; the natural 25.Qxd4+ allows ...Qb6 and Black is better (about -2.3).

**Q5 (position).** Black's pawn on e2 is about to promote with check on f1. What should White do?
- FEN: `r1bqrnk1/ppp1bpp1/3N3p/2P5/3P4/3Q1N2/PPB1p1PP/R4RK1 w - - 2 16`
- Side to move: White
- Source: Boris Spassky vs David Bronstein, USSR Championship, Leningrad, 1960; position before 16.
- Answer (SAN): 16.Nxf7 exf1=Q+ 17.Rxf1
- Engine check: Stockfish 16: Nxf7 +2.18; other tries: Nxe8 -4.25, Ne4 -4.99
- Explanation: Spassky ignores the pawn and takes on f7, attacking the queen on d8 and opening the f-file towards the king. After 17.Rxf1 White is down material but all his pieces attack. Engine about +2.0; moves like 16.Nxe8 lose (about -4).

#### Checkpoint section: The initiative

**Q6 (multiple choice).** You have a strong initiative. You can win a pawn, but it gives your opponent one quiet move to castle. What is usually right?
- A) Take the pawn: material is material
- B) Offer a draw
- C) Retreat your pieces to safety
- D) Keep making threats and only take material when it does not cost the initiative
- Correct: D
- Why: The initiative is worth more than a pawn while it lasts. Giving the opponent one free move to castle or trade often ends the attack.

**Q7 (multiple choice).** Before attacking the king, what does Vukovic's rule (The Art of Attack in Chess) tell you to count?
- A) Only your queen
- B) Only the pawns in front of the king
- C) The number of your pieces that can join the attack quickly compared with the defenders near the king
- D) Your king
- Correct: C
- Why: An attack with two pieces against three defenders usually fails. Bring more pieces before the decisive blow, as Morphy did with 12.O-O-O and 14.Rd1.

**Q8 (multiple choice).** Your opponent has the initiative against your king. Which defence is often best?
- A) Grab more material
- B) Give back material to stop the attack or trade his most dangerous attacker
- C) Push pawns in front of your king
- D) Move your queen far away
- Correct: B
- Why: Returning material at the right moment often ends the initiative and leaves a playable or even better ending. Trading the key attacker has the same effect.

**Q9 (position).** White to play. Increase the pressure on the light squares and the king.
- FEN: `r1r5/pp1qnkpp/4Np2/3p4/8/8/PP2QPPP/2R1R1K1 w - - 4 20`
- Side to move: White
- Source: Wilhelm Steinitz vs Curt von Bardeleben, Hastings, 1895; position before 20.
- Answer (SAN): 20.Qg4 g6 21.Ng5+
- Engine check: Stockfish 16: Qg4 +5.15; other tries: Nc5 +1.52, Rxc8 +0.24
- Explanation: The queen threatens Qxg7+ and forces ...g6, weakening the king even more. Then 21.Ng5+ drives the king back. Engine about +4.9; 20.Nc5 is only about +1.

**Q10 (position).** White to play. Keep the initiative going.
- FEN: `3rkb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 3 13`
- Side to move: White
- Source: Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris Opera (casual game), 1858; position before 13.
- Answer (SAN): 13.Rxd7 Rxd7 14.Rd1
- Engine check: Stockfish 16: Rxd7 +5.92; other tries: Rd5 +4.41, Qa4 +4.03
- Explanation: 13.Rxd7! gives the exchange to remove a defender and keep everything pinned; 14.Rd1 attacks the pinned rook again. Engine about +5.8, ahead of 13.Rd5 (+4.3).

#### Checkpoint section: Sacrificing for compensation

**Q11 (multiple choice).** Spielmann divided sacrifices into two groups. What is a 'sham' sacrifice?
- A) A sacrifice that loses
- B) A sacrifice made only in the opening
- C) A sacrifice that gets the material back by force within a few moves
- D) A sacrifice made to stalemate
- Correct: C
- Why: A sham sacrifice is really a combination: you can calculate that the material returns. A real sacrifice gives lasting or dynamic compensation that you must evaluate.

**Q12 (multiple choice).** When is a positional exchange sacrifice (rook for a minor piece) most likely to be good?
- A) When you are already winning on material
- B) When the position is open and the opponent's rooks are active
- C) Never, a rook is always worth more
- D) When it removes the opponent's key defender or gives you a dominant piece and weak enemy pawns
- Correct: D
- Why: Petrosian and Fischer used it to destroy a defensive structure or get a piece that the opponent cannot challenge. In open positions with active enemy rooks it is usually bad.

**Q13 (multiple choice).** You are thinking of a real sacrifice but cannot calculate to the end. Which question matters most?
- A) Is the move beautiful?
- B) Will the engine like it?
- C) Is the compensation concrete and lasting, and can the opponent give material back to stop it?
- D) Is it the first move you saw?
- Correct: C
- Why: Name the compensation (time, a weak king, a dominant piece) and check whether the opponent has a counter-sacrifice. If you cannot name it, do not sacrifice.

**Q14 (position).** White to play. Black's queen defends the king's dark squares. Deflect it.
- FEN: `8/p3q1kp/1p2Pnp1/3pQ3/2pP4/1nP3N1/1B4PP/6K1 w - - 5 30`
- Side to move: White
- Source: Mikhail Botvinnik vs José Raúl Capablanca, AVRO, Netherlands, 1938; position before 30.
- Answer (SAN): 30.Ba3 Qxa3 31.Nh5+ gxh5 32.Qg5+
- Engine check: Stockfish 16: Ba3 +5.49; other tries: h4 +2.30, h3 +1.06
- Explanation: 30.Ba3!! offers the bishop to pull the queen away from e7. After 30...Qxa3 31.Nh5+! the knight sacrifice opens the king and the e-pawn runs through. Engine about +4.8, against +2.5 for 30.h4.

**Q15 (position).** Black has given a knight. Continue the attack.
- FEN: `2kr3r/ppp1qpp1/2p5/2b2b2/2P1pPPp/1P2P1P1/PBQPB3/RN2K2R b KQ - 0 13`
- Side to move: Black
- Source: Bent Larsen vs Boris Spassky, USSR vs Rest of the World, Belgrade, 1970; position before 13...
- Answer (SAN): 13...hxg3 14.Rg1 Rh1
- Engine check: Stockfish 16: hxg3 +6.32; other tries: Bxe3 +0.06, Bg6 -2.46
- Explanation: 13...hxg3! opens the h-file and creates a passed pawn on g3 that heads for g2. After 14.Rg1 Rh1 15.Rxh1 g2 the pawn wins. Engine about +5.1 for Black; 13...Bxe3 is only equal.

#### Checkpoint section: Unbalanced positions

**Q16 (multiple choice).** Which material balance usually favours the side with the pieces in the middlegame?
- A) Rook and pawn against bishop and knight
- B) Bishop and knight against rook and pawn
- C) Queen against two rooks with a safe king
- D) Two pawns against a minor piece
- Correct: B
- Why: Two minor pieces are usually better than rook and pawn while many pieces are on the board. The rook gains strength in the endgame.

**Q17 (multiple choice).** Both sides have castled on opposite wings. What matters most?
- A) The extra pawn
- B) Speed: opening files towards the enemy king
- C) Keeping all pawns safe
- D) Trading queens
- Correct: B
- Why: In a race the side that opens lines first usually wins. Pawn storms and sacrifices that save a tempo are normal (Larsen vs Spassky 1970).

**Q18 (multiple choice).** Black has two rooks, two bishops and a knight; White has queen, rook and knight; the white king is boxed in on g1 with the h1-rook shut in (Byrne vs Fischer after 25...Nxd1). Who is better?
- FEN: `4r1k1/1p3pbp/1Qp3p1/8/r1b5/5N2/P4PPP/3n2KR w - - 0 26` (White to move); source: Donald Byrne vs Robert Fischer, Rosenwald Memorial, New York ('Game of the Century'), 1956; position before 26.
- A) White, because the queen is the strongest piece
- B) Equal
- C) Black clearly, because his pieces cooperate and White's queen is alone
- D) White, because Black's pawns are weak
- Correct: C
- Why: Stockfish rates this position at about -6 for White. Count what pieces do: Black's rooks and minor pieces work together and White's king and rook are stuck.

**Q19 (position).** Black to play. The two black bishops aim at the white king. Find Rubinstein's queen sacrifice.
- FEN: `2rr2k1/1b3ppp/pb2p3/1p2P3/1P2BPnq/P1N3P1/1B2Q2P/R4R1K b - - 0 22`
- Side to move: Black
- Source: Georg Rotlewi vs Akiba Rubinstein, Lodz, 1907; position before 22...
- Answer (SAN): 22...Rxc3 23.gxh4 Rd2
- Engine check: Stockfish 16: Rxc3 +7.33; other tries: Qe7 +3.26, Bxe4+ +1.00
- Explanation: 22...Rxc3!! removes the knight that defends e4 and ignores the attack on the queen. After 23.gxh4 Rd2!! the bishops and rooks mate. Engine about +6.5 for Black, much better than 22...Qe7 (+3.4).

**Q20 (position).** Black's queen is attacked. Find the move that turns the game into a winning imbalance.
- FEN: `r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17`
- Side to move: Black
- Source: Donald Byrne vs Robert Fischer, Rosenwald Memorial, New York ('Game of the Century'), 1956; position before 17...
- Answer (SAN): 17...Be6 18.Bxb6 Bxc4+
- Engine check: Stockfish 16: Be6 +2.47; other tries: Nb5 -1.16, Nb1 -1.46
- Explanation: Fischer leaves the queen and attacks the bishop on c4 with discovered-check ideas. After 18.Bxb6 Bxc4+ the knight windmill wins back lots of material. Engine about +2.3; the next best move, 17...Nb5, is about -1.2.

**Pass mark:** 15 of 20 correct (75%).


---

## Topic: Endgame Mastery  (Level 3 Advanced, site id l3m3)

Topic goal: the student learns the endgame positions and principles that decide most practical games at 1400 to 1900: complex rook endgames, knight endgames, bishop endgames, fortresses, opposite-coloured bishops and zugzwang. Theory positions (Lucena, Philidor, Vancura and others) are standard and are given with their original authors. All other positions are from real games or were built for this lesson and checked with Stockfish 16.

Main books behind this topic: Mark Dvoretsky, Dvoretsky's Endgame Manual; Jesús de la Villa, 100 Endgames You Must Know; Karsten Müller and Frank Lamprecht, Fundamental Chess Endings; Mikhail Shereshevsky, Endgame Strategy; José Raúl Capablanca, Chess Fundamentals.

### 1. Lesson

**Part 1: Rook endgames I: the two positions you must know**

- Board: `3K4/3P2k1/8/8/8/8/4r3/5R2 w - - 0 1`  (White to move)
- Source: Lucena position (first published by Alessandro Salvio, 1634; named after Luis Ramírez de Lucena)
- Moves to show (SAN): 1.Rf4 Rd2 2.Ke7 Re2+ 3.Kd6 Rd2+ 4.Ke6 Re2+ 5.Kd5 Rd2+ 6.Rd4
- Board caption: Lucena position. White wins by 'building a bridge' with the rook on the fourth rank.

About half of all endgames that reach the board contain rooks. Savielly Tartakower joked that 'all rook endings are drawn', and in practice many are, because the defender has resources. To play them well you need two base positions: Lucena (how the stronger side wins) and Philidor (how the weaker side draws). Almost every other rook ending is judged by asking 'Can I reach Lucena?' or 'Can I reach Philidor?'

Lucena: the white pawn is on the seventh rank, the white king is in front of it, and the black king is cut off by at least one file. White cannot simply walk the king out because the black rook checks from behind. The winning method is 1.Rf4! (the rook goes to the fourth rank), then the king steps out, and when the checks come, the rook blocks on d4. That shield is the 'bridge'. After 6.Rd4 the checks are over and the pawn queens.

Philidor: the defender's king is in front of the pawn and his rook stands on the third rank from his side (the sixth rank for Black). While the pawn is on the fifth rank, the white king cannot come to the sixth rank because the rook checks it. When the pawn advances to the sixth rank, the rook goes to the first rank and checks the king from behind, because the king no longer has a pawn to hide behind. Same idea with the colours reversed.

Two more defensive ideas to learn by heart: the Vancura position (against an a-pawn with the attacking rook in front of it, the defending rook attacks the pawn sideways from the f-file, for example ...Rf6) and the short-side rule (the defending king should go to the side of the pawn with fewer files, and the rook to the long side, so it has room to check from far away).

Remember:
- Lucena: cut-off king + pawn on the 7th = build a bridge with the rook on the 4th rank
- Philidor: rook on the 3rd rank, then check from behind when the pawn advances
- Vancura: attack the a-pawn sideways from the f-file
- King to the short side, rook to the long side

**Part 2: Rook endgames II: activity beats material**

- Board: `5k2/p1p4R/1pr5/3p1pP1/P2P1P2/2P2K2/8/8 w - - 0 35`  (White to move)
- Source: José Raúl Capablanca vs Savielly Tartakower, New York, 1924; position before 35.
- Moves to show (SAN): 35.Kg3 Rxc3+ 36.Kh4 Rf3 37.g6 Rxf4+ 38.Kg5 Re4 39.Kf6
- Board caption: Capablanca vs Tartakower, New York 1924. White to play; Capablanca gives two pawns to activate his king.

The most important rule of rook endgames: the active side usually wins, even a pawn or two down. An active rook attacks pawns or cuts off the king; a passive rook only defends. The same is true of kings.

Here material is level, and White's rook is already on the seventh rank. Capablanca played 35.Kg3!, allowing ...Rxc3+, and later 37.g6!, allowing ...Rxf4+. He was two pawns down but his king reached f6, his rook stayed on the seventh rank, and the g-pawn ran forward with mating threats on the back rank. The black king was trapped on g8 and h8. The engine confirms that 35.Kg3 (about +2.2) and 37.g6 (about +4.1) were the only strong moves.

Rules from this ending and from Dvoretsky's Endgame Manual: (1) rooks belong behind passed pawns, your own and the opponent's (Tarrasch's rule); (2) the seventh rank is worth a pawn or more; (3) cut the enemy king off from your passed pawn; (4) when in doubt, activate the king before taking material; (5) the defender should keep the rook active even if it costs a pawn.

Remember:
- An active rook is often worth a pawn
- Rooks belong behind passed pawns
- Cut the enemy king off along a file or rank
- Use the king actively, even if it costs pawns

**Part 3: Knight endgames: pawn endings with knights**

- Board: `8/8/3nk1pp/8/P7/3NK1PP/8/8 w - - 0 1`  (White to move)
- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- Moves to show (SAN): 1.Kd4 Nf5+ 2.Kc5 Kd7 3.g4 Ne7 4.a5
- Board caption: White's outside passed a-pawn decides: the knight is bad at stopping a pawn far away.

Mikhail Botvinnik said that knight endings are really pawn endings. Because knights are short-range pieces, the usual pawn-ending rules apply: an outside passed pawn is decisive, the more active king usually wins, and the side with the extra pawn can often trade knights into a won pawn ending.

The knight is the worst piece against a passed pawn on the far side of the board, and the worst of all against a rook pawn. In the diagram White's a-pawn pulls the black king or knight to the queenside, and then the white king eats the kingside pawns. The engine gives White about +4.6 after the natural 1.Kd4.

Special knight facts: (1) a knight cannot lose a tempo, so knight endings are full of zugzwang; (2) a knight in front of a pawn (or attacking its queening square) can usually stop it with no help from the king, except against a rook pawn on the seventh rank; (3) knight forks decide many races, so always check forks before pushing a passed pawn.

Remember:
- Knight endings follow pawn-ending rules
- An outside passed pawn is decisive
- Knights hate rook pawns
- Look for forks before every pawn push

**Part 4: Bishop endgames: good bishop, bad bishop, wrong bishop**

- Board: `8/4k3/8/7P/2K5/3B4/8/8 b - - 0 1`  (Black to move)
- Source: Wrong-coloured bishop with a rook pawn (standard theory)
- Moves to show (SAN): 1...Kf6 2.h6 Kf7 3.Kc5 Kg8
- Board caption: White is a bishop and a pawn up, but it is a draw: the bishop cannot control h8.

Capablanca's rule (Chess Fundamentals): put your pawns on squares of the opposite colour to your bishop. Then the bishop and pawns control both colours, and the bishop is 'good'. A bishop blocked by its own pawns is 'bad'. In endgames, a bad bishop often loses because the enemy king walks in on the squares the bishop cannot control.

The wrong rook pawn: a bishop and a rook pawn cannot win if the bishop does not control the queening square and the defending king reaches the corner. In the diagram the h8-square is dark and the bishop is light-squared, so 1...Kf6 and ...Kg8 draws. Many players resign such positions too early, or try to win them for hours.

Bishop against knight: the bishop is usually better when there are pawns on both wings and passed pawns, because it moves across the board in one move. The knight is better in closed positions with pawns on one side, and against a bad bishop. Same-coloured bishop endings are decided by king activity and by the bad bishop; opposite-coloured bishop endings are a separate world (Part 5).

Remember:
- Pawns on the opposite colour to your bishop
- Bishop + rook pawn: only the right colour wins
- Bishop beats knight with pawns on both wings
- A bad bishop lets the enemy king walk in

**Part 5: Opposite-coloured bishops and fortresses**

- Board: `8/8/8/4k3/4P3/3K1P2/8/2b2B2 w - - 0 1`  (White to move)
- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- Moves to show (SAN): 1.Bh3 Bh6 2.Bg2 Bg7
- Board caption: White is two pawns up, but Black's king and bishop blockade the dark squares: a draw.

With only opposite-coloured bishops on the board, the defender can often hold even two pawns down. The defending king blocks the pawns on one colour and the bishop controls the squares of the other colour, so the pawns can never advance. Here the king on e5 and the bishop on the c1-h6 diagonal stop both pawns, and the engine shows 0.00.

When does the stronger side win? Usually when it has two passed pawns separated by at least two files (the defending king cannot stop one and the bishop the other), or when it can create a second passed pawn. The classic method: one pawn ties down the bishop, the king supports the other pawn.

A fortress is any position where the stronger side cannot break in, even with much more material. Fortresses from this topic: the Philidor and Vancura rook positions; the wrong-coloured bishop with a rook pawn; rook against bishop with the defending king in the corner that the bishop does not control; queen against rook with the rook protected by a pawn on the second rank (for example rook f6 and pawn g7). When you are losing, always ask: is there a fortress I can reach?

Opposite-coloured bishops are the reverse in the middlegame: the attacker is practically playing with an extra piece, because the defender's bishop cannot defend the squares that the attacker's bishop hits.

Remember:
- Opposite bishops: blockade on one colour, control the other
- Two passed pawns two or more files apart usually win
- When losing, look for a fortress
- In the middlegame, opposite bishops favour the attacker

**Part 6: Zugzwang**

- Board: `6k1/3q2pp/p2bp3/3p1r2/1p1Pp3/3bQ1PP/PP1B1rB1/1N2R1RK b - - 7 25`  (Black to move)
- Source: Friedrich Sämisch vs Aron Nimzowitsch, Copenhagen ('The Immortal Zugzwang Game'), 1923; position before 25...
- Moves to show (SAN): 25...h6
- Board caption: Sämisch vs Nimzowitsch, Copenhagen 1923, the 'Immortal Zugzwang Game'. After 25...h6 White resigned.

Zugzwang is a position where the side to move would rather pass, because every move makes his position worse. It is the main weapon in king-and-pawn endings (opposition, triangulation, outflanking) and decides many knight and bishop endings.

It can happen in the middlegame too. In this game Black has a crushing position but no direct way in. Nimzowitsch played the quiet 25...h6, giving White the move. Every white move loses something: a pawn move loses material or lets the black rooks in, a queen move drops the e1-rook or the bishop, and the knight and rooks cannot move without losing the f2-, g2- or d2-points. Sämisch resigned. The engine agrees that Black is winning by about +4.6 whatever he does, but the waiting move is the most beautiful way.

Opposition is zugzwang with kings: when the kings stand opposite each other with one square between, the side to move must give way. In pawn endings, the attacking king wants to go forward, and the side that 'has the opposition' (not to move) usually wins the race for the key squares. Triangulation is a three-move king manoeuvre that gives the move to the opponent, when one side's king has an extra square and the other does not.

Practical rules: (1) in pawn endings always count whose move it is; (2) keep a spare pawn move (a tempo) in reserve; (3) do not push pawns without a reason, because a pawn move can never be taken back and you may need it later as a waiting move.

Remember:
- Zugzwang: every move makes it worse
- Opposition: the side not to move usually wins the king fight
- Keep spare pawn moves for later
- Triangulation passes the move to the opponent

### 2. Examples

Two or three model positions for each sub-topic. Theory positions are shown with their authors; game positions name the players.

**Example 1: Lucena: build the bridge**  _(concept: complex rook endgames)_

- Source: Lucena position (first published by Alessandro Salvio, 1634; named after Luis Ramírez de Lucena)
- FEN: `3K4/3P2k1/8/8/8/8/4r3/5R2 w - - 0 1`
- Side to move: White
- Solution / moves (SAN): 1.Rf4 Rd2 2.Ke7 Re2+ 3.Kd6 Rd2+ 4.Ke6 Re2+ 5.Kd5 Rd2+ 6.Rd4
- Engine check: Stockfish 16: Rf4 #20; other tries: Rd1 #21, Rf5 #27

The rook goes to the fourth rank so that it can later block the checks on d4. The king walks out towards the rook, and after 6.Rd4 the pawn queens.

The engine also wins with 1.Rd1 or 1.Rf5. The bridge is the method every coach teaches because it always works when the defending king is cut off and the pawn is not a rook pawn.

**Example 2: Philidor: the third-rank defence**  _(concept: complex rook endgames / fortress)_

- Source: Philidor position (François-André Danican Philidor, Analyse du jeu des échecs, 1777)
- FEN: `4k3/7R/1r6/3KP3/8/8/8/8 b - - 0 1`
- Side to move: Black
- Solution / moves (SAN): 1...Rg6 2.e6 Rg1 3.Kd6 Rd1+
- Engine check: Stockfish 16: Rg6 +0.00; other tries: Ra6 +0.00, Rb2 +0.00

Black keeps the rook on the sixth rank, so the white king cannot reach the sixth rank. When White pushes 2.e6, the pawn no longer shields the king, and the rook drops to g1 to check from behind.

Any rook move along the sixth rank holds at first, and the engine gives 0.00. The mistake to avoid is leaving the sixth rank too early, which lets the king come to d6.

**Example 3: Capablanca's active king**  _(concept: complex rook endgames (activity))_

- Source: José Raúl Capablanca vs Savielly Tartakower, New York, 1924; position before 35.
- FEN: `5k2/p1p4R/1pr5/3p1pP1/P2P1P2/2P2K2/8/8 w - - 0 35`
- Side to move: White
- Solution / moves (SAN): 35.Kg3 Rxc3+ 36.Kh4 Rf3 37.g6
- Engine check: Stockfish 16: Kg3 +2.37; other tries: Kg2 +0.13, Rd7 +0.11

White gives the c3-pawn to bring the king to h4, g5 and f6. The rook on h7 and the king will create mating threats against the black king on f8.

The engine rates 35.Kg3 at about +2.2 and the passive moves at about 0.00. This ending is in almost every endgame book as the model of king activity in rook endings.

**Example 4: Two rooks on the seventh**  _(concept: complex rook endgames)_

- Source: Robert Fischer vs Tigran Petrosian, Candidates final, Buenos Aires, game 7, 1971; position before 31.
- FEN: `r4k2/2R5/pn1r2p1/5p2/1P1p1P1p/3B4/P2KR1PP/8 w - - 2 31`
- Side to move: White
- Solution / moves (SAN): 31.Ree7 Nd5 32.Rf7+ Ke8 33.Rb7
- Engine check: Stockfish 16: Ree7 +2.60; other tries: Rh7 +1.71, Re5 +1.62

With both rooks on the seventh rank, White attacks the black pawns and the king at the same time. Black's knight has to defend, so it cannot attack anything.

The engine gives 31.Ree7 about +2.5, ahead of 31.Rh7 (+1.7). Two rooks on the seventh rank are often stronger than an extra pawn.

**Example 5: The outside passed pawn in a knight ending**  _(concept: knight endgames)_

- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- FEN: `8/8/3nk1pp/8/P7/3NK1PP/8/8 w - - 0 1`
- Side to move: White
- Solution / moves (SAN): 1.Kd4 Nf5+ 2.Kc5
- Engine check: Stockfish 16: Kd4 +4.73; other tries: Nf4+ +4.28, g4 +3.56

The white king goes to support the a-pawn. Black must use his king or knight to stop it, and then the white king or knight wins the kingside pawns.

The engine gives about +4.6 for 1.Kd4. 1.Nf4+ and 1.g4 also win; the plan matters, not the exact move.

**Example 6: A knight stops a rook pawn**  _(concept: knight endgames)_

- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- FEN: `8/8/8/8/8/k7/p7/2K1N3 w - - 0 1`
- Side to move: White
- Solution / moves (SAN): 1.Nc2+ Kb3 2.Kd2
- Engine check: Stockfish 16: Nc2+ +0.00; other tries: Kd2 -0.29, Nd3 -35.11

With check, the knight covers a1 and the black king cannot attack it in time. The white king then comes to collect the pawn.

1.Kd2 also draws. Any move that does not control a1 or the c2-square loses to ...a1=Q. With rook pawns the knight must be in time; one move late and it cannot stop the pawn.

**Example 7: Bishop against knight with a passed pawn**  _(concept: bishop endgames)_

- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- FEN: `8/5pk1/6p1/7p/P6P/1n2B1P1/5PK1/8 w - - 0 1`
- Side to move: White
- Solution / moves (SAN): 1.Bb6 Kf6 2.a5
- Engine check: Stockfish 16: Bb6 +5.61; other tries: Kf3 +5.01, Ba7 +4.65

The bishop takes squares from the knight and supports the a-pawn from far away. The knight cannot stop the pawn and defend the kingside at the same time.

The engine gives about +5.4. 1.Kf3 and 1.Ba7 also win. This is why bishops are better than knights when there are passed pawns.

**Example 8: Good knight against bad bishop**  _(concept: bishop endgames (bad bishop))_

- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- FEN: `8/1p3k2/p1p1p3/P1PpP3/1P1P1K2/7b/3N4/8 w - - 0 1`
- Side to move: White
- Solution / moves (SAN): 1.Kg5 Kg7 2.Nb1
- Engine check: Stockfish 16: Kg5 +3.39; other tries: Nb1 +2.13, Kg3 +0.00

All black pawns stand on light squares, the same colour as the bishop. The bishop can attack nothing, and the dark squares (f6, g5, h6) belong to White. The white king walks in via g5 and h6, and the knight heads for c3 and b5 or e2 and f4 to attack the pawns.

The engine gives about +3.9 for 1.Kg5 or 1.Nb1, and much less for passive moves like 1.Ke3.

**Example 9: Two pawns up and still a draw**  _(concept: opposite-coloured bishops)_

- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- FEN: `8/8/8/4k3/4P3/3K1P2/8/2b2B2 w - - 0 1`
- Side to move: White
- Solution / moves (SAN): 1.Bh3 Bh6 2.Bg2 Bg7
- Engine check: Stockfish 16: Bh3 +0.00; other tries: Kc3 +0.00, Kc4 +0.00

The black king blocks e5 and the bishop controls f4. White can never play e4-e5 or f3-f4. The engine shows 0.00 for every move.

Use this picture to recognise a drawn opposite-bishop ending: the defender's king in front of the pawns and the bishop on a long diagonal controlling the squares in front of them.

**Example 10: Separated pawns win**  _(concept: opposite-coloured bishops)_

- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- FEN: `8/8/4k3/1P6/8/3K1P2/8/2b2B2 w - - 0 1`
- Side to move: White
- Solution / moves (SAN): 1.Kd4 Bg5 2.Ke4
- Engine check: Stockfish 16: Kd4 +5.02; other tries: Kc4 +4.73, Ke4 +4.73

The b- and f-pawns are four files apart. The black king must stay near the b-pawn or the bishop must watch it; meanwhile the white king supports the f-pawn. The defence cannot cover both.

The engine gives about +5.2. 1.Ke4 and 1.Kc4 also win.

**Example 11: Queen against rook: the fortress**  _(concept: fortresses)_

- Source: Queen against rook and pawn fortress (standard theory)
- FEN: `8/6pk/5r2/8/8/8/3Q4/4K3 w - - 0 1`
- Side to move: White
- Solution / moves (SAN): 1.Qd3+ Kg8 2.Kd2
- Engine check: Stockfish 16: Qd3+ +0.04; other tries: Qd5 +0.04, Qc2+ +0.04

The rook on f6 is protected by the pawn on g7, and the king guards the pawn. The rook moves between f6 and h6, and the queen cannot break in. The engine gives about 0.00.

This fortress is a key defensive resource: in a lost rook ending, look for a way to reach it with the rook on the third rank protected by a pawn.

**Example 12: The Immortal Zugzwang**  _(concept: zugzwang)_

- Source: Friedrich Sämisch vs Aron Nimzowitsch, Copenhagen ('The Immortal Zugzwang Game'), 1923; position before 25...
- FEN: `6k1/3q2pp/p2bp3/3p1r2/1p1Pp3/3bQ1PP/PP1B1rB1/1N2R1RK b - - 7 25`
- Side to move: Black
- Solution / moves (SAN): 25...h6
- Engine check: Stockfish 16: h6 +4.97; other tries: a5 +4.73, Qf7 +4.59

Black makes a waiting move and White has no safe move left. Every move loses material.

The engine sees Black winning with several moves (about +4.6), but the waiting move shows the idea best: when your opponent's pieces are all tied up, make him move.

### 3. Notes

#### 1. Complex rook endgames
Base positions (learn these until you can play them blindfold):
- Lucena (Salvio, 1634): attacking king in front of a pawn on the 7th rank, defending king cut off. Win by building a bridge (rook to the 4th rank, then block checks). Rook pawn: no Lucena, usually a draw.
- Philidor (1777): defending king in front of the pawn, rook on the 3rd rank from his side; when the pawn advances, check from behind. Draw.
- Vancura (1924): against an a-pawn on the 6th with the attacking rook in front, the defending rook attacks the pawn from the side (from f6 against a6) and the king stays near g7. Draw.
- Saavedra (1895): famous underpromotion c8=R to avoid stalemate tricks.
- Short side rule: the defending king goes to the short side of the pawn, the rook to the long side (for checks from far away).

Principles:
- Activity first: an active rook and king are often worth a pawn (Capablanca vs Tartakower 1924).
- Rooks behind passed pawns (Tarrasch).
- Cut off the enemy king: one file is often enough for a win with a central pawn, two files are better.
- The seventh rank: a rook there attacks pawns and confines the king.
- Pawns on one side, 4 against 3 or 3 against 2 with rooks, are usually drawn with correct defence; pawns on both wings usually win for the extra pawn.
- Typical mistake: rushing the king forward and allowing checks from far away; or putting the rook in front of the passed pawn (passive).

#### 2. Knight endgames
- Botvinnik: knight endgames are pawn endgames. King activity, outside passed pawns and opposition decide.
- The knight is bad against rook pawns and against passers on the far side of the board.
- A knight cannot lose a tempo; zugzwang is common.
- Check forks before pushing passed pawns, and before advancing the king to a square a knight can reach with check.
- Trading knights into a winning pawn ending is the most common winning method.
- Defence: keep the knight close to the passed pawn, in front of it if possible.

#### 3. Bishop endgames
- Capablanca's rule: put your pawns on the opposite colour to your bishop (especially when the opponent has a knight or a bishop of the same colour).
- Bad bishop: blocked by its own pawns; loses when the enemy king can invade on the other colour.
- Wrong rook pawn: bishop + rook pawn draws if the bishop does not control the queening square and the defending king reaches the corner.
- Bishop vs knight: the bishop is usually better with pawns on both wings, passed pawns and open positions; the knight is better in closed positions, with pawns on one side, and against a bad bishop.
- Same-coloured bishop endings: the defending bishop tries to block the pawn on a long diagonal; the attacker drives it away with his own bishop (Centurini's ideas, see Fundamental Chess Endings).

#### 4. Fortresses
- Definition: a position the stronger side cannot break, even with more material.
- Standard fortresses: Philidor; Vancura; wrong-coloured bishop + rook pawn; rook vs bishop with the king in the corner not of the bishop's colour; rook vs knight with king and knight together; queen vs rook with the rook protected by a pawn on the 2nd rank; opposite-coloured bishop blockades.
- How to recognise one: the attacking king cannot enter, and pawn breaks do not create a second weakness.
- For the attacker: avoid allowing fortresses (for example do not trade into the wrong bishop; keep pawns on both wings).

#### 5. Opposite-coloured bishops
- Endgame: strong drawing tendency. One or even two extra pawns are often not enough if the pawns are connected and blockaded.
- Winning chances: passed pawns at least two files apart (often three), or a passed pawn plus an attack on pawns the defender cannot protect with his bishop.
- Defence method: put the king in front of the pawns and the bishop on a diagonal that stops them; put your pawns on the colour of your own bishop so the enemy bishop cannot attack them.
- Middlegame: the attacker is effectively a piece up on the squares of his bishop's colour. Opposite bishops favour the side with the initiative.
- Famous example: Topalov vs Shirov, Linares 1998, 47...Bh3!! (in the Checkpoint).

#### 6. Zugzwang
- Definition: being forced to move makes your position worse.
- Mutual zugzwang: whoever moves loses (or draws instead of winning).
- Opposition: kings facing each other with one square between; the side not to move "has the opposition". Distant opposition: the same with three or five squares between.
- Key squares: in king-and-pawn endings, if the attacking king reaches the key squares in front of the pawn (for a pawn on its 2nd to 4th rank, the squares two ranks in front of it and the adjacent files), the pawn queens.
- Triangulation: a three-move king manoeuvre to lose a tempo.
- Middlegame zugzwang: Sämisch vs Nimzowitsch 1923; Short vs Timman 1991 (the king walk).

Coach tips for all endgame lessons: play the theory positions out against the student (or an engine) from both sides until he wins and draws them without thinking. Dvoretsky insisted that a small set of exact positions plus general principles is enough for most practical endings.

### 4. Practice

Graded easy to hard. Theory positions name their authors. When several moves work, the 'alternatives' line says so.

**l3m3-P01** (easy) The Vancura defence

- FEN: `R7/6k1/P7/8/8/8/5r2/6K1 b - - 0 1`
- Side to move: Black
- Task: Black to move. Find the set-up that draws.
- Source: Vancura position (Josef Vančura, 1924)
- Solution (SAN): 1...Rf6 2.Kg2 Rg6+
- Engine check: Stockfish 16: Rf6 +0.00; other tries: Ra2 +0.00, Rb2 +0.00. Other rook moves along the second rank also hold, but the Vancura set-up (rook on f6) is the simplest
- Explanation: The rook attacks the a6-pawn from the side. White's rook cannot leave the a-file without losing the pawn, and if the white king goes to protect the pawn, the rook checks it from behind. The engine shows 0.00.

**l3m3-P02** (easy) Catch the rook pawn

- FEN: `8/8/8/8/8/1k6/p7/2K1N3 w - - 0 1`
- Side to move: White
- Task: White to move. Save the game.
- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- Solution (SAN): 1.Nc2 Kc3 2.Na1
- Engine check: Stockfish 16: Nc2 +0.00; other tries: Kd2 #-19, Kd1 #-23
- Explanation: The knight goes to c2 and then to the corner square a1, in front of the pawn. The black king cannot take it because the white king protects b2. This is the only move: everything else loses to ...a1=Q.

**l3m3-P03** (medium) Mate with rook against bishop

- FEN: `k7/8/2K5/8/8/8/6R1/5b2 w - - 0 1`
- Side to move: White
- Task: White to play and win. Why can White win here?
- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- Solution (SAN): 1.Rf2 Bh3 2.Kb6 Kb8 3.Rf8+ Bc8 4.Re8 Ka8 5.Rxc8#
- Engine check: Stockfish 16: Rf2 #5; other tries: Rg1 #5, Rb2 #25. 1.Rg1 also mates in five
- Explanation: The black king is in the corner of the same colour as the bishop (a8 is light), so the bishop cannot block on the back rank in time. With the king in a dark corner the position would be a draw (see the Fortress test).

**l3m3-P04** (medium) Capablanca's king march

- FEN: `5k2/p1p4R/1p6/3p1pP1/P2P1P2/2r3K1/8/8 w - - 0 36`
- Side to move: White
- Task: White to play. Black has just taken the c3-pawn with check.
- Source: José Raúl Capablanca vs Savielly Tartakower, New York, 1924; position before 36.
- Solution (SAN): 36.Kh4 Rf3 37.g6
- Engine check: Stockfish 16: Kh4 +2.92; other tries: Kf2 +0.00, Kg2 +0.00
- Explanation: The king heads for g5 and f6. Material does not matter: the king and rook will build mating threats. Engine about +2.2; 36.Kg2 is only equal.

**l3m3-P05** (medium) Breakthrough

- FEN: `7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1`
- Side to move: White
- Task: White to play and win.
- Source: Classic pawn breakthrough (standard textbook position, for example in Dvoretsky's Endgame Manual)
- Solution (SAN): 1.b6 axb6 2.c6 bxc6 3.a6
- Engine check: Stockfish 16: b6 #32; other tries: Kg2 +7.10, Kg1 +0.01. 1.Kg2 also wins (the breakthrough comes a move later)
- Explanation: 1.b6! If 1...cxb6 2.a6! bxa6 3.c6 and the c-pawn queens; if 1...axb6 2.c6! bxc6 3.a6. Three pawns against three, but one white pawn gets through because the black king is too far away.

**l3m3-P06** (medium) Opposition

- FEN: `8/8/3k4/8/3PK3/8/8/8 b - - 0 1`
- Side to move: Black
- Task: Black to move. Find the only drawing move.
- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- Solution (SAN): 1...Ke6 2.d5+ Kd7 3.Ke5 Ke7
- Engine check: Stockfish 16: Ke6 +0.00; other tries: Kc6 #-17, Ke7 #-17
- Explanation: Black must take the opposition at once. After 1...Ke6 the white king cannot get in front of the pawn. Every other king move loses: for example 1...Ke7 2.Ke5 and the white king reaches the key squares.

**l3m3-P07** (medium) Rook pawn and knight

- FEN: `8/8/8/8/8/6k1/7p/3N1K2 w - - 0 1`
- Side to move: White
- Task: White to move. Draw.
- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- Solution (SAN): 1.Nf2 Kf3 2.Ke1
- Engine check: Stockfish 16: Nf2 +0.00; other tries: Ke1 #-18, Ke2 #-17
- Explanation: The knight covers h1 and the black king cannot win it because the white king protects g2 and g1. Every other move loses to ...h1=Q.

**l3m3-P08** (medium) The king walks in

- FEN: `7k/p1R5/1p3KP1/3p4/P2P1r2/8/8/8 w - - 3 44`
- Side to move: White
- Task: White to play. Find the king move that wins.
- Source: José Raúl Capablanca vs Savielly Tartakower, New York, 1924; position before 44.
- Solution (SAN): 44.Ke5 Rg4 45.g7+ Kg8 46.Rxa7
- Engine check: Stockfish 16: Ke5 +6.33; other tries: Ke7 +0.08, Kg5 +0.08
- Explanation: The king goes to e5 to protect d4 and later attack d5. Black has no time to take the d-pawn. Engine about +5.5; 44.Ke6 is only about +0.6.

**l3m3-P09** (medium) Rook against bishop: choose the corner

- FEN: `8/5k2/8/4K3/8/8/1R6/5b2 b - - 0 1`
- Side to move: Black
- Task: Black to move. Rook against bishop is usually a draw. Where should the black king go?
- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- Solution (SAN): 1...Kg7 2.Rb7+ Kg6
- Engine check: Stockfish 16: Kg7 -0.17; other tries: Kg6 -0.21, Bc4 -0.21. Bishop moves such as 1...Bc4, 1...Bd3 or 1...Ba6 also hold for now; the plan is what matters
- Explanation: The bishop is light-squared, so the safe corner is a dark one: h8 (or a1). There, when the rook checks along the back rank, the bishop simply blocks on g8, and stalemate ideas help the defender. The wrong corner (h1 or a8) loses, as in the practice position 'Mate with rook against bishop'. Engine about 0.0.

**l3m3-P10** (hard) Outflanking in a blocked pawn ending

- FEN: `8/8/3k4/2pPp3/2P1P3/3K4/8/8 w - - 0 1`
- Side to move: White
- Task: White to play and win. The pawns are fixed; how does the white king get in?
- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- Solution (SAN): 1.Ke3 Ke7 2.Kf3 Kf7 3.Kg4 Kg6 4.Kh4
- Engine check: Stockfish 16: Ke3 #20; other tries: Ke2 #22, Kd2 #24. 1.Ke2 wins the same way
- Explanation: The black king must stay close to the protected passed d-pawn, so it cannot follow the white king forever. White walks around via f3, g4 and h5 towards f5 and g6, outflanks the black king and wins the e5-pawn. The engine finds a forced mate in about 20 moves after 1.Ke3 or 1.Ke2.

**l3m3-P11** (hard) Réti's miracle

- FEN: `7K/8/k1P5/7p/8/8/8/8 w - - 0 1`
- Side to move: White
- Task: White to play and draw. The white king seems too far from the h-pawn.
- Source: Richard Réti, endgame study, 1921
- Solution (SAN): 1.Kg7 Kb6 2.Kf6 h4 3.Ke5 Kxc6 4.Kf4
- Engine check: Stockfish 16: Kg7 +0.00; other tries: c7 #-15, Kh7 #-14
- Explanation: The king goes diagonally and chases two goals at once: the h-pawn and supporting the c-pawn. If Black takes c6, the king catches the h-pawn; if Black runs with the h-pawn, the king helps the c-pawn to queen. A diagonal king walk is as fast as a straight one. 1.Kg7 is the only move.

**l3m3-P12** (hard) Saavedra

- FEN: `8/8/1KP5/3r4/8/8/8/k7 w - - 0 1`
- Side to move: White
- Task: White to play and win.
- Source: Saavedra position (Fernando Saavedra's 1895 improvement of a study by Georges Barbier)
- Solution (SAN): 1.c7 Rd6+ 2.Kb5 Rd5+ 3.Kb4 Rd4+ 4.Kb3 Rd3+ 5.Kc2 Rd4 6.c8=R Ra4 7.Kb3
- Engine check: Stockfish 16: c7 +33.81; other tries: Kb7 +0.00, Ka6 +0.00
- Explanation: After the checks run out, Black plays 5...Rd4! hoping for 6.c8=Q Rc4+ 7.Qxc4 stalemate. White underpromotes 6.c8=R!, threatening Ra8 mate, and after 6...Ra4 7.Kb3 wins the rook or mates. 1.c7 is the only winning first move.

**l3m3-P13** (hard) Rook endgame technique

- FEN: `5k2/p1p4R/1p4P1/3p1p2/P2P1r1K/8/8/8 w - - 0 38`
- Side to move: White
- Task: White is two pawns down. Find the move that keeps winning.
- Source: José Raúl Capablanca vs Savielly Tartakower, New York, 1924; position before 38.
- Solution (SAN): 38.Kg5 Re4 39.Kf6
- Engine check: Stockfish 16: Kg5 +5.19; other tries: Kh5 +0.00, Kg3 -2.90
- Explanation: The king supports the g-pawn and heads for f6, where it shuts in the black king. Engine about +4.8; 38.Kh5 is only equal and 38.Kg3 loses.

### 5. Checkpoint (test)

Six short sections, one per sub-topic. Each needs real endgame understanding.

#### Checkpoint section: Complex rook endgames

**Q1 (multiple choice).** In the Philidor defence, Black's rook waits on the sixth rank. When should it leave the sixth rank and go to the first rank?
- A) When the pawn reaches the sixth rank, so it can check the king from behind
- B) Immediately
- C) Never
- D) When the white king reaches the fifth rank
- Correct: A
- Why: While the pawn is on the fifth rank, the rook on the sixth keeps the king out. Once the pawn is on the sixth, the king has no shelter from checks from behind.

**Q2 (multiple choice).** You are defending a rook ending a pawn down. Your rook can either passively defend a pawn or become active and attack the enemy pawns, losing a second pawn. Usually:
- A) Defend passively; material is everything
- B) Activate the rook: active rooks hold rook endings
- C) Trade rooks
- D) Offer a draw and wait
- Correct: B
- Why: Rook endings are decided by activity. A passive rook usually loses slowly; an active one often draws even two pawns down.

**Q3 (multiple choice).** Where do rooks belong with passed pawns?
- A) In front of the pawn
- B) On the same rank as the pawn
- C) Far away on the other wing
- D) Behind the pawn, whether it is yours or your opponent's
- Correct: D
- Why: Tarrasch's rule: behind your own passed pawn the rook gains scope as the pawn advances; behind the enemy pawn it restrains it more and more.

**Q4 (position).** White to play. Find the move that keeps the initiative, even though it gives a second pawn.
- FEN: `5k2/p1p4R/1p6/3p1pP1/P2P1P1K/5r2/8/8 w - - 2 37`
- Side to move: White
- Source: José Raúl Capablanca vs Savielly Tartakower, New York, 1924; position before 37.
- Answer (SAN): 37.g6 Rxf4+ 38.Kg5
- Engine check: Stockfish 16: g6 +5.24; other tries: Kh5 +2.65, Rxc7 +0.03
- Explanation: The g-pawn advances to create mating threats on the back rank with Rh7 and the king. Engine about +4.1; 37.Kh5 is only +1.8.

**Q5 (position).** White to play. Where should the king go?
- FEN: `5k2/p1p4R/1p4P1/3p1pK1/P2Pr3/8/8/8 w - - 2 39`
- Side to move: White
- Source: José Raúl Capablanca vs Savielly Tartakower, New York, 1924; position before 39.
- Answer (SAN): 39.Kf6 Kg8 40.Rg7+
- Engine check: Stockfish 16: Kf6 +5.79; other tries: Rd7 +0.82, Rh8+ +0.44
- Explanation: On f6 the king shuts in the black king and supports the g-pawn. Engine about +4.9; 39.a5 is only +0.8.

#### Checkpoint section: Knight endgames

**Q6 (multiple choice).** Botvinnik said that knight endings are 'pawn endings'. What does that mean in practice?
- A) The rules of pawn endings (king activity, outside passers, opposition) decide, and trading knights into a won pawn ending is a key method
- B) Knights are worthless
- C) You must keep the knights
- D) Knight endings are always drawn
- Correct: A
- Why: Knights are short-range, so the pawn structure and the kings decide. Count the pawn ending before every knight trade.

**Q7 (multiple choice).** Which passed pawn is hardest for a knight to stop?
- A) A centre pawn on the fourth rank
- B) A pawn defended by its own king
- C) A rook pawn, especially near promotion
- D) A doubled pawn
- Correct: C
- Why: On the edge of the board the knight has few squares; a rook pawn on the seventh with the enemy king nearby often cannot be stopped.

**Q8 (multiple choice).** Why are knight endings full of zugzwang?
- A) Because knights move backwards
- B) Because a knight cannot lose a tempo (it cannot return to the same square in an odd number of moves)
- C) Because knights cannot give check
- D) Because there are no pawns
- Correct: B
- Why: A knight changes square colour every move, so it can never 'pass' with a two-move manoeuvre the way a king or bishop sometimes can.

**Q9 (position).** White to move. Is it lost? Find the only move.
- FEN: `8/8/8/8/8/1k6/p7/2K1N3 w - - 0 1`
- Side to move: White
- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- Answer (SAN): 1.Nc2 Kc3 2.Na1
- Engine check: Stockfish 16: Nc2 +0.00; other tries: Kd2 #-15, Nf3 #-15
- Explanation: The knight blocks the pawn on a1 under the protection of the king. Every other move loses.

#### Checkpoint section: Bishop endgames

**Q10 (multiple choice).** Capablanca's rule for bishop endings is:
- A) Put your pawns on the same colour as your bishop
- B) Put your pawns on the opposite colour to your bishop
- C) Always trade bishops
- D) Keep your bishop behind your pawns
- Correct: B
- Why: Pawns on the other colour cover the squares your bishop cannot, and your bishop stays free. Pawns on its colour make it bad.

**Q11 (multiple choice).** White has king, light-squared bishop and h-pawn; Black has only the king in the h8 corner. The result is:
- A) White wins easily
- B) Black wins
- C) Draw, because the bishop does not control h8
- D) White wins only if the pawn is on h7
- Correct: C
- Why: The 'wrong rook pawn': White can never drive the king from h8 without stalemating it.

**Q12 (position).** Black to move. A bishop and pawn down: what is the plan?
- FEN: `8/4k3/8/7P/2K5/3B4/8/8 b - - 0 1`
- Side to move: Black
- Source: Wrong-coloured bishop with a rook pawn (standard theory)
- Answer (SAN): 1...Kf6 2.h6 Kf7 3.Kc5 Kg8
- Engine check: Stockfish 16: Kf6 -0.22; other tries: Kf7 -0.22, Kf8 -0.22. 1...Kf8, 1...Kf7 and 1...Ke6 also draw: the plan is to reach h8
- Explanation: The black king runs to g8 and h8. The light-squared bishop cannot drive it out. Engine about 0.0.

**Q13 (position).** White to play. Black's bishop is bad. Find a winning plan.
- FEN: `8/1p3k2/p1p1p3/P1PpP3/1P1P4/5K1b/3N4/8 w - - 0 1`
- Side to move: White
- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- Answer (SAN): 1.Kf4 Bf5 2.Kg5
- Engine check: Stockfish 16: Kf4 +2.17; other tries: Nb1 +1.46, Kg3 +0.47. 1.Nb1 (heading for c3 and b5 or e2) is just as strong
- Explanation: The white king heads for g5 and h6 on the dark squares the bishop can never cover; the knight looks for targets on the light squares. Engine about +3.5 for 1.Kf4 or 1.Nb1, much more than 1.Kf2 (+0.6).

#### Checkpoint section: Fortresses

**Q14 (multiple choice).** White has king and rook; Black has king and light-squared bishop. Which corner should the black king run to?
- A) A light corner (a8 or h1)
- B) Any corner
- C) A dark corner (a1 or h8), the one the bishop does not control
- D) The centre
- Correct: C
- Why: In the corner not of the bishop's colour, the bishop can block checks on the back rank without being pinned; in the 'bishop's corner' the defender is often mated.

**Q15 (multiple choice).** Queen against rook and pawn: the rook stands on f6 protected by a pawn on g7, the king on h7. Usually this is:
- FEN: `8/6pk/5r2/8/8/8/3Q4/4K3 w - - 0 1` (White to move); source: Queen against rook and pawn fortress (standard theory)
- A) A win for the queen
- B) A win for Black
- C) A draw: the rook shuttles between f6 and h6 and the queen cannot break in
- D) Lost for Black only if it is his move
- Correct: C
- Why: It is a well-known fortress. The engine shows about 0.0.

**Q16 (multiple choice).** Which of these is NOT a typical fortress?
- A) Philidor's rook defence
- B) King and two connected passed pawns on the sixth against a lone rook far away
- C) Bishop and wrong rook pawn
- D) Opposite-coloured bishops with the defending king blockading connected pawns
- Correct: B
- Why: Two connected passers on the sixth usually beat a rook. The other three are standard drawing set-ups.

**Q17 (position).** Black to move. White threatens Kd6 or Ke6. Find the drawing method.
- FEN: `4k3/7R/1r6/3KP3/8/8/8/8 b - - 0 1`
- Side to move: Black
- Source: Philidor position (François-André Danican Philidor, Analyse du jeu des échecs, 1777)
- Answer (SAN): 1...Rg6 2.e6 Rg1
- Engine check: Stockfish 16: Rg6 +0.00; other tries: Ra6 +0.00, Kd8 +0.00. Any rook move along the sixth rank holds; the mistake is to leave the sixth rank before the pawn advances
- Explanation: The rook keeps the king off the sixth rank. When the pawn reaches e6, the rook goes to the first rank and checks from behind.

#### Checkpoint section: Opposite-coloured bishops

**Q18 (multiple choice).** In an endgame with only opposite-coloured bishops, White is a pawn up with connected pawns, and Black's king is in front of them. The likely result is:
- FEN: `8/8/8/4k3/4P3/3K1P2/8/2b2B2 w - - 0 1` (White to move); source: Pawnsposes training position (constructed for this lesson, engine-checked)
- A) A win for White
- B) A win for Black
- C) It depends only on whose move it is
- D) A draw: the king and bishop blockade the pawns on both colours
- Correct: D
- Why: In this diagram White is even two pawns up and the engine shows 0.00. Blockades on two colours cannot be broken.

**Q19 (multiple choice).** When do opposite-coloured bishop endings usually win?
- A) With an extra doubled pawn
- B) With two passed pawns separated by at least two files
- C) Never
- D) When the stronger side has the bishop pair
- Correct: B
- Why: Widely separated passers split the defence: the king stops one and the bishop must stop the other, and the attacking king helps one of them through.

**Q20 (multiple choice).** In the middlegame, opposite-coloured bishops tend to favour:
- A) The defender
- B) Neither side
- C) The side with more pawns
- D) The attacker, because the defender's bishop cannot cover the squares the attacker's bishop hits
- Correct: D
- Why: An attack on the colour of your bishop is like attacking with an extra piece.

**Q21 (position).** Black to play and win. The bishop on f5 is in the way of something.
- FEN: `8/8/4kpp1/3p1b2/p6P/2B5/6P1/6K1 b - - 0 47`
- Side to move: Black
- Source: Veselin Topalov vs Alexei Shirov, Linares 1998; position before 47...
- Answer (SAN): 47...Bh3 48.gxh3 Kf5
- Engine check: Stockfish 16: Bh3 +5.61; other tries: a3 +0.91, Be4 +0.90
- Explanation: Black's king needs the f5-square to march to e4 and d3 and support the a- and d-pawns. 47...Bh3!! clears f5 with tempo: White has to spend a move taking the bishop, otherwise ...Bxg2 wins. The engine gives about +5.4 for Black; normal bishop moves give only about +1.

#### Checkpoint section: Zugzwang

**Q22 (multiple choice).** White: king d3, pawn d2. Black: king d5. Black to move. The result with best play is:
- FEN: `8/8/8/3k4/8/3K4/3P4/8 b - - 0 1` (Black to move); source: Pawnsposes training position (constructed for this lesson, engine-checked)
- A) White wins, because Black must give way
- B) A draw
- C) Black wins
- D) A draw only if Black plays ...Kc5
- Correct: A
- Why: With Black to move, every king move lets the white king forward (for example 1...Ke5 2.Kc4) and White reaches the key squares. With White to move it would be a draw. The engine confirms both.

**Q23 (multiple choice).** What is triangulation for?
- A) To lose a tempo with the king and give the move to the opponent
- B) To attack three pawns at once
- C) To promote a pawn faster
- D) To avoid stalemate
- Correct: A
- Why: If your king has three squares to move between and the enemy king has only two, a triangle passes the move to him.

**Q24 (multiple choice).** Why do strong players say 'don't push pawns in the endgame without a reason'?
- A) A pawn move cannot be taken back, and a spare pawn move may be needed later as a waiting move in zugzwang
- B) Pawn moves are slow
- C) Pawns are weak in the endgame
- D) It is against the rules
- Correct: A
- Why: Spare tempi decide many king-and-pawn and minor-piece endings.

**Q25 (position).** White to move. Two king moves draw; two lose. Find a draw.
- FEN: `8/8/8/2k5/1p6/1PK5/8/8 w - - 0 1`
- Side to move: White
- Source: Pawnsposes training position (constructed for this lesson, engine-checked)
- Answer (SAN): 1.Kc2 Kd4 2.Kd2
- Engine check: Stockfish 16: Kc2 +0.00; other tries: Kd3 +0.00, Kb2 #-21. 1.Kd3 also draws
- Explanation: White must be ready to take the opposition when the black king goes to d4. After 1.Kd2? Kd4 2.Kc2 Ke3! the black king outflanks and wins the b3-pawn. Engine: Kc2 and Kd3 draw, Kd2 and Kb2 lose.

**Pass mark:** 19 of 25 correct (75%).


---

## Topic: Pro Repertoire  (Level 3 Advanced, site id l3m4)

Topic goal: the student learns how strong players build and maintain an opening repertoire: choosing systems that fit their style, using databases and engines correctly, handling move orders and transpositions, and preparing for a specific opponent. Opening theory changes, so this topic teaches methods and key ideas rather than long move lists. Every move order below was replayed with python-chess, and the evaluations come from Stockfish 16.

Main sources: John Watson, Mastering the Chess Openings (four volumes, ideas behind openings); Mauricio Flores Rios, Chess Structures: A Grandmaster Guide (repertoire by pawn structure); Christof Sielecki, Keep It Simple: 1.e4 and Keep It Simple: 1.d4 (practical repertoires for club players); the Lichess opening explorer and ChessBase databases; the Kramnik vs Kasparov World Championship match, London 2000.

### 1. Lesson

**Part 1: A repertoire is a set of plans, not a list of moves**

- Board: `rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 0 4`  (White to move)
- Source: Queen's Indian Defence, before the Petrosian System (after 1.d4 Nf6 2.c4 e6 3.Nf3 b6)
- Moves to show (SAN): 4.a3 Bb7 5.Nc3 d5 6.cxd5 Nxd5
- Board caption: Queen's Indian Defence. 4.a3 (the Petrosian System, also a favourite of the young Kasparov) stops ...Bb4 and prepares Nc3 and e4.

At 1400 to 1900, most players lose in the opening not because they forget move 17 of a main line, but because they reach a position they do not understand. A professional repertoire is built around pawn structures and plans that repeat. If you know why 4.a3 is played here (it takes away the b4-square from Black's bishop so that White's knight on c3 cannot be pinned, and then White can fight for e4), you will find good moves even when the opponent leaves the book.

Rules that coaches give for building a repertoire: (1) choose openings that lead to positions you like: open and tactical, or closed and strategic; (2) prefer systems where the same structures and plans come back, so your experience accumulates (Flores Rios builds his whole book on this idea); (3) learn the main line to the point where the middlegame plan is clear, and know the two or three most common sidelines at your level; (4) learn the typical traps in your own lines, for both sides; (5) study complete model games by strong players in your openings, not just the first moves.

Depth: a 1600 player does not need 25 moves of theory. Forcing lines (gambits, sharp Sicilians) need more exact knowledge; quiet systems need more understanding. Sielecki's Keep It Simple books show how far a club player can go with a small, coherent set of lines.

Remember:
- Build around structures and plans you like
- Know why each key move is played
- Learn the traps in your own lines
- Study whole model games, not only move lists

**Part 2: Databases and engines: the right way to use them**

- Board: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3`  (White to move)
- Source: Sicilian Defence (after 1.e4 c5 2.Nf3 d6)
- Moves to show (SAN): 3.Bb5+ Bd7 4.Bxd7+ Qxd7 5.c4
- Board caption: Sicilian Defence. 3.Bb5+ (the Moscow Variation) is a practical choice found through the database: it avoids the huge theory of the Najdorf.

The Lichess opening explorer has three tabs that every serious player should know. Masters shows games of players rated about 2200 and above: what the best players choose. Lichess shows millions of online games, and you can filter by rating and time control: what players at your level actually play against you. Player shows the games of one account: the basis of opponent preparation. ChessBase (Mega Database and its opening reports) does the same for over-the-board games.

How to read the numbers: a move that scores well at master level but is rarely played at your rating is not a priority to study. A sideline that is played often at 1500 to 1800 and scores badly for your side is a priority, even if masters ignore it. Always look at how many games a statistic is based on.

The engine is a checker, not a guide. Use it to check a critical line or a position where you are unsure about a tactic, but choose your moves by plans you understand. An engine evaluation of +0.3 or -0.2 in the opening means 'roughly equal and playable'. Many club players memorise engine moves they cannot explain and are lost when the opponent deviates.

Keep your repertoire in a file (a Lichess study or a ChessBase database) with the main line, the sidelines you met in your own games and short notes on plans. After each tournament game, check where you left your preparation and add what you learned. Spaced-repetition tools such as Chessable's MoveTrainer can help you keep the moves, but understanding comes first.

Remember:
- Masters tab = what strong players play; rating filter = what you will meet
- Small samples lie: check the number of games
- Engine checks, you decide
- Update your file after every serious game

**Part 3: Transpositions and move orders**

- Board: `rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3`  (White to move)
- Source: Nimzo-Indian or Queen's Gambit: White chooses the move order (after 1.d4 Nf6 2.c4 e6)
- Moves to show (SAN): 3.Nf3 d5 4.Nc3
- Board caption: After 1.d4 Nf6 2.c4 e6, 3.Nc3 allows the Nimzo-Indian (3...Bb4). 3.Nf3 avoids it; after 3...d5 4.Nc3 we have a Queen's Gambit Declined.

A transposition is when a different move order reaches the same position. Move orders are a weapon: they let you avoid lines you do not want and steer the game to positions you know. Many famous players chose their first moves only to control which openings the opponent could use.

Examples to know: (1) 1.d4 Nf6 2.c4 e6 3.Nf3 avoids the Nimzo-Indian, but allows the Queen's Indian (3...b6) and the Bogo-Indian (3...Bb4+); (2) 1.d4 Nf6 2.Nf3 delays c4 and so avoids the Benko Gambit and many Modern Benoni lines; (3) 1.d4 e6 followed by ...f5 lets a Dutch player avoid the Staunton Gambit (1.d4 f5 2.e4), but he must be ready to play a French Defence after 2.e4; (4) 1.c4 e5 is a Sicilian with colours reversed, so White plays a Sicilian a tempo up; (5) 1.Nf3 Nf6 2.c4 e6 3.Nc3 d5 4.d4 is a normal Queen's Gambit Declined.

Move orders also have a cost: every move order allows something. 3.Nf3 avoids the Nimzo but allows the Queen's Indian; 1.d4 e6 avoids the Staunton but allows the French. When you choose a move order, write down what it allows and prepare for that too. When your opponent uses an unusual move order, ask: which opening is he aiming for, and what is he trying to avoid?

Remember:
- Same position, different road: know your transpositions
- Every move order avoids something and allows something
- Prepare for what your move order allows
- Unusual move order? Ask what the opponent wants to avoid

**Part 4: Preparing for an opponent's style**

- Board: `r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9`  (White to move)
- Source: Berlin endgame, Ruy Lopez (after 1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 4.O-O Nxe4 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8)
- Moves to show (SAN): 9.Nc3 Bd7 10.h3 h6
- Board caption: The Berlin endgame. Vladimir Kramnik used it against Garry Kasparov in their World Championship match, London 2000.

The most famous example of preparing for a person, not just for moves: Kasparov was the greatest attacking player of his time, and his 1.e4 created huge pressure in sharp positions. Kramnik answered 1.e4 with the Berlin Defence, which leads by force to this queenless position. White has a healthy kingside pawn majority; Black has the bishop pair and a king that is safe in the centre once it reaches e8 or c8. There is nothing to attack. Kasparov never beat the Berlin in the match, did not win a single game, and Kramnik won the title 8.5 to 6.5.

Typical plans in the Berlin endgame: White plays Nc3, h3, Rd1, sometimes b3 and Bb2, and tries to push the kingside majority with f4 and f5 or to use the e5-pawn as a spearhead. Black plays ...h6 (to stop Bg5 and keep a square for the king), ...Bd7 or ...Be6, brings the king to c8 or e8 and uses the bishops. The engine sees the position as about equal.

Steps of practical opponent preparation: (1) find the opponent's games (Lichess Player tab, chess.com profile, ChessBase); (2) note which openings he plays and how often; (3) note his style: does he attack, does he avoid endgames, does he get into time trouble?; (4) choose a line inside your own repertoire that leads to positions he likes least; (5) check one or two critical lines with the engine; (6) the night before, review, do not learn a new opening.

Remember:
- Prepare for the person, not only the moves
- Choose positions your opponent dislikes, inside your repertoire
- Never learn a whole new opening the night before
- Kramnik's Berlin: take away the attacker's favourite weapon

**Part 5: Know the traps in your own lines**

- Board: `r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6`  (Black to move)
- Source: Queen's Gambit Declined, the Elephant Trap (after 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5)
- Moves to show (SAN): 6...Nxd5 7.Bxd8 Bb4+ 8.Qd2 Kxd8
- Board caption: Queen's Gambit Declined. White has just taken on d5, thinking the knight on f6 is pinned. It is not: the Elephant Trap.

Every opening has typical traps, and you must know the ones in your own lines from both sides. Here White thinks the knight on f6 is pinned to the queen, so he takes a pawn on d5. But 6...Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Kxd8 leaves White's queen pinned on d2 (Black can take it with ...Bxd2+ whenever he likes), and Black is a piece up. The engine shows about -4 after 6...Nxd5.

Why traps belong in a repertoire: at club level, many games are decided in the first 15 moves by a known trap. If you play the Queen's Gambit, you must know the Elephant Trap so you never fall into it; if you play the Ruy Lopez as Black with ...d6, you must know the Noah's Ark Trap; if you meet the Albin Counter-Gambit as White, you must know the Lasker Trap. The Practice and Checkpoint tabs contain the most important ones.

Coach's warning: do not choose an opening only for its traps. Strong opponents will not fall for them, and a repertoire full of tricks leaves you with bad positions. Learn traps to avoid them and to punish mistakes.

Remember:
- Know the traps in your openings, for both colours
- A 'pin' that is not a real pin is a common trap
- Do not build a repertoire around tricks
- Punish the opponent's opening mistakes with exact moves

### 2. Examples

Model positions for each sub-topic: key repertoire moves, move orders and transpositions, and opening traps every club player should know. Several moves are often playable in the opening; the explanation says why the shown move is chosen.

**Example 1: The Petrosian System**  _(concept: building a repertoire)_

- Source: Queen's Indian Defence, before the Petrosian System (after 1.d4 Nf6 2.c4 e6 3.Nf3 b6)
- FEN: `rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 0 4`
- Side to move: White
- Solution / moves (SAN): 4.a3
- Engine check: Stockfish 16: a3 +0.14; other tries: g3 +0.35, Nc3 +0.16

4.a3 prevents ...Bb4, so that Nc3 is never pinned and White can fight for e4 and d5.

The engine rates 4.a3, 4.g3 and 4.Nc3 as almost equal (all about +0.2 to +0.4). The choice depends on the structures you want: 4.g3 leads to quieter Catalan-like positions, 4.a3 to more central play.

**Example 2: Avoiding the Nimzo-Indian**  _(concept: transpositions)_

- Source: Nimzo-Indian or Queen's Gambit: White chooses the move order (after 1.d4 Nf6 2.c4 e6)
- FEN: `rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3`
- Side to move: White
- Solution / moves (SAN): 3.Nf3 d5 4.Nc3
- Engine check: Stockfish 16: Nf3 +0.31; other tries: g3 +0.33, Nc3 +0.28

3.Nf3 keeps the knight on b1 for one more move, so ...Bb4 does not pin it. If Black answers 3...d5, 4.Nc3 reaches the Queen's Gambit Declined.

The cost: 3.Nf3 allows the Queen's Indian (3...b6) and the Bogo-Indian (3...Bb4+). The engine rates 3.Nf3, 3.g3 and 3.Nc3 within a few hundredths of a pawn.

**Example 3: The Dutch player's move order**  _(concept: transpositions)_

- Source: Dutch Defence move order (after 1.d4 e6 2.c4)
- FEN: `rnbqkbnr/pppp1ppp/4p3/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2`
- Side to move: Black
- Solution / moves (SAN): 2...f5
- Engine check: Stockfish 16: f5 -0.58; other tries: d5 -0.35, Nf6 -0.37

After 1.d4 e6 2.c4, Black plays 2...f5 and reaches a Dutch Defence without allowing the Staunton Gambit (1.d4 f5 2.e4).

The engine prefers 2...Nf6 by a few tenths, but 2...f5 is a normal Dutch. The cost of 1...e6 is that White can play 2.e4 and Black must be ready for a French Defence.

**Example 4: Delaying c4 against the Benko**  _(concept: transpositions)_

- Source: 1.d4 Nf6 (after 1.d4 Nf6)
- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 1 2`
- Side to move: White
- Solution / moves (SAN): 2.Nf3
- Engine check: Stockfish 16: Nf3 +0.35; other tries: c4 +0.38, Bf4 +0.16

Many Benko Gambit and Modern Benoni lines need White's pawn on c4. After 2.Nf3 c5 3.d5 b5, White does not have to accept the gambit pawn in the usual way.

2.Nf3 and 2.c4 are equally good by the engine (about +0.2). 2.Nf3 keeps more options, but also lets Black choose set-ups where White's c-pawn is not yet committed.

**Example 5: A Sicilian with an extra tempo**  _(concept: transpositions)_

- Source: English Opening, Reversed Dragon structure (after 1.c4 e5 2.Nc3 Nf6 3.g3 d5 4.cxd5 Nxd5)
- FEN: `rnbqkb1r/ppp2ppp/8/3np3/8/2N3P1/PP1PPP1P/R1BQKBNR w KQkq - 0 5`
- Side to move: White
- Solution / moves (SAN): 5.Bg2 Nb6 6.Nf3
- Engine check: Stockfish 16: Bg2 +0.21; other tries: Nf3 +0.26, d3 +0.12

1.c4 e5 is a Sicilian with colours reversed. Here Black has a Dragon-like structure with colours reversed, so White plays the Dragon plans a whole tempo up: Bg2, Nf3, O-O, pressure on the long diagonal and on the c-file.

Knowing a transposition like this is valuable: experience from one opening helps in another.

**Example 6: Kramnik's Berlin**  _(concept: preparing for opponent styles)_

- Source: Berlin endgame, Ruy Lopez (after 1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 4.O-O Nxe4 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8)
- FEN: `r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9`
- Side to move: White
- Solution / moves (SAN): 9.Nc3 Bd7 10.h3
- Engine check: Stockfish 16: Nc3 +0.23; other tries: Rd1+ +0.14, h3 +0.08

White develops and prepares to use the kingside majority. Black's plan is ...h6, ...Bd7 or ...Be6, and the king to c8.

The engine rates 9.Rd1+, 9.h3 and 9.Nc3 almost the same (about +0.1 to +0.2). The point of the example is the position itself: a queenless middlegame that took away Kasparov's attacking chances in London 2000.

**Example 7: Sidestep the Najdorf**  _(concept: preparing for opponent styles)_

- Source: Sicilian Defence (after 1.e4 c5 2.Nf3 d6)
- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3`
- Side to move: White
- Solution / moves (SAN): 3.Bb5+ Bd7 4.Bxd7+ Qxd7 5.c4
- Engine check: Stockfish 16: Bb5+ +0.24; other tries: d4 +0.46, Nc3 +0.35

Against an opponent who knows the Najdorf deeply, 3.Bb5+ leads to quieter positions where general understanding matters more than memorised lines. After 4...Qxd7 5.c4 White gets a Maroczy-style grip on d5.

3.d4 is the main line and the engine prefers it slightly. 3.Bb5+ is a practical, sound choice used by many grandmasters.

**Example 8: The Elephant Trap**  _(concept: building a repertoire (traps))_

- Source: Queen's Gambit Declined, the Elephant Trap (after 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5)
- FEN: `r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6`
- Side to move: Black
- Solution / moves (SAN): 6...Nxd5 7.Bxd8 Bb4+ 8.Qd2 Kxd8
- Engine check: Stockfish 16: Nxd5 +3.98; other tries: h6 -0.95, c6 -1.08

The knight on f6 is not really pinned: if White takes the queen, Black checks with the bishop, White's queen must block and is pinned, and Black takes back on d8 a piece up.

Engine about -4 after 6...Nxd5. Every Queen's Gambit player must know this, from both sides.

### 3. Notes

#### 1. Building a repertoire with databases
Choosing openings
- Match your style: open, tactical positions (1.e4 e5 open games, Sicilian, King's Gambit) or closed, strategic ones (1.d4, English, Caro-Kann, French).
- Prefer coherence: a small number of structures that repeat (for example Carlsbad structures from the Queen's Gambit and the Caro-Kann; isolated queen's pawn positions from several openings). Flores Rios, Chess Structures, is the standard book on this.
- Watson's Mastering the Chess Openings explains the ideas behind each opening; Sielecki's Keep It Simple books give complete, low-maintenance repertoires for club players.

Using the Lichess opening explorer
- Masters tab: games of players about 2200 and above. Shows the "real" theory.
- Lichess tab: online games, filter by rating band and time control. Shows what you will actually face.
- Player tab: one player's games. Basis for opponent preparation.
- Read the statistics with care: number of games, rating band, and whether the line is forcing.

Using ChessBase
- Mega Database, opening reports, and searching by position or by player.
- Build your own repertoire database and add new ideas after each serious game.

Using the engine
- Check critical and tactical lines; do not follow it blindly in quiet positions.
- Opening evaluations within about half a pawn are normally "playable" for both sides at club level.
- Before a game, check that your prepared lines contain no tactical hole.

Memory and understanding
- Understanding first: know the plan, the pawn breaks and the typical piece placement.
- Model games: study complete games by strong players in your lines.
- Spaced repetition (Chessable MoveTrainer, Lichess studies with practice mode) helps to keep the moves.
- After each game: find the move where you left your preparation and add the right answer to your file.

#### 2. Transpositions
- Definition: different move orders reaching the same position.
- Why they matter: to avoid lines, to keep the opponent in your territory, and to recognise a known position reached in an unusual way.
- Key examples: 1.d4 Nf6 2.c4 e6 3.Nf3 (avoids the Nimzo-Indian, allows the Queen's Indian and Bogo-Indian); 1.d4 Nf6 2.Nf3 (avoids the Benko); 1.d4 e6 2.c4 f5 (Dutch without the Staunton Gambit, but 2.e4 gives a French); 1.c4 e5 (reversed Sicilian); 1.Nf3 Nf6 2.c4 e6 3.Nc3 d5 4.d4 (Queen's Gambit Declined); 1.c4 c6 2.e4 d5 3.exd5 cxd5 4.d4 Nf6 5.Nc3 (Caro-Kann, Panov Attack).
- Every move order has a cost: always ask what it allows.
- When the opponent plays an odd move order, ask what he wants to avoid and what he is aiming for.

#### 3. Preparing for opponent styles
- Steps: find the games; list his openings and their frequency; identify his style and weaknesses (time trouble, dislike of endgames or of passive positions); choose a line from your repertoire that leads to positions he dislikes; check the critical line with the engine; rest.
- Classic example: Kramnik vs Kasparov, World Championship, London 2000. Kramnik's Berlin Defence took away Kasparov's attacking chances; Kramnik won 8.5 to 6.5 and Kasparov won no game.
- Practical rules: do not learn a new opening the night before; surprise only with lines you understand; when the opponent surprises you, play by general principles and the plans of your structure.
- Your own profile: opponents can prepare against you too. Vary lines a little and keep your repertoire sound rather than tricky.

#### 4. Traps every repertoire needs
- Elephant Trap (Queen's Gambit Declined): 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5?? Nxd5!
- Noah's Ark Trap (Ruy Lopez): 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 d6 5.d4 b5 6.Bb3 Nxd4 7.Nxd4 exd4 8.Qxd4?? c5! and ...c4 traps the bishop.
- Lasker Trap (Albin Counter-Gambit): 1.d4 d5 2.c4 e5 3.dxe5 d4 4.e3? Bb4+ 5.Bd2 dxe3 6.Bxb4?? exf2+ 7.Ke2 fxg1=N+!
- Englund Gambit trap: 1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Bc3? Bb4! and ...Qc1 mate.
- Budapest trap: 1.d4 Nf6 2.c4 e5 3.dxe5 Ng4 4.Bf4 Nc6 5.Nf3 Bb4+ 6.Nbd2 Qe7 7.a3 Ngxe5 8.axb4?? Nd3 mate.
- Caro-Kann trap: 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2 Ngf6?? 6.Nd6 mate.
- Blackburne Shilling Gambit: 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4 4.Nxe5? Qg5! (the gambit is unsound against 4.Nxd4 or 4.O-O, so do not play it yourself).

### 4. Practice

Graded easy to hard. Most positions are opening traps and move-order decisions that come up in real club games. When several moves are fine, the 'alternatives' line says so.

**l3m4-P01** (easy) Smothered in the opening

- FEN: `r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 3 6`
- Side to move: White
- Task: White to play and win at once.
- Source: Caro-Kann Defence, a known opening trap (after 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2 Ngf6)
- Solution (SAN): 6.Nd6#
- Engine check: Stockfish 16: Nd6# #1; other tries: Nf3 +0.40, c3 +0.34
- Explanation: The pawn on e7 is pinned by the queen on e2, so the e-pawn cannot take on d6, and the black king has no square. This is why 5...Ngf6 is a known mistake in this Caro-Kann line; Black plays 5...Ndf6 instead.

**l3m4-P02** (easy) The Budapest trap

- FEN: `r1b1k2r/ppppqppp/2n5/4n3/1PP2B2/5N2/1P1NPPPP/R2QKB1R b KQkq - 0 8`
- Side to move: Black
- Task: Black to play and win at once.
- Source: Budapest Gambit trap (after 1.d4 Nf6 2.c4 e5 3.dxe5 Ng4 4.Bf4 Nc6 5.Nf3 Bb4+ 6.Nbd2 Qe7 7.a3 Ngxe5 8.axb4)
- Solution (SAN): 8...Nd3#
- Engine check: Stockfish 16: Nd3# #1; other tries: d6 -3.60, f6 -3.88
- Explanation: The white king has no free square, and the e2-pawn cannot take the knight because the queen on e7 pins that pawn to the king. White should have played 8.Bxe5 or 8.e3 instead of taking the bishop.

**l3m4-P03** (easy) The Elephant Trap

- FEN: `r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6`
- Side to move: Black
- Task: Black to move. White has just taken a pawn on d5. Punish it.
- Source: Queen's Gambit Declined, the Elephant Trap (after 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5)
- Solution (SAN): 6...Nxd5 7.Bxd8 Bb4+ 8.Qd2 Kxd8
- Engine check: Stockfish 16: Nxd5 +4.08; other tries: h6 -0.89, c6 -1.09
- Explanation: The knight was not really pinned. After the bishop check White must block with the queen, which is then pinned; Black takes back on d8 and stays a piece up.

**l3m4-P04** (medium) The Lasker Trap

- FEN: `rnbqk1nr/ppp2ppp/8/4P3/1BP5/8/PP2KpPP/RN1Q1BNR b kq - 1 7`
- Side to move: Black
- Task: Black to move. Find the winning move.
- Source: Albin Counter-Gambit, the Lasker Trap (after 1.d4 d5 2.c4 e5 3.dxe5 d4 4.e3 Bb4+ 5.Bd2 dxe3 6.Bxb4 exf2+ 7.Ke2)
- Solution (SAN): 7...fxg1=N+
- Engine check: Stockfish 16: fxg1=N+ +6.07; other tries: Qh4 +1.10, Qxd1+ +0.69
- Explanation: Promoting to a queen would allow 8.Qxd8+. The knight promotion gives check, so White has no time. After 8.Ke1 Qh4+ or 8.Rxg1 Bg4+ Black wins material. Engine about -6. It is called the Lasker Trap and every Albin player should know it.

**l3m4-P05** (medium) Noah's Ark

- FEN: `r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 8`
- Side to move: Black
- Task: Black to move. White's queen has just taken on d4. How do you win material?
- Source: Ruy Lopez, the Noah's Ark Trap (after 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 d6 5.d4 b5 6.Bb3 Nxd4 7.Nxd4 exd4 8.Qxd4)
- Solution (SAN): 8...c5 9.Qd5 Be6 10.Qc6+ Bd7 11.Qd5 c4
- Engine check: Stockfish 16: c5 +2.66; other tries: Nf6 +0.00, Bb7 -0.38. After 9.Qc3 Black also wins the bishop with 9...c4
- Explanation: The bishop on b3 is shut in by Black's pawns on a6, b5 and soon c4. The 'ark' closes and the bishop is lost. Engine about -2.6.

**l3m4-P06** (medium) The Englund trap

- FEN: `r1b1kbnr/pppp1ppp/2n5/4P3/8/2B2N2/PqP1PPPP/RN1QKB1R b KQkq - 1 6`
- Side to move: Black
- Task: Black to move. White has just played 6.Bc3. Find the winning idea.
- Source: Englund Gambit trap (after 1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Bc3)
- Solution (SAN): 6...Bb4 7.Qd2 Bxc3 8.Qxc3 Qc1#
- Engine check: Stockfish 16: Bb4 +3.92; other tries: Qb6 -0.50, Qb5 -0.73
- Explanation: The bishop pins the bishop on c3, and if White defends with 7.Qd2, then 7...Bxc3 8.Qxc3 Qc1 is mate, because nothing can block on d1. The trap only works because White played 4.Bf4 and 6.Bc3; with 6.Nc3 White is fine.

**l3m4-P07** (medium) The Shilling gambit

- FEN: `r1bqkbnr/pppp1ppp/8/4N3/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 4`
- Side to move: Black
- Task: Black to move. White has just taken on e5. What is Black's best?
- Source: Blackburne Shilling Gambit (after 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4 4.Nxe5)
- Solution (SAN): 4...Qg5 5.Nxf7 Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3#
- Engine check: Stockfish 16: Qg5 +0.48; other tries: d5 -0.67, Qe7 -0.78. The engine's line is 5.O-O, after which Black is only slightly better
- Explanation: 4...Qg5! attacks the knight and g2 at the same time. The game line shown is the famous trap. Remember: this gambit is not sound if White simply plays 4.Nxd4 or 4.O-O, so learn the trap to win quickly, not as a repertoire choice.

**l3m4-P08** (medium) Move order: avoid the Nimzo

- FEN: `rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3`
- Side to move: White
- Task: White to move. You do not want to face the Nimzo-Indian, but you are happy with the Queen's Gambit Declined. Which move?
- Source: Nimzo-Indian or Queen's Gambit: White chooses the move order (after 1.d4 Nf6 2.c4 e6)
- Solution (SAN): 3.Nf3
- Engine check: Stockfish 16: Nf3 +0.28; other tries: g3 +0.26, Nc3 +0.19. 3.g3 (Catalan) also avoids the Nimzo but allows 3...Bb4+
- Explanation: After 3.Nf3, 3...Bb4+ is a Bogo-Indian, not a Nimzo, and 3...d5 4.Nc3 is a Queen's Gambit Declined.

**l3m4-P09** (hard) Berlin endgame plan

- FEN: `r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9`
- Side to move: White
- Task: White to move. Find a good developing plan and say where both kings belong.
- Source: Berlin endgame, Ruy Lopez (after 1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 4.O-O Nxe4 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8)
- Solution (SAN): 9.Nc3 Bd7 10.h3 h6
- Engine check: Stockfish 16: Nc3 +0.16; other tries: h3 +0.25, Rd1+ +0.19. 9.h3 and 9.Rd1+ are equally good
- Explanation: White develops, plays h3 to stop ...Bg4 and ...Ng4 ideas, and later Rd1 and Ne2 or Ne4. Black's king goes to c8 (or e8), ...h6 stops Bg5. Engine about +0.1 to +0.2: a balanced but rich endgame.

**l3m4-P10** (hard) Reversed Sicilian

- FEN: `rnbqkb1r/ppp2ppp/8/3np3/8/2N3P1/PP1PPP1P/R1BQKBNR w KQkq - 0 5`
- Side to move: White
- Task: White to move. Which set-up uses the extra tempo best?
- Source: English Opening, Reversed Dragon structure (after 1.c4 e5 2.Nc3 Nf6 3.g3 d5 4.cxd5 Nxd5)
- Solution (SAN): 5.Bg2 Nb6 6.Nf3
- Engine check: Stockfish 16: Bg2 +0.16; other tries: Nf3 +0.17, d3 +0.06. 5.Nf3 is also good
- Explanation: The bishop on g2 hits d5 and b7 along the long diagonal, just like the Dragon bishop on g7 with colours reversed. White castles, plays d3, and attacks on the queenside with a3, b4 and Rc1.

### 5. Checkpoint (test)

Three sections, one per sub-topic. Opening knowledge is tested through understanding and practical decisions, plus traps you must know.

#### Checkpoint section: Building a repertoire with databases

**Q1 (multiple choice).** In the Lichess explorer, a rare sideline scores 65% for your opponent in the 1600 to 1800 rating band, based on 4,000 games. Masters almost never play it. What should you do?
- A) Ignore it: masters do not play it
- B) Prepare a clear answer to it: you will meet it often and it is scoring well against your side
- C) Change your whole opening
- D) Look only at the engine's top line
- Correct: B
- Why: The rating-filtered database shows what you will face. A frequent, successful sideline at your level is a priority, whatever masters do.

**Q2 (multiple choice).** What is the engine's right role in building a repertoire?
- A) Choose every move by the highest evaluation
- B) Check critical and tactical lines; choose moves by plans you understand
- C) Never use it
- D) Use it only after the tournament
- Correct: B
- Why: Engine moves you do not understand are forgotten or misused. Use it to make sure your lines are tactically sound.

**Q3 (multiple choice).** How deep should a 1600 player know a quiet main line?
- A) 25 moves of exact theory
- B) Only the first 3 moves
- C) Until the middlegame plan and structure are clear, usually about 8 to 12 moves, plus the common sidelines
- D) It does not matter
- Correct: C
- Why: Understanding the resulting middlegame matters more than length. Forcing lines need more exact knowledge.

**Q4 (multiple choice).** A Pawnsposes student lost a game after leaving his preparation on move 9. What is the most useful thing to do afterwards?
- A) Switch openings
- B) Find the move where he left the file, look up the best answer and the plan, and add it to his repertoire file
- C) Memorise 20 more moves
- D) Nothing; openings do not matter
- Correct: B
- Why: Repertoires grow from your own games. Each game shows exactly where your knowledge ended.

**Q5 (position).** Black to move. Is 6...Nxd5 possible, or is the knight pinned?
- FEN: `r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6`
- Side to move: Black
- Source: Queen's Gambit Declined, the Elephant Trap (after 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5)
- Answer (SAN): 6...Nxd5 7.Bxd8 Bb4+ 8.Qd2 Kxd8
- Engine check: Stockfish 16: Nxd5 +3.99; other tries: h6 -0.65, c6 -1.09
- Explanation: The Elephant Trap: the pin is not real. After the bishop check White must block with the queen, and that queen is now pinned, so Black can take back on d8 and win it later with ...Bxd2+. Black ends a piece up (engine about -3.9).

#### Checkpoint section: Transpositions

**Q6 (multiple choice).** Which opening has this become?
- FEN: `rnbqkb1r/pp2pppp/5n2/3p4/2PP4/2N5/PP3PPP/R1BQKBNR b KQkq - 2 5` (Black to move); source: From an English Opening move order (after 1.c4 c6 2.e4 d5 3.exd5 cxd5 4.d4 Nf6 5.Nc3)
- A) Queen's Gambit Accepted
- B) Sicilian Defence, Alapin
- C) Caro-Kann Defence, Panov Attack
- D) Slav Defence
- Correct: C
- Why: The English move order 1.c4 c6 2.e4 d5 3.exd5 cxd5 4.d4 transposes to the Caro-Kann Panov Attack (1.e4 c6 2.d4 d5 3.exd5 cxd5 4.c4).

**Q7 (multiple choice).** Which opening has this become?
- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq - 0 4` (Black to move); source: From a Réti / English move order (after 1.Nf3 Nf6 2.c4 e6 3.Nc3 d5 4.d4)
- A) King's Indian Defence
- B) English Opening, Four Knights
- C) Queen's Gambit Declined
- D) Nimzo-Indian Defence
- Correct: C
- Why: The Réti / English order 1.Nf3 Nf6 2.c4 e6 3.Nc3 d5 4.d4 reaches a normal Queen's Gambit Declined.

**Q8 (multiple choice).** Why does this structure feel familiar to a Sicilian Dragon player?
- FEN: `rnbqkb1r/ppp2ppp/8/3np3/8/2N3P1/PP1PPP1P/R1BQKBNR w KQkq - 0 5` (White to move); source: English Opening, Reversed Dragon structure (after 1.c4 e5 2.Nc3 Nf6 3.g3 d5 4.cxd5 Nxd5)
- A) It is a French Defence
- B) It is a King's Gambit
- C) It has nothing in common with the Sicilian
- D) It is a Dragon with colours reversed, and White has an extra tempo
- Correct: D
- Why: 1.c4 e5 is a reversed Sicilian. With g3 and Bg2 White plays Dragon ideas a full move ahead.

**Q9 (multiple choice).** Why might a Dutch Defence player start with 1.d4 e6 instead of 1.d4 f5?
- A) Because 1...f5 is illegal
- B) To avoid the Staunton Gambit (2.e4), accepting that after 2.e4 he must play a French
- C) To play the King's Indian
- D) To avoid the Queen's Gambit
- Correct: B
- Why: 1...e6 keeps the Dutch available after 2.c4 or 2.Nf3, but the price is that 2.e4 leads to a French Defence.

**Q10 (multiple choice).** After 1.d4 Nf6 2.c4 e6, what does 3.Nf3 avoid and what does it allow?
- A) Avoids the Queen's Indian, allows the Nimzo-Indian
- B) Avoids the Nimzo-Indian, allows the Queen's Indian and Bogo-Indian
- C) Avoids everything
- D) Avoids the King's Indian, allows the Grünfeld
- Correct: B
- Why: Without the knight on c3, ...Bb4 is no Nimzo. But Black can play 3...b6 or 3...Bb4+.

**Q11 (position).** Black to move. It looks like Black should promote to a queen. Find the stronger move.
- FEN: `rnbqk1nr/ppp2ppp/8/4P3/1BP5/8/PP2KpPP/RN1Q1BNR b kq - 1 7`
- Side to move: Black
- Source: Albin Counter-Gambit, the Lasker Trap (after 1.d4 d5 2.c4 e5 3.dxe5 d4 4.e3 Bb4+ 5.Bd2 dxe3 6.Bxb4 exf2+ 7.Ke2)
- Answer (SAN): 7...fxg1=N+
- Engine check: Stockfish 16: fxg1=N+ +5.90; other tries: Qh4 +1.08, Qxd1+ +0.66
- Explanation: 7...fxg1=Q? 8.Qxd8+ Kxd8 9.Rxg1 lets White escape. 7...fxg1=N+! comes with check and keeps the black queen; Black wins material (engine about -6).

#### Checkpoint section: Preparing for opponent styles

**Q12 (multiple choice).** Why did Kramnik play the Berlin Defence against Kasparov in London 2000?
- A) Because it wins by force
- B) To reach a queenless position where Kasparov's attacking strength mattered less
- C) Because Kasparov did not know it
- D) To avoid the Sicilian
- Correct: B
- Why: Kramnik prepared for the person. Kasparov did not win a game in the match, and Kramnik won 8.5 to 6.5.

**Q13 (multiple choice).** In the Berlin endgame shown, which statement is correct?
- FEN: `r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9` (White to move); source: Berlin endgame, Ruy Lopez (after 1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 4.O-O Nxe4 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8)
- A) Black has a kingside pawn majority and White has the bishop pair
- B) White has a kingside pawn majority; Black has the bishop pair and doubled c-pawns
- C) Material is unequal
- D) White's king is in danger
- Correct: B
- Why: White's e-, f-, g- and h-pawns face only three black pawns; Black's compensation is the two bishops and a solid structure, which is why the position is balanced.

**Q14 (multiple choice).** Your next opponent has played the London System in his last 20 games as White. What is the best preparation the evening before?
- A) Review your own line against the London, one or two model games and one critical position, then rest
- B) Learn a completely new defence
- C) Study the Najdorf
- D) Skip preparation
- Correct: A
- Why: Deepen what you already play. A new opening learned the night before is usually forgotten or misunderstood at the board.

**Q15 (multiple choice).** Your opponent is a fierce attacker who is often in time trouble and dislikes endgames. Which choice from your repertoire is most sensible?
- A) The sharpest gambit you know
- B) A solid line that can lead to early queen trades and long technical play
- C) A line you have never played
- D) Whatever the engine likes most
- Correct: B
- Why: Take away his strength and use his weaknesses: long, quiet games favour you against such an opponent.

**Q16 (multiple choice).** An opponent surprises you with an opening you have never studied. What is the best approach?
- A) Play by general principles and the plans of the structure you reach, and spend your time on the critical moments
- B) Play very fast to show confidence
- C) Resign
- D) Copy his moves
- Correct: A
- Why: Principles and structure knowledge carry you through unknown openings; panic or speed do not.

**Q17 (position).** Your opponent plays the Ruy Lopez and has just taken on d4 with the queen. Black to move. Win material.
- FEN: `r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 8`
- Side to move: Black
- Source: Ruy Lopez, the Noah's Ark Trap (after 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 d6 5.d4 b5 6.Bb3 Nxd4 7.Nxd4 exd4 8.Qxd4)
- Answer (SAN): 8...c5 9.Qd5 Be6 10.Qc6+ Bd7 11.Qd5 c4
- Engine check: Stockfish 16: c5 +2.85; other tries: Nf6 +0.03, Bb7 -0.05. After 9.Qc3, 9...c4 traps the bishop as well
- Explanation: The Noah's Ark Trap: ...c5 and ...c4 cage the bishop on b3. Engine about -2.6.

**Pass mark:** 13 of 17 correct (75%).


---

---

# Level 4: FIDE & Competitive (rated 1900 and above): full rewrite

For the Pawnsposes Learn section (https://www.pawnsposes.com/learn). Replaces the current content of the four Level 4 topics, keeping the site's topic and part names and ids (l4m1 to l4m4). Each topic has the five tabs Lesson, Examples, Notes, Practice and Checkpoint, in the shared format in FORMAT.md.

Notes for the developer
- Every FEN was checked for legality with python-chess, and every solution with Stockfish 16 (depth 20 to 34). Positions come from real games replayed move by move from published scores, unless the source line says the position was taken from a published diagram.
- "Unique: no" means more than one move works; the alternatives are named. Where a move is a practical or plan choice rather than the single engine-best move, the text says so.
- Move lines are in SAN. "Moves to show" is the sequence to animate on the lesson board.
- Checkpoint: each topic gives its own pass mark. Multiple-choice answers are a letter; position answers are a move, with a Solution line the board can play.

## Topic: Pro Opening Prep  (Level 4 FIDE & Competitive, site id l4m1)

Engine evaluations quoted in this topic are Stockfish 16 at depth 22 (positive = White better), checked for this lesson. They are a guide, not gospel: different engines and depths can differ by a few tenths.

### 1. Lesson

**Part 1: Engine-assisted preparation**
- Board: FEN: `r3k2r/1b1n1p1p/1q1bpp2/1B6/3p4/5N2/PP2QPPP/R1BR2K1 b kq - 2 16`
- Side to move: Black
- Source: Kramnik vs Anand, World Championship match, Bonn 2008, game 3 (Semi-Slav, Meran)
- Moves to show: 16...Rg8 17.g3 Rg4 18.Bf4 Bxf4 19.Nxd4 h5 20.Nxe6 fxe6 21.Rxd7 Kf8 22.Qd3 Rg7 23.Rxg7 Kxg7 24.gxf4 Rd8
- Text:

Professional preparation is not "learning lines". It is building, before the game, a position that you understand better than your opponent, and then checking that position so hard with engines that nothing in it can surprise you. Bonn 2008 is the model case. Anand had decided months earlier to switch to 1.d4 as White (he told ChessBase he made the decision "last November" and did not revisit it), and with Black his team (Peter Heine Nielsen, Rustam Kasimdzhanov, Surya Ganguly and Radoslaw Wojtaszek, with Magnus Carlsen also helping) went deep into the sharpest line of the Meran. In game 3 Anand chose the little-played 14...Bb7 and then the new idea 17...Rg4, giving up two pawns to keep White's king and pieces tied. Anand later credited the idea largely to Kasimdzhanov.

Look at what the prepared line actually does. Black's king stays in the centre, the g-file is opened by ...gxf6 and ...Rg8, and the rook lift ...Rg4 guards the advanced d4-pawn along the fourth rank and eyes the white king. After 18.Bf4 Bxf4 19.Nxd4 h5! Black does not rush to save the f4-bishop: the h-pawn supports the rook on g4, which guards the bishop along the fourth rank. When the dust settles after 24.gxf4, Black is two pawns down with a ruined pawn structure, but White's king is the one that will suffer, with Black's queen, bishop and rook all aimed at it. Kramnik had to solve these problems over the board, with the clock running, against a team that had solved them at home.

Here is the honest part, and it is a key lesson for 1900+ players who prepare with engines. Modern Stockfish does not think Black's idea is a refutation. At move 16 it gives White about +0.8, and it still gives roughly +0.8 after 17...Rg4. Anand's team did not need an objectively winning line. They needed a line that was (a) playable, (b) deeply checked, so there was no forced loss hidden in it, and (c) much harder for the opponent than for them. That is what engine-assisted preparation is for: not to "win from the opening", but to transfer the difficulty of the position onto the opponent.

How strong players use engines in this process: they start from a human idea (here: open the g-file and keep the king in the centre), then ask the engine to try to break it. They look at several engine lines, not only the top one, because a top-line novelty is the first thing an opponent's own engine will show him. They test the critical position with a second engine of a different type. And they write down plans in words, because a move memorised without its reason disappears under pressure.

Typical mistakes: trusting a single engine line at low depth; preparing a long forced line but never asking "what does a human play here?"; and forgetting that preparation ends. Anand himself, low on time, missed a forced mate at move 33 (33...Bxd3+), although his 33...Bh3 also won. Preparation gets you the position; calculation and time management still have to finish the game.

- Remember:
  - Prep aims to transfer difficulty to the opponent, not to "win by force from the opening".
  - A prepared line can be objectively +0.8 for the other side and still score brilliantly if it is checked and hard to meet.
  - Start from a human idea; use the engine to attack it, not to generate it.
  - Check several engine lines and at least two engine types at every critical node.
  - Save clock and energy for the moment the prep ends.

**Part 2: Surprise weapons**
- Board: FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4`
- Side to move: Black
- Source: Kasparov vs Kramnik, World Championship match, London 2000, game 1 (Ruy Lopez, Berlin Defence)
- Moves to show: 4...Nxe4 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8 9.Nc3 Bd7 10.b3 h6 11.Bb2 Kc8
- Text:

A surprise weapon is an opening choice whose main value is that the opponent has not prepared for it, or cannot use what he has prepared. The greatest example in modern chess is Kramnik's Berlin Defence in London 2000. According to ChessBase's retrospective, each of Kramnik's seconds (Sergey Dolmatov, Evgeny Bareev, Miguel Illescas and Joel Lautier) was given a specific opening area, and Lautier suggested the then rarely used Berlin. Kasparov was surprised by it in game 1. The queenless position after 8...Kxd8 arose in games 1, 3, 9 and 13; Kasparov could not break it, and Kramnik won the match +2 =13 without losing a game.

Why did it work so well? Kasparov's strengths were initiative, attacking chess and massive computer-assisted preparation of sharp lines. The Berlin endgame removes queens on move 8 and produces a slow, structural fight in which the side that understands the plans does better than the side that memorised more moves. ChessBase sums it up as neutralising both Kasparov's attacking style and his computer preparation. That is the first principle of a surprise weapon: it should attack the opponent's preparation strategy, not just his memory.

Understand the structure, because that is what Kramnik's team had studied. White has a healthy 4 v 3 kingside majority with the e5-pawn cramping Black, and a lead in development. Black has the bishop pair, a compact queenside despite the doubled c-pawns, and no weaknesses that White can reach quickly. Black's king walks to c8 (and often b7) to connect the rooks, ...h6 stops Bg5 and prepares ...h5 to stop g4, and the knight on f5 often reroutes to e7-g6 or stays on f5. White wants f4-f5, a knight on e4, and pressure on the d-file; if Black's light-squared bishop is not activated, White is better. In game 1 Black was already comfortable by move 25.

Surprise weapons come in different kinds, and a professional chooses the kind deliberately. (1) Sound but forgotten systems, like the Berlin in 2000. (2) Objectively risky but deeply analysed gambits, like Kasparov's 8...d5 against Karpov in 1985 (engine today: about +0.4 for White, yet it won a decisive world championship game). (3) Move-order surprises, like Fischer's 1.c4 in game 6 of 1972, which transposed into a Queen's Gambit Declined and, as Wikipedia notes, surprised many who had never seen Fischer play that side of the opening. (4) Sidelines that avoid the opponent's main preparation: Anand's 3.f3 against Gelfand's Grünfeld in 2012, or Carlsen's Trompowsky (game 1) and Colle (game 8, which he lost) against Karjakin in 2016.

Typical mistakes: playing a surprise you do not understand (it surprises you as much as him), using it in a must-win game when it is drawish, and repeating it so often that it stops being a surprise. Kramnik's Berlin was also a warning sign: once a weapon works, the whole world studies it.

- Remember:
  - The best surprise neutralises the opponent's preparation strategy, not just one line.
  - Know the structure and plans better than your opponent; that is the real surprise.
  - Choose the type of surprise (sound, gambit, move order, sideline) to fit the match situation.
  - A surprise has a short life: after one or two outings, assume it is prepared against.
  - Never play a weapon you have not tested yourself in serious practice games.

**Part 3: Theoretical trends**
- Board: FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3`
- Side to move: White
- Source: Caruana vs Vachier-Lagrave, Superbet Chess Classic Romania, Bucharest 2023, round 3
- Moves to show: 3.h4 Bg7 4.Nc3 O-O 5.e4 d6 6.Be2 c5 7.d5 b5 8.cxb5 a6 9.a4 axb5 10.Bxb5 Ba6
- Text:

Opening theory is not static; it moves in waves, and since about 2019 the strongest wave has come from neural-network engines. A ChessBase survey of the AI revolution calls the early h-pawn advance the "most popularized idea" of the neural-network engines: White plays h4-h5(-h6), or Black plays ...h5-h4(-h3), to restrict the opponent's kingside, and the article links its sharp rise from 2019 onward to the spread of these engines at the top. It also notes that Carlsen cited AlphaZero as a source of inspiration for his remarkable 2019. Matthew Sadler, co-author of Game Changer, describes the march of the rook's pawn as a well-known modern theme "influenced by the example of AlphaZero", and as a low-cost opening salvo.

Caruana's 3.h4 against Vachier-Lagrave, one of the world's leading Grünfeld and King's Indian players, shows the trend at the highest level. Before developing a single piece, White announces h4-h5 against the future fianchetto. The logic: against ...g6 systems the h-pawn has a target (the g6-pawn and the g7-bishop's shelter), it opens the h-file for the rook without moving the king's rook, and it is flexible, because White can still castle either side or keep the king in the centre. It also takes MVL's huge theoretical knowledge out of play. The engine is honest here too: Stockfish 16 does not rank 3.h4 among the top three (it prefers 3.Nc3, 3.Nf3 or 3.h3 at about +0.4), so the move is a practical, trend-based choice rather than a refutation.

Vachier-Lagrave answered with a Benko-style pawn sacrifice (6...c5 7.d5 b5) and later sacrificed central pawns to send his knights into White's camp; Caruana collected material, dodged the knights and won in 23 moves. The example shows two things about trends. First, a fashionable idea is strongest in the hands of the player who understands why it works (Caruana's later 16.Bxe7! and 19.Re3! are both concrete, engine-approved moves). Second, the counter-trend matters: Black's best answers to an early h4 are often central or queenside counterplay, not passive defence.

Other trends a competitive player must know. The Berlin era (after 2000) pushed White toward slower anti-Berlin systems (4.d3) and the modern "slow" Italian with c3 and d3, where the battle is about manoeuvring rather than forced theory. The Sveshnikov was Carlsen's main defence in the 2018 match (games 8, 10 and 12). Sharp gambits of the pre-engine era are re-evaluated: the Kasparov Gambit (8...d5 in the Taimanov/Kan structure) faded once White found ways to keep the pawn, and in the Open Spanish line Kasparov used in 1995, Stockfish now rates 11...Qxg5! as 0.00, defusing 11.Ng5. Trends die as often as they are born; the professional follows the reasons, not the fashion.

- Remember:
  - Since about 2019, neural-network engines have made early rook-pawn advances mainstream.
  - An h-pawn advance needs a target (a fianchetto, a castled king) and a closed or stable centre.
  - Trend moves are practical tools; check their objective evaluation before you trust them.
  - Learn the counter-trend: central or queenside counterplay is the classic reply to a flank thrust.
  - Old sharp lines are constantly re-evaluated; refresh your files every season.

**Part 4: Anti-computer strategies**
- Board: FEN: `r4rk1/ppbn1pp1/2p1pn1p/q2p3b/7N/PP1PP1PP/1BPN1PB1/R3QRK1 b - - 2 13`
- Side to move: Black
- Source: Kasparov vs Deep Blue, New York 1997 (rematch), game 1 (Reti Opening)
- Moves to show: 13...g5 14.Nhf3 e5 15.e4 Rfe8 16.Nh2 Qb6 17.Qc1 a5 18.Re1 Bd6 19.Ndf1 dxe4 20.dxe4 Bc5 21.Ne3 Rad8 22.Nhf1 g4
- Text:

"Anti-computer strategy" has two meanings for a modern tournament player. The historical meaning is how a human plays against a machine. The practical meaning today is how to neutralise a human opponent's computer preparation. Both rest on the same insight: engines and engine-prepared opponents are strongest in open, forcing, concrete positions and in long memorised sequences; they are least dangerous in closed, slow positions where plans and judgement matter more than calculation, and where nothing has been prepared.

In 1997 Kasparov opened game 1 against Deep Blue with a quiet Reti/King's Indian Attack set-up (1.Nf3 d5 2.g3 Bg4 3.b3), kept the pawns flexible with d3, e3 and later e4, and waited. Deep Blue, out of any forcing play, committed to 13...g5, a typical engine-style flank lunge, and then 22...g4. Those pawn moves were not losing in themselves (Stockfish 16 rates 13...g5 as its first choice, around +0.1), but they created a long-term structure that a human strategist could work with. Later Kasparov gave the exchange with 29.exf5 e4 30.f4! Bxe2 31.fxg5, a move the engine today confirms is the only way to hold the balance (30.f4 about 0.00, every alternative much worse). He won the game. In game 3 he even opened 1.d3, aiming to take the machine out of its opening book, and drew.

Game 6 shows the danger of the same approach. Kasparov chose a dubious Caro-Kann line, 7...h6?, hoping the machine would not sacrifice a knight without concrete gain. Deep Blue played 8.Nxe6! at once and Kasparov resigned after 19 moves. Wikipedia notes the claim (marked as needing a citation) that the sacrifice was in Deep Blue's book, and that modern engines find 8.Nxe6 without any book. The lesson: anti-computer play must still be objectively sound. A known bad line is bad against everyone.

Against humans with engine preparation, the same principles become a repertoire policy. Carlsen is the model: the Trompowsky and the Colle against Karjakin in 2016, and the rare 4.Nd3 against Caruana's own Petroff in game 6 in 2018, were ways to get a game without walking into the opponent's files. GM Jan Markos (ChessBase, "The Winning Academy 19") warns against choosing a line only for its engine number, because you must play the resulting position yourself; GM Zaven Andriasian advises giving the engine a direction rather than taking one from it. In practice: prefer structures you know deeply, flexible move orders, and positions where the evaluation is 0.00 but both sides must keep finding plans.

- Remember:
  - Engines and engine-prepared opponents are strongest in open, forcing, memorised positions.
  - Closed or slow structures shift the fight to plans, where understanding beats memory.
  - Anti-computer choices must still be objectively sound (Deep Blue 1997, game 6).
  - Against booked-up humans, get a playable position you know better, not a "refutation".
  - Engine-style flank commitments (...g5, ...g4) can become long-term targets for a strategist.

### 2. Examples

**Example 1: Kasparov's 48-hour novelty**
Source: Kasparov vs Anand, PCA World Championship match, New York 1995, game 10 (Open Ruy Lopez)
FEN: `r3kb1r/2p3pp/p1n1p3/1pn1P3/8/1BPq4/P2N1PPP/R1BQ1RK1 w kq - 1 14`
Side to move: White
Solution: 14.Bc2
Why this example: Kasparov told the press (Deseret News, 1995) that he found the new plan on Friday night, worked on it with his team all weekend, spent "maybe 48 hours" on the game, and needed less than six minutes at the board. 14.Bc2! offers the c3-pawn and then the a1-rook (14...Qxc3 15.Nb3 Nxb3 16.Bxb3 Nd4 17.Qg4! Qxa1 18.Bxe6) for a raging attack against Black's uncastled king. Stockfish 16 confirms it as the best move (+0.69; the next best, 14.a4, is +0.36). It is the classic picture of deep team preparation: a sacrificial line checked to the end at home, played at blitz speed, while the opponent burns his clock and energy. Note that the line itself was already theory (the 11.Ng5 system is catalogued as the "Karpov Gambit"); the novelty was a deeper idea inside a known position.

**Example 2: The prepared retreat**
Source: Spassky vs Fischer, World Championship match, Reykjavik 1972, game 11 (Sicilian Najdorf, Poisoned Pawn)
FEN: `r3kb1r/1p1b1p2/p1nppp2/7p/4PP2/qNN5/P1PQB1PP/R4R1K w kq - 4 14`
Side to move: White
Solution: 14.Nb1 Qb4 15.Qe3 d5 16.exd5 Ne7 17.c4
Why this example: Spassky's 14.Nb1!, a knight retreat to its starting square that attacks the queen on a3, drives it back and reroutes the knight via d2 to the centre, was hailed with "!!" at the time. Fischer had not prepared it, did not find the best defence, and lost. Later analysis showed that Black can hold, and the engine agrees: Stockfish 16 rates 14.Nd1 (+0.11), 14.h3 and 14.Rab1 (both 0.00) slightly higher, and 14.Nb1 itself about equal (-0.07). Engine note: 14.Nb1 is NOT the engine's top move; it is shown because it is a famous prepared surprise. This is the point: a novelty does not need to be objectively stronger. It needs to set unfamiliar problems in a position the opponent thought he knew.

**Example 3: A gambit that decided a world title game**
Source: Karpov vs Kasparov, World Championship match, Moscow 1985, game 16 (Sicilian, Kasparov Gambit 8...d5)
FEN: `r2qr1k1/1p3ppp/p4n2/2bP1bB1/1n6/N1N2B2/PP1Q1PPP/R4RK1 b - - 10 15`
Side to move: Black
Solution: 15...b5 16.Rad1
Why this example: Kasparov's 8...d5 sacrificed a pawn to exploit the offside knight on a3. The first ten moves were identical to game 12; Karpov deviated with 11.Be2 and, according to the chess.com annotations of the game, Kasparov had analysed the position deeply before the match. With 15...b5! (Stockfish's top choice, about equal) Black keeps the a3-knight out of play, and after 16.Rad1 the famous 16...Nd3! plants the "octopus" knight that paralysed White for the rest of the game. The gambit is objectively dubious (about +0.4 for White right after 8...d5), but in practice it gave Black exactly the kind of initiative Karpov disliked. A surprise weapon can be a calculated risk, if you know its positions better than your opponent.

**Example 4: The move-order surprise, and the plan behind it**
Source: Fischer vs Spassky, World Championship match, Reykjavik 1972, game 6 (1.c4, transposing to the Queen's Gambit Declined, Tartakower)
FEN: `2r3k1/r2nqpp1/p3b2p/2pp4/8/Q3PN2/PP2BPPP/2R2RK1 w - - 4 18`
Side to move: White
Solution: 18.Nd4 Qf8 19.Nxe6 fxe6
Why this example: Fischer, a lifelong 1.e4 player, opened 1.c4 and reached a Queen's Gambit Declined, a structure Spassky knew well from the Black side. A surprise only works if the surprised player is then outplayed in the resulting structure, and Fischer had a clear plan: 18.Nd4! (Stockfish's top move, +0.24) exchanges Black's good light-squared bishop, leaves Black with hanging pawns on c5/d5 and a weak e6-pawn, and prepares e3-e4 and f2-f4 to break the centre. This is how professionals choose surprises: the new first move only changes the route; the destination must be a structure in which you know the plans better.

**Example 5: A trend in action**
Source: Caruana vs Vachier-Lagrave, Superbet Chess Classic Romania, Bucharest 2023, round 3
FEN: `r4rk1/4ppbp/3p2p1/2pP2Bn/Pn2P1qP/2N2N2/1P3PP1/R2QR1K1 w - - 8 16`
Side to move: White
Solution: 16.Bxe7 Nf4 17.g3 Rfe8 18.Bxd6
Why this example: After 3.h4 and MVL's Benko-style gambit, Black's pieces have become active and they now threaten ...Nf4 and ...Nxe4 ideas. 16.Bxe7! (Stockfish +1.19, best; 16.Qd2 +1.04 is the close alternative) grabs a central pawn and simply calculates that Black's raid (16...Nf4 17.g3) does not work. The example shows that a trendy opening move (3.h4) is only the start: the player who understands that White's centre and extra pawns are now more important than "development" converts the position.

**Example 6: How theory kills a gambit**
Source: Karpov vs Kasparov, World Championship match, Moscow 1985, game 16
FEN: `r1bqkb1r/1p3ppp/p4n2/3P4/1n6/N1N5/PP3PPP/R1BQKB1R w KQkq - 1 11`
Side to move: White
Solution: 11.Bc4
Why this example: This is the critical position of the Kasparov Gambit (after 8...d5 9.cxd5 exd5 10.exd5 Nb4). Karpov played 11.Be2 in game 16 (Stockfish +0.34); the engine slightly prefers 11.Bc4 (+0.46), developing with pressure on d5 so that Black cannot simply regain the pawn. Unique: no (11.Be2 is also good). Combined with 11.Be2 Bc5 12.Be3!, which the chess.com notes say keeps White's extra pawn, the gambit disappeared from elite practice. This is a typical trend cycle: a surprise weapon wins a famous game, the world analyses it, and the line becomes a theoretical curiosity. A professional keeps such lines in the file as history, not as a weapon.

**Example 7: When anti-computer play goes wrong**
Source: Deep Blue vs Kasparov, New York 1997, game 6 (Caro-Kann)
FEN: `r1bqkb1r/pp1n1pp1/2p1pn1p/6N1/3P4/3B1N2/PPP2PPP/R1BQK2R w KQkq - 0 8`
Side to move: White
Solution: 8.Nxe6 Qe7 9.O-O fxe6 10.Bg6+ Kd8 11.Bf4
Why this example: Kasparov chose a dubious line, 7...h6?, expecting a computer not to sacrifice a knight without concrete return. 8.Nxe6! (Stockfish +1.38; the next best, 8.Ne4, is only +0.32) wrecks Black's king position: Black can never castle, the e6-pawn is gone, and Bg6+ and Bf4 bring every white piece into the attack. Kasparov resigned at move 19. The lesson for every opening specialist: an "anti-preparation" choice must still be sound. If a line is objectively bad, assume your opponent (or his engine, or his book) knows the refutation.

**Example 8: Long-term compensation in a closed game**
Source: Kasparov vs Deep Blue, New York 1997, game 1
FEN: `3rr1k1/1p1n4/1qp4p/5Pbb/pP2p3/P3NPP1/1BP1R1B1/R1Q4K w - - 0 30`
Side to move: White
Solution: 30.f4 Bxe2 31.fxg5 Ne5 32.g6
Why this example: Kasparov's quiet anti-computer opening has led to a position where Black's engine-style ...g5 and ...e4 pushes have created targets. 30.f4! is the only move that holds (Stockfish about 0.00; 30.Qf1 or 30.g4 lose, around -3): White gives the exchange, removes the g5-bishop, gets the e5-square and a monster pawn chain f5/g5-g6, and the Bb2 becomes a strong long-diagonal piece. Kasparov went on to win. It shows the kind of position a human should aim for against a machine, and against a booked-up opponent: long-term, structural compensation that cannot be assessed by short concrete calculation.

### 3. Notes

**A. Engine-assisted preparation**

Definition. Engine-assisted preparation is the process of choosing opening positions, finding new ideas in them and checking those ideas with engines and databases, so that you reach the middlegame with a position you understand, a clock advantage, and no hidden refutation waiting for you.

The professional workflow (a checklist):
1. Collect. Download the opponent's games (classical, rapid, online blitz) and your own games in the same lines. Note move orders, recent changes and how the opponent reacts to surprises (does he think long, play solid, or go for complications?).
2. Choose the battlefield. Decide on the structure you want before choosing moves. Example: Anand in 2008 chose to go into the Meran's sharpest line because his team could analyse it deeper than anyone.
3. Generate human ideas first. GM Zaven Andriasian (Chessify blog, "7 exclusive grandmaster tips on how to find chess opening novelties") advises giving the engine "a direction rather than taking it from" it: you propose a plan, the engine tests it.
4. Use many engine lines. Andriasian recommends looking at 5-6 engine lines instead of the usual 3, because your opponent's engine shows him the top line too. Secondary lines rated equal are less studied and therefore more surprising.
5. Use two engine types. Stockfish (with its NNUE evaluation) is an extremely deep alpha-beta searcher: best for tactics, concrete defence and "is there a hole in this line?". Leela Chess Zero is a neural-network engine with a different search; it often judges long-term, slow positions better and can display win/draw/loss chances. When they disagree, the position is worth your study. ChessBase's AI-revolution survey describes a Grischuk-Nakamura opening that older engines judged fine for Black and neural-network engines did not.
6. Mine correspondence chess. Correspondence games, played with days per move and engine help, are often ahead of over-the-board theory (Andriasian calls them very helpful for novelties).
7. Blunder-check the human moves. GM Jan Markos (ChessBase, "The Winning Academy 19: Typical Mistakes when Analysing with an Engine") lists overlooking natural human moves that the engine ranks low as a typical preparation mistake. At every node, check the 3-4 moves a human would actually play, not only the engine's choice.
8. Ask "who has to find the only moves?". A 0.00 line where your opponent must find three only-moves is a weapon; a 0.00 line where you must find them is a trap for yourself. A forced perpetual is useful as Black, useless as White in a must-win game.
9. Write words, not only moves. For each line, note the plans, the typical piece placements and the "if he deviates here, I do this" rule. Memory under pressure is idea-based.
10. Test it. Andriasian suggests trying new lines in online games first, because opponents' choices reveal gaps.

Depth vs breadth. Go deep in your main weapon (the lines that occur most often and where a mistake is most costly) and broad but shallow in rare sidelines: for a sideline, one safe, well-understood set-up is enough. A useful rule: depth = frequency x danger.

Repertoire files. One file per opening, organised by move order. Mark main lines, sidelines, novelties-in-reserve and "danger lines". Date each update. Before an event, refresh only what the opponents in that event actually play.

Typical mistakes: memorising engine moves you cannot explain; trusting low-depth evaluations; never checking the opponent's most natural reply; spending all energy on prep and arriving tired; using your best novelty in a game where a draw would have been enough.

How to train it: take one opening you play; for ten critical positions, write your own assessment and plan first, then compare with two engines and five master games. The gap between your judgement and the engines' is your training programme.

**B. Surprise weapons**

Definition. A surprise weapon is an opening choice whose practical value comes from the opponent's lack of preparation for it, or from making his preparation irrelevant.

Types (choose deliberately):
- Sound but neglected systems (Kramnik's Berlin, 2000).
- Risky but deeply analysed gambits (Kasparov's 8...d5 in 1985; Marshall's gambit against Capablanca, New York 1918).
- Move-order surprises (Fischer's 1.c4, game 6, 1972).
- Sidelines that sidestep the opponent's main files (Anand's 3.f3 against the Grünfeld, 2012; Carlsen's Trompowsky and Colle, 2016; Carlsen's 4.Nd3 against the Petroff, 2018).

Selection checklist:
1. What is the opponent's preparation strategy (sharp memorised lines, or solid understanding)? Choose a weapon that devalues it.
2. What result do you need? A drawish surprise (Berlin endgame) is good with a match lead; a double-edged one (gambit) is for must-win games.
3. Do you understand the resulting structures better than he does? Play 10-20 training games with it first.
4. How old is the weapon? After one or two outings at a high level, assume it is prepared against.
5. What does the engine say? Dubious is acceptable only if you know the refutation is hard to find over the board and you have checked that there is no forced loss.

History check. Do not repeat chess myths when you teach surprise weapons. Edward Winter (chesshistory.com, "The Marshall Gambit") shows that the popular story of Marshall saving his gambit for years especially for Capablanca is not supported by the evidence; an earlier consultation game with the idea was published in March 1918, about eight months before Capablanca-Marshall.

Recognition signs that a surprise has worked: the opponent spends a lot of time early, chooses the most solid move, or avoids the critical line. Recognition signs that you have been surprised: unfamiliar move order, an opponent playing fast in a line you thought was rare. Your answer then: slow down, identify which square or tempo has changed, choose a safe and natural plan, do not try to refute.

**C. Theoretical trends**

Definition. A theoretical trend is a shift in which openings, structures or ideas are considered best or most practical at elite level, usually driven by new evaluations (engines), new games (a world championship) or new ideas.

Main trends to know:
- Neural-network influence (2019 onward): early rook-pawn advances (h4-h5 against fianchettos, ...h5-h4 for Black), long-term space and restriction over quick development, and pawn sacrifices for lasting bind (see Sadler and Regan, Game Changer).
- Queenless and slow openings: the Berlin endgame era, anti-Berlin 4.d3, the slow Italian (c3, d3), London and similar systems. The goal is a long game with chances, not a forced advantage.
- Revivals: lines once "refuted" are re-evaluated by engines (the Sveshnikov in Carlsen's hands in 2018; the Petroff as a top-level weapon).
- Deaths: once-feared gambits become curiosities when an antidote is found (the Kasparov Gambit after 1985; the 11.Ng5 Open Spanish line, where Stockfish now rates 11...Qxg5 as equal).

How to follow trends: watch elite events and their opening choices; read monthly theoretical surveys; note which lines top players stop playing (often more informative than which lines they start). When you adopt a trend, learn the counter-trend as well.

When an h-pawn advance makes sense: there is a target (fianchetto or castled king), the centre is closed or stable, and the opponent cannot punish the slow move with an immediate central break. When it fails: the centre opens (for example with ...c5 and ...d5/...b5 counterplay) while your king is still in the middle.

**D. Anti-computer strategies**

Two meanings:
1. Against an engine: avoid tactics and open lines; aim for closed, blocked or slow structures with long-term factors (pawn chains, space, fortress chances); keep tension that requires judgement; but never choose an objectively bad line (Deep Blue-Kasparov, game 6, 1997).
2. Against a human with engine preparation: get a playable, rich position that you understand, out of his files. Use flexible move orders, sidelines with sound structure, and positions where the evaluation is equal but the plans are many.

Checklist before a game against a known "booked-up" opponent:
1. Which lines has he played most often in the last year? Avoid his deepest area unless you have something new and checked.
2. Which structures has he lost in? Aim for them.
3. Is there a sound sideline in your repertoire that reaches a middlegame you know well?
4. Prepare one critical line in case he chooses the main road anyway.
5. Plan your clock: in a slow structure, time spent understanding the position early pays off later.

Markos's warning applies here too: do not select a line only for its engine number, because you must play the position yourself. Caruana's choice of 24.g3 over the objectively stronger 24.Bxb5 in the 2018 match is his example of preferring a position one can handle.

**Key sources**
- Garry Kasparov, Garry Kasparov on Modern Chess, Part Two: Kasparov vs Karpov 1975-1985 (Everyman Chess), for the 1985 match and the 8...d5 gambit.
- Matthew Sadler and Natasha Regan, Game Changer: AlphaZero's Groundbreaking Chess Strategies and the Promise of AI (New in Chess, 2019), for the neural-network style (h-pawn, restriction, long-term sacrifices).
- Johan Hellsten, Mastering Opening Strategy (Everyman Chess), for the strategic ideas behind opening structures.
- Jacob Aagaard, Grandmaster Preparation series (Quality Chess), for the calculation and positional training that preparation depends on.
- Matthew Sadler, "A model Grünfeld for White" (matthewsadler.me.uk, 2021), on the rook's-pawn march in the Grünfeld.
- ChessBase, "How the AI Revolution Impacted Chess" (two parts).
- ChessBase, "25 Years Ago: Kramnik beats Kasparov" (Kramnik's team and the Berlin).
- ChessBase, "Anand on the World Championship in Bonn" (Anand on his 2008 preparation).
- GM Jan Markos, "The Winning Academy 19: Typical Mistakes when Analysing with an Engine" (ChessBase).
- GM Zaven Andriasian (Chessify blog), "7 exclusive grandmaster tips on how to find chess opening novelties".
- GM Leon Mendonca, ChessBase video feature on preparing openings for a tournament like a GM (Live Database, sidelines, engine use).
- Edward Winter, "The Marshall Gambit" (chesshistory.com).

### 4. Practice

**P1 (easy)**
Source: Anand vs Gelfand, World Championship match, Moscow 2012, game 8
FEN: `rn2r1k1/pp3p1p/3p2p1/2pP3P/2P5/2N5/PPKQ3P/1R3B1q w - - 0 17`
Side to move: White
Solution: 17.Qf2
Unique: yes (Stockfish +3.34; every other move is worse than -1.8)
Explanation: Anand's 3.f3 surprise led to a sharp position, and Black has just grabbed the h1-rook. 17.Qf2! traps the queen: g1, h2 and f3 are covered by the white queen, e4 by the knight, g2 by the bishop, and f1 is protected twice. White threatens 18.Bg2, winning the queen, and Black has nothing better than giving up more material; Gelfand resigned immediately. Opening lesson: when the opponent's prepared surprise has created a tactical position, count all the squares of a raiding queen before grabbing.

**P2 (easy)**
Source: Capablanca vs Marshall, New York 1918 (Ruy Lopez, Marshall's gambit)
FEN: `r1b2rk1/2p2ppp/p2b4/1p6/6nq/1BP2Q1P/PP1P1PP1/RNB1R1K1 w - - 3 15`
Side to move: White
Solution: 15.d4
Unique: yes for practical purposes (Stockfish +0.84; next best 15.Re4 +0.20)
Explanation: Facing a brand-new gambit, Capablanca did not try to refute it with greed. 15.d4! opens the c1-bishop, adds a defender to the dark squares and puts a pawn in the centre: the classical defence against an opening surprise is development plus central control. The game went 15...Nxf2 16.Re2! and Capablanca later won. Under pressure, the "boring" developing move is often the engine's first choice too.

**P3 (easy)**
Source: Deep Blue vs Kasparov, New York 1997, game 6
FEN: `r1bqkb1r/pp1n1pp1/2p1Nn1p/8/3P4/3B1N2/PPP2PPP/R1BQK2R b KQkq - 0 8`
Side to move: Black
Solution: 8...fxe6 9.Bg6+ Ke7
Unique: yes (Stockfish: 8...fxe6 +1.21; Kasparov's 8...Qe7 +1.96; 8...Qa5+ +2.32)
Explanation: Black is already worse, but the best defence is to take the knight at once and walk the king to e7, keeping the option of ...Nd5 and ...Kf7 regrouping. Kasparov's 8...Qe7, pinning the knight to make room on d8, gave White a free move (9.O-O) and annotators criticised it. Opening lesson: when you have walked into prepared tactics, cut your losses with the most concrete, least weakening move; do not "save" a tempo that costs your king.

**P4 (medium)**
Source: Kasparov vs Anand, PCA World Championship match, New York 1995, game 10
FEN: `r3kb1r/2p3pp/p1n1p3/1pn1P3/8/2Pq4/P1BN1PPP/R1BQ1RK1 b kq - 2 14`
Side to move: Black
Solution: 14...Qxc3 15.Nb3
Unique: yes (Stockfish +0.68; 14...Qd5 +1.73, 14...Qd7 +2.69)
Explanation: Kasparov has just played his prepared 14.Bc2!, attacking the queen. The only move is to take the pawn, after which White plays 15.Nb3 and later gives a rook. Anand found it; the alternatives give White a crushing attack without even sacrificing. Opening lesson: when you meet a prepared novelty, the greedy move is not automatically wrong; calculate concretely, because the "safe" retreats can be worse.

**P5 (medium)**
Source: Kasparov vs Anand, PCA World Championship match, New York 1995, game 10
FEN: `r3kb1r/2p3pp/p3p3/1p2P3/3n4/1Bq5/P4PPP/R1BQ1RK1 w kq - 1 17`
Side to move: White
Solution: 17.Qg4 Qxa1 18.Bxe6
Unique: yes (Stockfish +0.96; 17.Rb1 +0.29, 17.Bg5 +0.28)
Explanation: The heart of Kasparov's preparation: White ignores the attacked rook on a1. 17.Qg4! hits e6 and g7, and after 17...Qxa1 18.Bxe6 White's bishops and queen hunt the king stuck in the centre (19.Bh6 follows). Opening lesson: deep preparation often consists of one strategic insight (Black's king cannot castle) checked through every concrete line.

**P6 (medium)**
Source: Anand vs Gelfand, World Championship match, Moscow 2012, game 8
FEN: `rn1qr1k1/pp3p1p/3p2p1/2pP1b1n/2P3P1/2N2P2/PP1Q3P/RN2KB1R w KQ - 1 13`
Side to move: White
Solution: 13.Kd1
Unique: yes (Stockfish: 13.Kd1 +1.08; 13.Be2 +0.73; 13.Kf2 about -0.7; 13.Ne4 loses)
Explanation: Black has sacrificed the h5-knight for activity and checked from e8. The counter-intuitive king move is best: 13.Kd1! keeps the bishop free, prepares Kc2, and leaves Black's minor pieces hanging (g4xh5 and g4xf5 are both threats). 13.Be2 allows ...Qh4+ ideas, and 13.Kf2 walks into the open f-file and diagonals. Opening lesson: in sharp prepared lines, the king can be a defender; evaluate king safety by counting attackers, not by habits like "castle or block".

**P7 (medium)**
Source: Anand vs Gelfand, World Championship match, Moscow 2012, game 8
FEN: `rn1qr1k1/pp3p1p/3p2p1/2pP3n/2P3P1/2N2P2/PP1Q3P/1R1K1B1R b - - 0 14`
Side to move: Black
Solution: 14...Nf6
Unique: no (Stockfish 16 at depth 25: 14...Nf6 +1.07 and 14...Ng7 +1.25 are both reasonable; Gelfand's 14...Qf6? loses to 15.gxh5 Qxf3+ 16.Kc2 Qxh1 17.Qf2!, +3.37). Engine note: at lower depth with few lines the engine can briefly list 14...Qf6 first because it has not yet seen 15.gxh5; at depth 25 the trap is clear.
Explanation: The knight on h5 is attacked. The tempting 14...Qf6 looks active (it hits f3 and c3 and plans ...Qxf3+), but it walks into a queen trap. The sober retreat keeps Black only slightly worse. Opening lesson: after an opponent's surprise, the most "active" reply is often the one he prepared for. Check what happens when you win material, not only how to win it.

**P8 (medium-hard)**
Source: Karpov vs Kasparov, World Championship match, Moscow 1985, game 16
FEN: `r2qr1k1/5ppp/p4n2/1pbP1bB1/1n6/N1N2B2/PP1Q1PPP/3R1RK1 b - - 1 16`
Side to move: Black
Solution: 16...Nd3 17.Nab1 h6
Unique: no (Stockfish 16 at depth 25 rates three moves almost equally: 16...Qd6 -0.42, 16...Bd6 -0.35, 16...Nd3 -0.31; in the 16...Qd6 line the knight still lands on d3 a few moves later). Engine note: 16...Nd3 is not the engine's single top move; it is the thematic move the position is about.
Explanation: The famous "octopus" knight. On d3 it cannot be challenged by a pawn, it blocks White's d-file pressure, and it cuts White's position in two while the knight on a3 is still out of play (17.Nab1 is a sad admission). This is the strategic point of Kasparov's 8...d5 gambit: the pawn was given for squares and time. Opening lesson: when you play a gambit, know the target squares the gambit is played for; then occupy them.

**P9 (hard)**
Source: Karpov vs Kasparov, World Championship match, Moscow 1985, game 16 (position from the game after 11...Bc5)
FEN: `r1bqk2r/1p3ppp/p4n2/2bP4/1n6/N1N5/PP2BPPP/R1BQK2R w KQkq - 3 12`
Side to move: White
Solution: 12.Be3 Bxe3 13.Qa4+ Bd7 14.Qxb4
Unique: no (Stockfish: 12.Be3 +0.32, Karpov's 12.O-O +0.28)
Explanation: The theoretical antidote. The chess.com annotations of this game note that 11...Bc5 disappeared from top-level play because 12.Be3! lets White keep the extra pawn: the exchange of Black's active dark-squared bishop and the check on a4 pick up the b4-knight. The engine margin is small, but the point is strategic: a gambit lives on activity, so trade the active pieces while keeping the pawn. Opening lesson: to refute a surprise gambit, find the move that removes the compensation, not the one that grabs most.

**P10 (hard)**
Source: Fischer vs Spassky, World Championship match, Reykjavik 1972, game 6
FEN: `2r2qk1/r2n2p1/p3p2p/2pp4/8/Q3P3/PP2BPPP/2R2RK1 w - - 0 20`
Side to move: White
Solution: 20.e4 d4 21.f4
Unique: yes (Stockfish +0.45; next best 20.h3 +0.22)
Explanation: After the light-squared bishop exchange (Example 4), the plan is a central break. 20.e4! attacks the d5-pawn; if 20...dxe4 the c5-pawn is isolated and the Be2 comes to c4, and after Spassky's 20...d4 21.f4 the kingside majority rolls forward with e4-e5 and f4-f5. Opening lesson: a surprise opening is only half the job; you must know the middlegame plan of the structure it leads to.

**P11 (hard)**
Source: Caruana vs Vachier-Lagrave, Superbet Chess Classic Romania, Bucharest 2023
FEN: `r3r1k1/5pbp/3B2p1/2pP4/Pn2P1qP/2Nn1NP1/1P3P2/R2QR1K1 w - - 1 19`
Side to move: White
Solution: 19.Re3 Nxb2 20.Qb3
Unique: yes (Stockfish: 19.Re3 +2.49; 19.e5 +0.89; 19.a5 +0.15)
Explanation: Black's knights have invaded after the 3.h4 opening, threatening ...Nxe1 and ...Nxb2. 19.Re3! keeps the rook, attacks the d3-knight and guards the f3-knight. White is happy to give the b2-pawn, because after 20.Qb3 Black's knights are loose and White's d5/e4 centre and extra material decide. Opening lesson: when the opponent answers a trendy flank move with a counter-gambit, count the loose pieces; the side with the stable centre usually wins the tactics.

**P12 (hard)**
Source: Caruana vs Vachier-Lagrave, Superbet Chess Classic Romania, Bucharest 2023
FEN: `r3r1k1/5pbp/3B2p1/2pP4/Pn2P1qP/2N1RNP1/1n3P2/R2Q2K1 w - - 0 20`
Side to move: White
Solution: 20.Qb3 N2d3 21.e5
Unique: yes (Stockfish: 20.Qb3 +2.56; 20.Qe2 +1.01; 20.Qc1 -1.22)
Explanation: The queen attacks both knights, on b2 and on b4. Black's knights cannot both be kept safe, and the game continued 20...N2d3 21.e5, after which White's centre and pieces overwhelmed Black (resignation came at move 23). Opening lesson: a trend move is justified by concrete calculation in the middlegame it creates.

### 5. Checkpoint (test)

Pass: 12 of 16

**Engine-assisted preparation**

**C1 (conceptual)** You prepare a sharp line as White. Stockfish shows that the main line ends at move 26 in 0.00, and in that line White must find three only-moves in a row while Black has an easy perpetual check available at the end. The engine's second line at move 19 is +0.25 with a long middlegame. What is the professional decision?
A) Keep the main line; 0.00 is 0.00 and you have memorised the only-moves.
B) Treat the main line as a drawing line for situations where a draw suits you, and make the move-19 deviation your main weapon after checking it with a second engine and for natural human replies.
C) Drop the whole opening, because a 0.00 line means the opening gives nothing.
D) Play the main line anyway and hope the opponent has not seen the perpetual.
Answer: B
Why: Evaluation alone is not the decision; who has to find the only moves is. The main line is a risk only for you and a perpetual for him. The second line keeps a playable game with chances, which is what practical preparation aims for (Andriasian's advice to study secondary lines; Markos's warning against choosing by engine number).

**C2 (conceptual)** In a closed King's Indian-type structure from your repertoire, Stockfish says +0.15 for White. Leela's win/draw/loss output shows White winning much more often than Black. What is the best conclusion for your preparation?
A) Leela is wrong because it searches fewer positions; trust Stockfish only.
B) The position is objectively winning for White; memorise Leela's line to move 40.
C) The position is objectively close to equal but practically easier for White; study the plans Leela prefers and use Stockfish to blunder-check them tactically.
D) Neither engine helps in closed positions; use only master games.
Answer: C
Why: The engines measure different things. A small centipawn edge with lopsided winning chances points to a long-term, practical advantage in a slow position. Combine Leela's plans with Stockfish's tactical checking; disagreement is a signal to study, not to choose one engine blindly.

**C3 (position)**
Source: Kramnik vs Anand, World Championship match, Bonn 2008, game 3
FEN: `8/8/4pp1k/5b1p/P2q1P2/R2B1P2/1PK1Q2P/6r1 b - - 2 33`
Side to move: Black
Question: Anand's preparation has brought him a winning attack, and Kramnik has just blundered with 33.Bd3. Black is short of time. Find the fastest win.
Answer: 33...Bxd3+ 34.Rxd3 Qc4+ 35.Rc3 Qxe2+
Explanation: Taking on d3 deflects the rook, and the queen checks collect the e2-queen with a forced mate to follow (Stockfish: mate in 13). Anand, low on time, played 33...Bh3, which also wins (about -4.3) but more slowly. Lesson: preparation creates the position; it does not replace calculation. Keep enough clock to finish what your prep started.

**C4 (conceptual)** At move 15 of your main line your opponent plays a move you have never seen, instantly. Your files cover only the moves the engine liked. What is the best procedure?
A) Reply instantly with the move your engine recommended against a similar position in another line.
B) Spend real time now: identify what the new move changes (a square, a tempo, a pin), look for a sound, natural plan that keeps your structure, and avoid trying to refute it at all costs.
C) Offer a draw, since he is clearly in his preparation.
D) Play the sharpest possible reply, because a prepared opponent is usually worse once forced to think.
Answer: B
Why: A prepared novelty is designed to make you either panic or burn time on a refutation. The professional reply is to slow down, understand the change, and choose a playable, human-friendly continuation (this is exactly Markos's point about natural moves being missed by engine-only preparation). Anand's 14...Qxc3 (Practice P4) shows that sometimes the critical reply is also the right one, but only after checking it.

**Surprise weapons**

**C5 (conceptual)** Last round, you need to win with Black against a 2450 player known for very deep preparation in sharp Sicilians. Which surprise choice fits best?
A) A drawish system like the Berlin endgame, because it is the most solid surprise.
B) The sharpest main-line Sicilian, hoping he forgets one move.
C) A sound but rare system that leads to a rich, unbalanced middlegame you know well and that he has rarely faced.
D) An unsound gambit you looked at last night, because it is the biggest surprise.
Answer: C
Why: The surprise must fit the result you need (a win), devalue his strength (deep sharp prep), and lead to structures you understand better. The Berlin is a great surprise when a draw suits you (Kramnik with a match lead), not in a must-win game; an untested gambit surprises you as much as him.

**C6 (position)**
Source: Capablanca vs Marshall, New York 1918
FEN: `r1b2rk1/2p2ppp/p2b4/1p6/3P3q/1BP2Q1P/PP3nP1/RNB1R1K1 w - - 0 16`
Side to move: White
Question: Black's surprise gambit continues with 15...Nxf2. What is White's best reply?
Answer: 16.Re2
Explanation: The rook defends the second rank, attacks the f2-knight and keeps the queen on f3 guarding the kingside: Stockfish +1.51. 16.Qxf2 (about +0.9 at depth 26) also keeps an edge but lets Black's bishop and queen in with ...Bh2+ ideas. Unique: no (16.Qxf2 and 16.Bd2 are also good). Capablanca chose 16.Re2 and won. Lesson: against a surprise attack, cover the key line (the second rank) calmly instead of grabbing back material in a way that opens your king.

**C7 (conceptual)** Why was Kramnik's Berlin Defence such an effective match weapon in London 2000?
A) It was objectively winning for Black, as later engine analysis proved.
B) Kasparov had never seen the Berlin before the match.
C) It forced an immediate move repetition, so every Black game was a quick draw.
D) It took Kasparov out of dynamic, computer-prepared middlegames into a queenless structure where long-term understanding mattered, and Kramnik's team had studied that structure deeply.
Answer: D
Why: ChessBase's retrospective says the Berlin neutralised two of Kasparov's strengths, his attacking style and his computer-assisted preparation. It was not a forced draw or a win for Black; the endgames were long and complex, but Kramnik's side knew the plans (king to c8/b7, ...h6-h5, the knight's routes). Lautier suggested the line, and Kramnik used it in games 1, 3, 9 and 13.

**C8 (position)**
Source: Anand vs Gelfand, World Championship match, Moscow 2012, game 8
FEN: `rn1qr1k1/pp3p1p/3p2p1/2pP1b1n/2P3P1/2N2P2/PP1Q3P/RN2KB1R w KQ - 1 13`
Side to move: White
Solution: 13.Kd1
Question: After Anand's 3.f3 surprise, Gelfand has sacrificed a knight and checks with 12...Re8+. Choose:
A) 13.Kd1  B) 13.Be2  C) 13.Kf2  D) 13.Ne4
Answer: A
Explanation: Stockfish: 13.Kd1 +1.08, 13.Be2 +0.73, 13.Kf2 about -0.7, 13.Ne4 about -4.8. The king steps away to c2, keeps the bishop free, and keeps the double threat gxh5/gxf5. 13.Ne4 drops material to ...Bxe4, and 13.Kf2 puts the king on the open lines Black's pieces want. Lesson: in a prepared tactical melee, check every king move, including the "ugly" ones.

**Theoretical trends**

**C9 (conceptual)** You meet 1.d4 Nf6 2.c4 g6 3.h4 for the first time. Which statement best explains why the trend move works at elite level?
A) It wins by force against the Grünfeld according to engines.
B) It has a natural target (the fianchetto shelter), gains kingside space at low cost, keeps White's king and piece options flexible, and takes Black out of deep main-line theory.
C) It prepares a quick queenside castle and nothing else.
D) It works only because Black's players have not studied it, and it is objectively bad.
Answer: B
Why: Neural-network engines popularised the rook-pawn advance as a low-cost space gain against targets like a fianchetto (Sadler; ChessBase AI survey). Stockfish does not rank 3.h4 as the best move (about +0.4 for the normal moves), so it is neither a forced win nor a blunder; it is a sound, practical way to reach fresh positions.

**C10 (position)**
Source: Caruana vs Vachier-Lagrave, Superbet Chess Classic Romania, Bucharest 2023
FEN: `r3r1k1/5pbp/3B2p1/2pP4/Pn2P1qP/1QNnRNP1/5P2/R5K1 w - - 2 21`
Side to move: White
Question: White is two pawns up with a strong centre; Black's knights are on d3 and b4. Find the strongest continuation.
Answer: 21.Bxc5 Bxc3 22.Qxc3
Explanation: 21.Bxc5! removes another pawn and attacks the b4-knight; after 21...Bxc3 22.Qxc3 the loose knights and Black's lack of pawns tell (Stockfish +3.06). Unique: no; Caruana's 21.e5 (+2.32) also wins comfortably. Lesson: once a trend opening has produced a material and central edge, convert by collecting loose material, not by chasing a direct mate.

**C11 (conceptual)** The Kasparov Gambit (8...d5) won a famous world championship game in 1985 but disappeared from elite play soon after. What is the most accurate explanation?
A) It was proven to lose by force for Black.
B) White found ways to keep the extra pawn while neutralising Black's activity (for example 11.Bc4, or 11.Be2 Bc5 12.Be3), so Black's practical compensation vanished.
C) FIDE rules changed after 1985.
D) Kasparov stopped playing the Sicilian.
Answer: B
Why: Modern engines rate the gambit as dubious but not losing (about +0.4 for White). A surprise weapon depends on the opponent not knowing the antidote; once the antidote (keep the pawn, trade the active pieces) is public, a slightly worse position without compensation is not worth playing. That is the life cycle of a trend.

**C12 (position)**
Source: Kasparov vs Anand, PCA World Championship match, New York 1995, game 10
FEN: `r2qkb1r/2p2ppp/p1n1b3/1pn1P1N1/3p4/1BP5/PP1N1PPP/R1BQ1RK1 b kq - 1 11`
Side to move: Black
Question: White has played the famous 11.Ng5. Anand replied 11...dxc3 and walked into Kasparov's prepared attack. What does Stockfish 16 rate as Black's best reply?
Answer: 11...Qxg5 12.Qf3 O-O-O 13.Bxe6+ fxe6 14.Qxc6
Explanation: Taking the knight at once (Stockfish 0.00) gives Black a sound position; 11...Bd5 is about +0.35 and the game's 11...dxc3 about +0.48. Black gives back material on c6 but gets a safe king and active pieces. Lesson: today's engines constantly re-evaluate famous prepared lines; before you play a celebrated novelty, check whether the defence has been found since.

**Anti-computer strategies**

**C13 (conceptual)** What is the most important lesson of Deep Blue vs Kasparov, 1997, game 6, for a player choosing anti-preparation lines?
A) Never play the Caro-Kann against strong opponents.
B) Computers cannot play sacrifices, so they should be provoked.
C) An "anti-computer" or anti-preparation choice must still be objectively sound; if a line is known to be bad, assume the opponent knows the refutation.
D) Closed positions are always better than open ones.
Answer: C
Why: Kasparov chose a dubious line (7...h6) to take the machine out of its comfort zone, but 8.Nxe6 was a known refutation (claimed to be in Deep Blue's book; modern engines find it without one). Being unusual is not a substitute for being sound.

**C14 (position)**
Source: Tal vs Larsen, Candidates match, Bled 1965, game 10
FEN: `rqb2rk1/3nbppp/p2pp3/6P1/1p1BPP2/2NB1Q2/PPP4P/2KR3R w - - 0 16`
Side to move: White
Solution: 16.Ne2
Question: Tal played the famous 16.Nd5!?, a sacrifice that has been analysed for decades and won the deciding game. What is the most accurate modern assessment?
A) 16.Nd5 is the strongest move and wins by force.
B) 16.Nd5 is objectively dubious (Stockfish about -1.1), while the quiet 16.Ne2 keeps an edge (about +0.5); Tal's choice was a practical decision that set an opponent without engine help very hard problems.
C) All White moves are equal; the position is a dead draw.
D) 16.Ne2 loses a piece to ...b3.
Answer: B
Why: Engines show that the sacrifice should not work, yet it worked over the board. Today an engine-prepared opponent would know this kind of objectively unsound idea in advance, so the modern anti-computer approach is different: choose sound positions with many plans instead of speculative sacrifices that a computer-checked opponent can refute.

**C15 (conceptual)** Your opponent is a teenager with excellent computer preparation in the main lines of the Najdorf, but limited experience in slow positions. You are White. Which approach is the most practical?
A) Enter the longest forcing main line of the English Attack and try to out-memorise him.
B) Choose a sound, slower system against the Sicilian that you know deeply (for example a Rossolimo or a quiet set-up), reaching a structural middlegame where plans matter more than memory.
C) Play an unsound gambit on move 2 to take him out of book.
D) Offer an early draw.
Answer: B
Why: This is the practical meaning of anti-computer strategy among humans: move the game out of his deepest files without giving up soundness, into positions you understand better. Carlsen's Trompowsky and Colle (2016) and his 4.Nd3 against the Petroff (2018) follow the same logic. Option C fails the soundness test (see C13).

**C16 (conceptual)** In Kasparov vs Deep Blue, 1997, game 1, Kasparov opened with 1.Nf3, 2.g3 and 3.b3 and kept the pawns on d3 and e3 for a long time. Which statement best explains this choice?
A) He wanted a forced, tactical game where his calculation was faster than the computer's.
B) He aimed for a flexible, closed structure with long-term plans, where the machine's tactical strength mattered less and its strategic commitments (like ...g5) could become targets.
C) It was a well-known way to force a draw.
D) He hoped the computer would blunder a piece in the opening.
Answer: B
Why: Closed, flexible structures were Kasparov's anti-computer recipe in that game: Deep Blue committed to ...g5 and later ...g4, and Kasparov's 30.f4! exchange sacrifice (Example 8) exploited the long-term structure. The same idea, played against booked-up humans, is to aim for flexible positions where understanding counts more than calculation and memory.


---

## Topic: Elite-Level Play  (Level 4 FIDE & Competitive, site id l4m2)

Engine notes in this topic: all evaluations are Stockfish 16 at depth 22 (24 where stated), written from White's point of view (+ = White better, - = Black better). Every game was replayed move by move from a published score; every FEN below was taken from that replay.

### 1. Lesson

**Part 1: Converting tiny advantages**
- Board: FEN: `6r1/1pp5/p2bk3/4pp2/8/2P2PP1/PP3B2/3R1K2 b - - 6 28`  (side to move: Black)
- Source: Eugene Znosko-Borovsky vs Alexander Alekhine, Paris 1933, round 4 (0-1)
- Moves to show: 28...b5 29.b3 a5 30.Kg2 a4 31.Rd2 axb3 32.axb3 Ra8 33.c4 Ra3 34.c5 Be7 35.Rb2 b4 36.g4 f4 37.Kf1
- Text:

Look at the material: rook and bishop each, six pawns each, no queens. A club player calls this "equal" and offers a draw. Alekhine saw three small, permanent plus points: his king is already centralised on e6 while White's sits on the edge; his e5/f5 pawns take space and squares (d4, f4); and White's pawns on f3/g3 have been loosened by the earlier ...h5-h4xg3, so the h-file and g3 are potential targets. None of these wins by force. Converting this kind of edge is a process, and Mikhail Shereshevsky's *Endgame Strategy* (new edition, New In Chess 2022) names the four rules that run it: centralise the king, the principle of two weaknesses, "do not hurry", and thinking in schemes.

**Two weaknesses.** One weakness can usually be defended: the defender parks pieces next to it and holds. The winning method is to open a second front far away, so the defending pieces have to cover two places at once. Alekhine had already provoked g3 and opened the h-file (the first "front"). Now 28...b5! starts the second: ...a5-a4 opens the a-file for the rook. White's own reaction (29.b3?!, a pawn move on the side where he is weaker) only gives more targets. After 31...axb3 32.axb3 Ra8 the rook goes to a3 and attacks b3/c3, while the king and the f/e pawns keep White's bishop and king tied to the kingside. Notice that Black does not calculate a win at move 28: he creates a position where White has more to defend than he has pieces to defend with.

**Do not hurry.** Between the decisive break and the first plan there are many "quiet" moves (...Rg8, ...Bd6, ...Rh8 and back) whose only purpose is to improve, to take away squares and to see whether the opponent weakens himself. Shereshevsky's point is that in a position without counterplay, every useful waiting move costs you nothing and costs the defender nerves and clock time. You only start forcing play (exchanges, pawn breaks) when every piece stands on its best square. Then 36.g4 f4! (fixing White's kingside pawns on light squares and burying the f2-bishop) is a typical finishing touch: restriction first, then invasion.

**How strong players think.** They ask: (1) What exactly is my advantage, and is it static (structure, better king, better minor piece) or dynamic (a lead in development that will vanish)? Static edges reward patience; dynamic ones must be used at once. (2) Where is the opponent's first weakness, and where can I make a second one? (3) Which trades help me? Trade the defender of a weakness, trade the opponent's active piece, keep your own best piece. (4) Can I transform the advantage into a different, cleaner one (an extra pawn into a passed pawn, a better bishop into a won king-and-pawn ending)?

**Typical mistakes.** Rushing a pawn break before the pieces are ready; trading the wrong pieces (for example the rook that was attacking the weakness); attacking a single weakness again and again while the opponent defends it comfortably; and pushing pawns on the side where you are weaker, which gives the opponent targets (White's 29.b3).

- Remember:
  - A tiny static edge is converted by a process, not a combination: king up, pieces to best squares, then a second front.
  - One weakness can be defended; two weaknesses far apart usually cannot (Shereshevsky's principle of two weaknesses).
  - "Do not hurry": if the opponent has no counterplay, make every useful improving move before you force matters.
  - Before every exchange ask: does this trade remove a defender, or one of my attackers?
  - Restrict before you invade: take squares from the opponent's pieces (36...f4) so the defence cannot regroup.

**Part 2: High-level prophylaxis**
- Board: FEN: `r1rq1bk1/1n1b1p1p/3p1np1/1p1Pp3/1Pp1P3/2P1BNNP/R2Q1PP1/1B2R1K1 w - - 2 24`  (side to move: White)
- Source: Anatoly Karpov vs Wolfgang Unzicker, Nice Olympiad 1974 (1-0)
- Moves to show: 24.Ba7 Ne8 25.Bc2 Nc7 26.Rea1 Qe7 27.Bb1 Be8 28.Ne2 Nd8 29.Nh2 Bg7 30.f4 f6 31.f5 g5
- Text:

This is perhaps the most quoted prophylactic move in modern chess. A closed Ruy Lopez: the centre is locked (d5/e4 against d6/e5), Black has played ...c4 and gained the d3 square, and the only open line is the a-file. Black's whole plan is obvious once you ask the right question: "What does my opponent want?" Black wants to trade on the a-file (...Rxa2 and ...Ra8), because exchanging the heavy pieces removes White's only way to exploit his space.

24.Ba7! takes the a7/b8 squares from Black's rooks and blocks the file from inside. The bishop cannot be attacked by a pawn, cannot easily be won, and Black's rooks on a8 and c8 suddenly have nothing to do. White did not attack anything; he simply took away the opponent's only plan. Stockfish 16 at depth 26 agrees it is clearly the best move here (about +0.9, against about +0.2 for 24.Rc2, 24.Rxa8 or 24.Ng5; at low depth the engine does not yet see this), but the engine number undersells the practical point: after Ba7 Black has no active plan at all, and a position without a plan is very hard to defend for 20 more moves.

Then Karpov switches fronts (two weaknesses again): doubled rooks keep the a-file, the knights regroup (Ne2, Nh2), and 30.f4/31.f5 gains space on the kingside, where his pieces are now better placed. Black ends up with pieces on the back rank and no breaks. This is the Karpov "boa constrictor" style: restriction first, then a slow switch to the other wing.

**Prophylactic thinking (Dvoretsky).** Mark Dvoretsky made this habit the backbone of his training method, using Karpov's games as his model material (see the chess.com article "The Most Important Concept in Chess" and Dvoretsky and Yusupov's *Positional Play*). The routine is: after every opponent move, and before choosing your own, ask what the opponent would play if it were his move again. If his idea is strong, look for a move that prevents it while improving your position. Shereshevsky (*Endgame Strategy*) frames the same question, "What would the opponent do, if it were his move?", and calls the resulting instinct a "sense of contrariness". Jacob Aagaard's three questions from the *Grandmaster Preparation* series put it third in his checklist: where are the weaknesses, what is the worst piece, and what is the opponent's idea?

**Three levels of prophylaxis.** (1) Stop a tactical threat (the everyday level). (2) Stop a plan or a pawn break before it starts (24.Ba7 against the a-file exchanges; ...a6 against Nb5 in the Najdorf). (3) Restriction: reduce the opponent's choices over many moves, Nimzowitsch's "restrain, blockade, destroy" from *My System*, Petrosian's and Karpov's speciality.

**Typical mistakes.** Prophylaxis for its own sake: a passive move that stops nothing important. Ignoring your own plan entirely; the best prophylactic moves also improve your position (Ba7 also eyes b6/c5). Preventing the opponent's second-best plan while his main idea is untouched.

- Remember:
  - Before every move, ask "What would my opponent do if it were his move?"
  - The best prophylaxis kills the opponent's only active plan and improves a piece at the same time.
  - Against a space advantage the defender wants exchanges; the side with space should avoid them (24.Ba7).
  - After restriction, switch to the other flank: prophylaxis and the two-weakness principle work together.
  - An engine may rate prophylactic moves only slightly higher than others; their real value is practical: no counterplay for the opponent.

**Part 3: Mastery of varied structures**
- Board: FEN: `2r2qk1/r2n2p1/p3p2p/2pp4/8/Q3P3/PP2BPPP/2R2RK1 w - - 0 20`  (side to move: White)
- Source: Robert Fischer vs Boris Spassky, World Championship, Reykjavik 1972, game 6 (1-0)
- Moves to show: 20.e4 d4 21.f4 Qe7 22.e5 Rb8 23.Bc4 Kh8 24.Qh3 Nf8 25.b3 a5 26.f5 exf5 27.Rxf5 Nh7
- Text:

Strong players do not memorise moves; they memorise structures and the plans that belong to them. Black has the hanging pawns c5/d5 (plus an e6 pawn after 19...fxe6). Hanging pawns are a dynamic asset while they stand side by side: they control b4, c4, d4, e4 and can advance to open lines. They become a liability when the opponent can force one of them forward, because the advanced pawn leaves holes behind it.

Fischer's 20.e4! (engine's choice, +0.53; 20.h3 only +0.24) is the classic method. It attacks d5 and forces a decision. If Black takes on e4 he gets an isolated c5 and e-pawn; so 20...d4 is natural, giving Black a protected passed pawn. But look what White gains: the e4 square and the light squares around Black's king, a target on e6, and the chance to build f4-e5 (21.f4!, 22.e5) which fixes Black's e6 pawn and shuts Black's queen and knight out of the kingside. The passed d4-pawn looks strong, but White's bishop and queen cover d3, so it never advances: a static asset that does nothing while the game is decided on the kingside. Meanwhile 23.Bc4 hits e6 and 26.f5 opens the f-file for the attack. Fischer transformed the structure (hanging pawns) into a new one (protected passer for Black, mobile e/f majority for White) in which his pieces worked and Black's did not.

**The structure toolkit every 1900+ player needs** (the full list is in the Notes):
- Isolated queen's pawn (IQP): the side with the isolani wants activity, the d4-d5 break and a kingside attack; the opponent wants to blockade d5 (ideally with a knight) and trade minor pieces, then attack the pawn in the endgame.
- Carlsbad (QGD Exchange): White's minority attack b4-b5 creates a weak c-pawn; Black seeks ...Ne4/...f5 or kingside play.
- Hanging pawns: as here, attack them with pieces and force one forward; the owner aims for a timely ...d4 or ...c4 with tactics.
- Maroczy bind and Hedgehog: space against flexibility; the defender waits for ...b5 or ...d5.
- Closed King's Indian: a race, White on the queenside (c5), Black on the kingside (...f5-f4, ...g5).

**Typical mistakes.** Treating every structure with the same plan; making a pawn move that changes the structure without asking who benefits (for example, letting hanging pawns become a protected passer without getting something bigger in return); trading the wrong minor pieces (in IQP positions every minor-piece trade helps the side playing against the isolani).

**How to study it.** Take one structure at a time, play through 10 to 15 model games quickly, and write down the plans for both sides. Recommended: Mauricio Flores Rios, *Chess Structures: A Grandmaster Guide* (Quality Chess), and John Watson, *Secrets of Modern Chess Strategy* for how modern players break the old rules.

- Remember:
  - Identify the structure first; the plan comes from the pawns, not from the opening name.
  - Hanging pawns: force one of them to advance, then use the holes it leaves.
  - IQP: owner wants pieces, activity and d4-d5; opponent wants trades and a blockade on d5.
  - A change in structure is a transformation: only accept it if your pieces work better afterwards.
  - Study structures through model games, not lists of rules.

**Part 4: Dynamic positions**
- Board: FEN: `3rq1k1/4rppp/2n3b1/pp2P3/2pP1QB1/P1P1R3/1B4PP/4R1K1 b - - 3 25`  (side to move: Black)
- Source: Samuel Reshevsky vs Tigran Petrosian, Candidates tournament, Zurich 1953 (1/2-1/2)
- Moves to show: 25...Re6 26.a4 Ne7 27.Bxe6 fxe6 28.Qf1 Nd5 29.Rf3 Bd3 30.Rxd3 cxd3 31.Qxd3 b4
- Text:

White has a classic plan: the passed e5-pawn is ready to advance with d4-d5 and e5-e6, supported by the rooks and the strong bishop on g4. Static factors (material, structure) are roughly balanced; the danger is dynamic: White's pawns are about to roll. Petrosian's 25...Re6! gives up the exchange to stop that. After 27.Bxe6 fxe6 the e-pawns are blocked for good, White has lost his best minor piece (the light-squared bishop), and Black's knight lands on d5, an unassailable square from which it covers e3, f4, c3 and b4. Black's light-squared bishop has no opponent and joins the blockade from d3. Mikhail Tal called it a purely positional sacrifice that made a lasting impression on him (quoted in ChessBase India's Petrosian article); Vassilios Kotronias, in *The Exchange Sacrifice according to Tigran Petrosian* (Russell Enterprises, 2022), judges that White has no real advantage after either recapture on e6.

The engine agrees the sacrifice is Black's best move here (+0.92 for White after 25...Re6; 25...Ra7 +1.25, 25...h6 +2.03). Note the honesty of the number: White is still a little better on paper, yet the game was drawn because White's rooks had no open files to use. Then 30.Rxd3! is White's own counter-sacrifice: returning the exchange to remove the dominant bishop. In dynamic positions both sides must be ready to give material back when a piece becomes too strong.

**Static vs dynamic factors.** Static factors last: material, pawn structure, weak squares, the better minor piece. Dynamic factors are temporary: lead in development, initiative, activity, king safety at this moment, the move order. Mihai Suba's *Dynamic Chess Strategy* argues that positions are rarely "static": a structure is only good or bad depending on what the pieces can do with it. The practical rule is: if your advantage is dynamic, act now, before it evaporates; if it is static, slow down and prevent counterplay.

**When is an exchange sacrifice right?** Typical justifications: you win a pawn or two with it; you destroy the opponent's structure or king cover; you eliminate his best minor piece; your minor piece gets a permanent outpost; the opponent's rooks have no open files. If none of these applies, keep the material.

**Initiative.** The initiative is the ability to make threats that dictate the opponent's replies. It is worth material only as long as it continues: each move must create a new problem. Boris Gelfand's *Dynamic Decision Making in Chess* shows how top players decide between keeping the initiative and cashing it in for a static plus (for example, transforming an attack into a better endgame).

- Remember:
  - Static factors last; dynamic factors disappear. Use dynamic edges immediately.
  - The exchange is not a fixed 2 points: a dominant minor piece plus blockade can outweigh a rook with no open file.
  - Ask what the opponent's most dangerous plan is (here e5-e6); sometimes material is the cheapest price to stop it.
  - Be ready to return material (30.Rxd3) to remove a piece that dominates you.
  - The initiative must be fed with new threats; when it stalls, convert it into something lasting.

### 2. Examples

**Example 1: Opposite bishops, two passed pawns far apart**
Source: Veselin Topalov vs Alexei Shirov, Linares 1998 (0-1). Position after 47.Kg1, as published in a TalkChess engine-test thread ("Pos.2 Topalov-Shirov, Linares 1998"); Tim Krabbé ranks 47...Bh3 second in his list of the most fantastic moves ever played.
FEN: `8/8/4kpp1/3p1b2/p6P/2B5/6P1/6K1 b - - 0 47`
Side to move: Black
Solution: 47...Bh3 48.gxh3 Kf5 49.Kf2 Ke4 50.Bxf6 d4 51.Be7 Kd3 52.Bc5 Kc4 53.Be7 Kb3
Why this example: Black is two pawns up but opposite-coloured bishops normally draw because the defender's king blocks one passer and the bishop stops the other. Shirov transforms the advantage: the bishop is sacrificed so that the king reaches e4 a tempo faster, the d-pawn and a-pawn become two passed pawns on far-apart files, and White's bishop cannot stop both while his king is cut off on the kingside. It is the principle of two weaknesses in its purest endgame form: one passed pawn draws, two widely separated ones win. Stockfish: 47...Bh3 -5.67 at depth 26 and -6.06 at depth 30; every other move about -1.0 (a draw in practice). Unique: yes. Engine note: at depth 22 Stockfish does not yet find 47...Bh3 (it shows 47...Bc2 -1.12); the move only appears with deeper search, which is exactly why it is famous.

**Example 2: The right trade at the end of a squeeze**
Source: Milan Vukic vs Dusan Davcevski, Yugoslav Championship, Bjelovar 1979 (1-0) (used in Lichess "Principle of Two Weaknesses" teaching study)
FEN: `2r5/2k1n2p/P1p3b1/2PpNp2/1N1P1P2/4P3/3K4/7R w - - 2 45`
Side to move: White
Solution: 45.Nxg6 hxg6 46.Rh7 Kd7 47.a7 Ke6 48.Rxe7+
Why this example: White created weakness one (the blockaded a6 passer tying Black's king and rook) and weakness two (the h-file after h4-h5). Now the strong e5-knight is traded for Black's bishop, the piece guarding the light squares and the e7-knight's support. After hxg6 the rook enters h7, attacks e7 and supports a7; Black's few pieces cannot cover both the queenside and the seventh rank. Trading a good piece is right when it removes the last defender. Unique: no. Stockfish rates 45.Kc2 (+5.53) and 45.Nxg6 (+5.50) equally winning; the example is about the method, not a unique move.

**Example 3: Prophylactic regrouping before the opponent's plan starts**
Source: Samuel Reshevsky vs Tigran Petrosian, Zurich Candidates 1953 (1/2-1/2)
FEN: `3rq1k1/5ppp/2n1r1b1/pp2P3/P1pP1QB1/2P1R3/1B4PP/4R1K1 b - - 0 26`
Side to move: Black
Solution: 26...Ne7 27.Bxe6 fxe6 28.Qf1 Nd5 29.Rf3 Bd3 30.Rxd3
Why this example: After 25...Re6 26.a4 Black does not grab the a-pawn (26...bxa4 is +1.27) or push (26...b4 +0.99). He asks what White wants: to open lines for the rooks and to use the f-file and e3. 26...Ne7! heads for d5, from where the knight covers e3, f4, c3 and b4 and cannot be challenged by any White minor piece once the g4-bishop has taken on e6. The blockade is built before White's play begins. Stockfish: +0.25 (best), next best +0.99. Unique: yes by a clear margin.

**Example 4: Restriction: take squares, then win**
Source: Eugene Znosko-Borovsky vs Alexander Alekhine, Paris 1933 (0-1)
FEN: `8/2p1b3/4k3/2P1pp2/1p4P1/rP3P2/1R3BK1/8 b - - 0 36`
Side to move: Black
Solution: 36...f4 37.Kf1 Ra1+ 38.Ke2 Rc1 39.Ra2
Why this example: Black's f-pawn could capture on g4, but 36...f4! is a restriction move: it fixes g4 and f3 on light squares, takes e3 and g3 from White's king and bishop, and leaves the f2-bishop with nothing to do. With White's pieces stuck, the rook invades along the first rank and Black's king walks to d5-e4. Stockfish: -2.61 for 36...f4; 36...fxg4 only -1.57. Unique: yes.

**Example 5: The IQP blockade: recapture with the piece**
Source: Emanuel Lasker vs Jose Raul Capablanca, World Championship, Havana 1921, game 10 (0-1)
FEN: `2r2rk1/pp2bpp1/4pn1p/qb1BN3/3P3B/2N5/PPQ2PPP/3RR1K1 b - - 0 17`
Side to move: Black
Solution: 17...Nxd5 18.Bxe7 Nxe7 19.Qb3 Bc6 20.Nxc6 bxc6 21.Re5 Qb6 22.Qc2 Rfd8 23.Ne2 Rd5 24.Rxd5 cxd5
Why this example: Against an isolated d4-pawn the key square is d5. 17...exd5? would give up that square and leave White's pieces active (Stockfish +2.09). 17...Nxd5! keeps a piece on the blockade square and invites more minor-piece trades, each of which reduces White's attacking chances and makes the d4 pawn weaker. Capablanca then traded into a heavy-piece position where the d4 pawn and White's queenside became two targets (31...a5 and ...axb3 followed later). Stockfish: 17...Nxd5 -0.39. Unique: yes.

**Example 6: Good trade: give up the blockader to attack the light squares**
Source: Anatoly Karpov vs Garry Kasparov, World Championship, Moscow 1985, game 4 (1-0)
FEN: `2r3k1/ppr2pp1/1q2bb1p/3p4/3N4/4P3/PP1RBPPP/1Q3RK1 w - - 7 21`
Side to move: White
Solution: 21.Nxe6 fxe6 22.Bg4 Rc4 23.h3 Qc6 24.Qd3 Kh8
Why this example: Black has an IQP on d5 and White's knight blockades on d4: textbook says keep the blockader. Karpov judged concretely: the e6-bishop was Black's only defender of the light squares around his king. After 21.Nxe6! fxe6 Black's e6 pawn is a new target, and White's light-squared bishop and queen (Bg4, Qb1-d3, later Bh5-g6) attack e6, g6 and h7 while Black's dark-squared bishop cannot help. Rules about structures are guidelines; the trade that removes the opponent's key defender is the right one. Stockfish: +0.25 for 21.Nxe6, next best +0.02. Unique: yes (small margin).

**Example 7: Initiative worth a rook**
Source: Garry Kasparov vs Veselin Topalov, Wijk aan Zee 1999 (1-0)
FEN: `b2r3r/k4p1p/p2q1np1/NppP4/3p1Q2/P4PPB/1PP4P/1K1RR3 w - - 1 24`
Side to move: White
Solution: 24.Rxd4 cxd4 25.Re7+ Kb6 26.Qxd4+ Kxa5 27.b4+ Ka4 28.Qc3 Qxd5
Why this example: Black's king on a7 has left its pawn cover and White's pieces are aimed at it, but Black is about to consolidate with ...Kb6 and ...Bxd5. A slow move lets the dynamic factors disappear. 24.Rxd4!! opens the c5-pawn's diagonal and the e-file and drags the king into the open; the follow-up king hunt (up to 33.c3+ and 36.Bf1!) is Kasparov's most famous game. Honest engine note: Stockfish at depth 22 makes 24.Rxd4 the best move (-0.40) but finds that Black could have held with exact defence later; alternatives such as 24.Nc6+ (-1.00) or 24.Qxd6 (-1.10) are clearly worse. Lesson: when the dynamic factors are about to vanish, the most forcing move is often also the objectively best one, even if it is not a forced win.

**Example 8: The passed pawn plus initiative**
Source: Mikhail Botvinnik vs Jose Raul Capablanca, AVRO tournament, Netherlands 1938 (1-0)
FEN: `8/p3q1kp/1p2Pnp1/3pQ3/2pP4/1nP3N1/1B4PP/6K1 w - - 5 30`
Side to move: White
Solution: 30.Ba3 Qxa3 31.Nh5+ gxh5 32.Qg5+ Kf8 33.Qxf6+ Kg8 34.e7 Qc1+ 35.Kf2 Qc2+
Why this example: Botvinnik's whole game was a dynamic trade-off: he let Black win the a4-pawn and occupy b3 while he built the centre (f3, e4, e5, f4-f5). Now the static picture (Black's queenside pawns) no longer matters. 30.Ba3!! deflects the queen from the e7-blockade, 31.Nh5+ removes the g6 pawn's guard of f6, and the e-pawn queens or wins decisive material; Black's checks run out on h5. Stockfish: +5.23, next best +2.76. Unique: yes.

### 3. Notes

**A. Converting tiny advantages**

Definitions. A "tiny" advantage is a small, usually static, edge: a better king, a better minor piece, a healthier structure, more space, one weak enemy pawn. It does not win by force; it wins by accumulation.

Recognition signs: the opponent has no active plan; your king is closer to the centre; you have one target (a weak pawn or square) that he can just about defend; the position is closed enough that he cannot generate tactics.

Shereshevsky's method (*Endgame Strategy*, New In Chess, new edition 2022): four principles: centralise the king; the principle of two weaknesses; "do not hurry"; think in schemes (plan where each piece belongs before moving it).

Step-by-step checklist used by strong coaches:
1. Name the advantage precisely and decide if it is static or dynamic.
2. Kill counterplay first (prophylaxis): which pawn break or piece activation does the opponent need? Stop it.
3. Improve the worst-placed piece (Aagaard's second question, *Grandmaster Preparation*). One bad piece is often the whole difference.
4. Fix the first weakness and tie the defender's pieces to it.
5. Open a second front on the other flank (pawn lever, rook lift, king march).
6. Only now force matters: break, exchange, invade.
7. Throughout, choose trades deliberately (see below) and look for transformations.

Good vs bad trades:
- When ahead in material: trade pieces, not pawns.
- Trade the opponent's best piece and his defenders of weaknesses; keep your attackers of those weaknesses.
- With opposite-coloured bishops: in an endgame they favour the defender; in a middlegame they favour the attacker (each side defends squares the other attacks).
- The side with more space avoids trades; the cramped side seeks them.
- Against an IQP, trade minor pieces; with an IQP, avoid them.

Transformation of advantages: one advantage can be exchanged for another more suitable one: an extra pawn into an outside passed pawn; a better bishop into a won king-and-pawn ending; an attack into a winning endgame; two pawns up with opposite bishops into two widely separated passers (Topalov-Shirov, 47...Bh3!!). The condition: the new advantage must be easier to win with than the old one.

Do not hurry, in practice: repeat moves once or twice to reach the time control; make "free" improving moves (king a square closer, a rook to the better file); give the opponent the chance to weaken himself (Znosko-Borovsky's 29.b3?!). Carlsen's long grinds, such as his win against Anand in game 5 of the Chennai 2013 World Championship, look exactly like this: small pressure, many useful moves, the opponent eventually errs under pressure.

Typical mistakes: premature pawn breaks; exchanging into a pawn ending without counting; attacking one weakness forever; allowing counterplay "because I'm better anyway".

How to train it: play out slightly better endgames (good knight vs bad bishop, rook endings with a weak pawn) against a training partner or an engine at a fixed level; record which of the four principles you used at each phase.

**B. High-level prophylaxis**

Definitions. Prophylaxis is any move whose main purpose is to prevent the opponent's idea. Nimzowitsch (*My System*) introduced the systematic idea of prophylaxis, overprotection of key points, and restraint/blockade. Petrosian and Karpov made it the core of their styles; Dvoretsky turned it into a teachable thinking habit ("prophylactic thinking"), with Karpov's games as his model material.

The question: "What would my opponent do if it were his move?" (phrasing as in Shereshevsky's *Endgame Strategy*; Dvoretsky and Yusupov, *Positional Play*; Aagaard's third question: what is the opponent's idea?).

Recognition signs that prophylaxis is needed: the opponent has exactly one active plan (one open file, one pawn break, one good outpost); you have a long-term static advantage and no immediate win; the position is closed and plans take many moves to execute.

Method:
1. List the opponent's candidate plans (breaks, piece routes, exchanges).
2. Rank them: which one would actually solve his problems?
3. Find a move that prevents it AND improves your position (24.Ba7 also eyes b6/c5; 26...Ne7 also blockades).
4. If you cannot prevent it, prepare so that it fails tactically (overprotection).
5. After the restriction, start your own plan on the other flank.

Restriction and space: space is useful only if the cramped side's pieces have no squares. Gain space with pawns (Karpov's 13.d5, 31.f5), then take the remaining squares with pieces. The cramped side needs exchanges and pawn breaks; the side with space prevents both.

Worst-placed piece: often the best prophylactic move is just improving your worst piece to a square where it also covers the opponent's entry points.

Typical mistakes: passive "prophylaxis" that stops nothing; reacting to the opponent's second-best idea; forgetting your own plan for too long and letting the opponent regroup.

How to train it: in your own games, at every move write down what the opponent wanted; compare with the game. Solve "what is the opponent threatening?" exercises from Dvoretsky's books before looking for your own move.

**C. Mastery of varied structures**

Isolated queen's pawn (IQP). Owner: active pieces, outpost on e5 (or e4 for Black), rook lifts, Bc2/Qd3 battery, the d4-d5 break to open lines. Opponent: blockade d5 (knight is the ideal blockader, Nimzowitsch), trade minor pieces, attack d4 in the endgame. Model games: Lasker-Capablanca 1921 (game 10); Karpov's and Kasparov's games on both sides of the IQP; Karpov-Kasparov 1985 (game 4) shows the exception (21.Nxe6!).

Hanging pawns (c+d pawns side by side, no neighbours). Owner: keep them abreast, push only when it wins something (a tactical ...d4 or ...c4). Opponent: pressure them with rooks and minor pieces; force one forward and occupy the hole (Fischer-Spassky 1972, game 6).

Carlsbad (QGD Exchange: White d4/e3 vs Black c6/d5). White: minority attack b4-b5 to create a weak c-pawn or isolated d-pawn; Black: ...Ne4, ...f5, kingside play, or the ...b5 counter-blockade. Model: Petrosian-Rossetto, Portoroz 1958 (13.b4, 15.a4, 17.b5).

Maroczy bind (White pawns c4+e4 vs Sicilian). White restricts ...b5 and ...d5; Black plays for ...a5, ...Nc5, ...f5 or the trade of dark-squared bishops; simplification helps the cramped side.

Hedgehog (Black pawns a6, b6, d6, e6). Black waits behind a compact wall and breaks with ...b5 or ...d5 when White overextends; White must avoid premature attacks and keep control of d5.

Closed King's Indian (d5/e4 vs d6/e5). Opposite-wing race: White's c4-c5 and queenside expansion; Black's ...f5-f4, ...g5-g4 kingside storm. Timing and pawn-break counting matter more than material.

Method: identify the structure; recall the typical plans for both sides; find which pawn break changes the structure and who benefits; place pieces according to the structure (not the opening).

Typical mistakes: playing the opening's moves without the structure's plans; changing the structure without counting the consequences (17...exd5? in Lasker-Capablanca).

Sources: Flores Rios, *Chess Structures: A Grandmaster Guide*; Watson, *Secrets of Modern Chess Strategy*.

**D. Dynamic positions**

Static factors: material, pawn structure, weak squares, the bishop pair, better minor piece. Dynamic factors: development, initiative, piece activity, king safety now, threats, the move order.

Initiative: the ability to keep making threats. Feed it with forcing moves (checks, captures, threats); when it is about to run out, transform it into something static (Botvinnik's 30.Ba3 turned initiative into a queening pawn).

Compensation: what you get for material. Count it in units the opponent must spend: tempi needed to consolidate, permanent outposts, open files against the king, passed pawns. Compensation that disappears in three moves is not compensation.

Exchange sacrifices (Petrosian's speciality; Kotronias's book). Typical reasons: blockade and a dominant minor piece (Reshevsky-Petrosian 25...Re6), destruction of the opponent's structure, a pawn or two plus the initiative, elimination of a key minor piece (Petrosian-Spassky 1966, game 10: 21.Ne3! and 24.Rxf4!). Rule of thumb: rooks need open files; if the opponent's rook has none, the exchange is worth less.

Dynamic vs static decision: if your trumps are dynamic, accelerate (Kasparov's 24.Rxd4; Smyslov's 19...dxc4 vs Keres); if they are static, slow down. Suba (*Dynamic Chess Strategy*) and Gelfand (*Dynamic Decision Making in Chess*) both stress that structure only has meaning through the pieces' activity.

Defending dynamic positions: return material at the right moment (Reshevsky's 30.Rxd3); counterattack in the centre instead of passive defence (Keres-Smyslov); trade the attacker's most dangerous piece.

Typical mistakes: grabbing material while the opponent's pieces become active; "half sacrifices" followed by passive play; refusing to give material back when a dominant piece will otherwise decide the game.

How to train: play through annotated attacking and sacrifice games (Kasparov, Petrosian); for each sacrifice write down what the sacrificing side received in static and dynamic terms.

**Key sources**
- Mikhail Shereshevsky, *Endgame Strategy* (New In Chess, new edition 2022): four principles, two weaknesses, do not hurry, prophylactic thinking.
- Aron Nimzowitsch, *My System*: prophylaxis, restraint, blockade, overprotection.
- Mark Dvoretsky & Artur Yusupov, *Positional Play*; Dvoretsky, *Secrets of Chess Training*: prophylactic thinking.
- Jacob Aagaard, *Grandmaster Preparation* series (Quality Chess), including *Strategic Play*: the three questions (weaknesses, worst piece, opponent's idea).
- Vassilios Kotronias, *The Exchange Sacrifice according to Tigran Petrosian* (Russell Enterprises, 2022).
- Mihai Suba, *Dynamic Chess Strategy*; Boris Gelfand, *Dynamic Decision Making in Chess* (Quality Chess).
- Mauricio Flores Rios, *Chess Structures: A Grandmaster Guide*; John Watson, *Secrets of Modern Chess Strategy*.
- Articles: chess.com "The Most Important Concept in Chess" (prophylaxis, Dvoretsky); ChessBase India on Petrosian (Tal on 25...Re6); Exeter Chess Club "Two weaknesses" and "Lessons from Petrosian" (game scores); Wikipedia "The exchange (chess)" and "Kasparov's Immortal".

### 4. Practice

**P1 (easy)**
Source: Tigran Petrosian vs H. Rossetto, Portoroz 1958
FEN: `r2q1rk1/1p3pnp/p1p2bp1/3p1B2/PP1P4/2N1PN2/2Q2PPP/R4RK1 b - - 0 16`
Side to move: Black
Question: Carlsbad structure, White's minority attack is coming (b4-b5). Which recapture?
Solution: 16...Nxf5 17.b5 axb5 18.axb5
Unique: yes (16...gxf5 +1.34; 16...Nxf5 +0.02)
Explanation: Black needs a healthy kingside and a knight heading for d6, where it defends c-pawn breaks and eyes c4/e4. 16...gxf5 would leave doubled, isolated kingside pawns and an open king, giving White a second weakness to attack after the queenside play.

**P2 (easy)**
Source: Samuel Reshevsky vs Tigran Petrosian, Zurich 1953
FEN: `3rq1k1/4nppp/4B1b1/pp2P3/P1pP1Q2/2P1R3/1B4PP/4R1K1 b - - 0 27`
Side to move: Black
Solution: 27...fxe6 28.Qf1 Nd5 29.Rf3 Bd3 30.Rxd3
Unique: yes (other moves lose to Bxf7+, about +4.5)
Explanation: The point of the exchange sacrifice was to block the e-pawn. fxe6 puts a pawn permanently in front of e5 and supports the d5 outpost for the knight.

**P3 (easy)**
Source: Anatoly Karpov vs Wolfgang Unzicker, Nice Olympiad 1974
FEN: `r1b2rk1/2q1bppp/p1np1n2/1pp1p3/3PP3/2P2N1P/PPBN1PP1/R1BQR1K1 w - - 3 13`
Side to move: White
Solution: 13.d5 Nd8 14.a4 Rb8 15.axb5 axb5
Unique: yes (13.d5 +0.98; 13.a3 +0.42)
Explanation: Closing the centre gains space and sends the c6-knight back to d8 or a5, where it is passive. With the centre locked, White can open the a-file on his terms and later play on the kingside: space first, then restriction.

**P4 (easy-medium)**
Source: Tigran Petrosian vs Henrique Mecking, Wijk aan Zee 1971
FEN: `2rq3r/3b1pk1/1p2p1p1/p1npP1bp/P2N1Q1P/2P1R1P1/1PB2P2/R5K1 w - - 0 31`
Side to move: White
Solution: 31.hxg5 Ra8 32.Qf6+ Qxf6 33.exf6+ Kh7
Unique: yes (31.hxg5 +1.86; 31.Qxg5 +0.37)
Explanation: Recapturing with the pawn fixes Black's kingside (h5 and the dark squares) and prepares Qf6+ and exf6, a pawn wedge on f6 that cramps Black for the rest of the game. 31.Qxg5 trades queens without changing the structure.

**P5 (medium)**
Source: Emanuel Lasker vs Jose Raul Capablanca, Havana 1921, game 10
FEN: `6k1/5p2/2n1p1p1/3p4/3P4/1P1R2PP/4K3/1r1N4 b - - 12 44`
Side to move: Black
Solution: 44...Rxb3 45.Ke3 Rb4 46.Nc3 Ne7 47.Ne2
Unique: yes (-2.61; next best -1.25)
Explanation: Capablanca tied White to d4 (first weakness) and created the queenside weakness with ...a5-a4xb3 (second). Now the second weakness simply falls. Converting means cashing in at the moment the defender is overstretched.

**P6 (medium)**
Source: Magnus Carlsen vs Viswanathan Anand, World Championship, Chennai 2013, game 5
FEN: `8/8/8/2p1k3/P6R/1K6/6rP/8 w - - 0 53`
Side to move: White
Solution: 53.a5 Kd6 54.Rh7 Kd5 55.a6 c4+
Unique: yes (53.a5 +4.49; 53.Kc4 +0.52)
Explanation: Carlsen's long grind ends with pure technique: the rook on the fourth rank cuts off the black king, so the a-pawn must run at once. Any slow move (Kc4) lets Black's king or c-pawn regain time.

**P7 (medium)**
Source: Mikhail Botvinnik vs Jose Raul Capablanca, AVRO 1938
FEN: `r3r1k1/p2q1ppp/1p3n2/n2p4/P1pP4/2P1P1N1/1BQ2PPP/4RRK1 w - - 6 18`
Side to move: White
Question: Black will win the a4-pawn with ...Nb3 and ...Qxa4. What is White's plan?
Solution: 18.f3 Nb3 19.e4 Qxa4 20.e5 Nd7
Unique: yes (18.f3 +1.72; next best +0.32)
Explanation: A dynamic decision: let the queenside go and play in the centre where your pieces are. e4-e5 kicks the f6-knight, f4-f5 follows, and the queenside material becomes irrelevant. Passive defence of a4 (Bc1, Re2) keeps material but gives Black the game.

**P8 (medium)**
Source: Anatoly Karpov vs Wolfgang Unzicker, Nice Olympiad 1974
FEN: `r1rnb1k1/B1n1q1bp/3p1pp1/1p1Pp3/1Pp1PP2/2P4P/R2QN1PN/RB4K1 w - - 0 31`
Side to move: White
Solution: 31.f5 g5 32.Bc2 Bf7 33.Ng3 Nb7
Unique: mostly (31.f5 +1.22; 31.Bc2 +0.91)
Explanation: The queenside is frozen by Ba7 and the a-file rooks. Now the second front: f5 gains kingside space, fixes Black's pawns and prepares Bd1-h5 to trade Black's only good minor piece. Black's pieces have no squares: restriction followed by a good trade.

**P9 (hard)**
Source: Tigran Petrosian vs Henrique Mecking, Wijk aan Zee 1971
FEN: `4b1kr/2r2p2/1p2pPp1/pPnpN1Pp/P2K1P2/R1P3P1/2B5/7R w - - 5 52`
Side to move: White
Solution: 52.c4 Nd7 53.Rc3 Nxe5 54.Kxe5 dxc4
Unique: no (52.c4 +3.35; 52.Raa1 +2.98 and 52.g4 +2.79 also keep a large edge)
Explanation: Black's kingside is frozen by the f6 wedge; the centralised king on d4 is ready. The pawn break opens the c-file for the rooks and lets the king advance via e5-d6. A classic "do not hurry, then strike" moment: Petrosian waited until every piece was ready before breaking.

**P10 (hard)**
Source: Tigran Petrosian vs Boris Spassky, World Championship, Moscow 1966, game 10
FEN: `r2q1rk1/7p/p2p4/nppPn3/2P2P2/1P5b/PQ1NB2P/R2N1RK1 w - - 1 21`
Side to move: White
Solution: 21.Ne3 Bxf1 22.Rxf1 Ng6 23.Bg4 Nxf4 24.Rxf4 Rxf4 25.Be6+ Rf7
Unique: yes (21.Ne3 +0.32; 21.Ne4 -0.49)
Explanation: Instead of saving the f1-rook, Petrosian gives the exchange. Black's light-squared bishop (his best attacker) disappears, the e3-knight gets f5/e4/g4, the black king is exposed, and later 24.Rxf4! gives a second exchange for total light-square domination.

**P11 (hard)**
Source: Samuel Reshevsky vs Tigran Petrosian, Zurich 1953
FEN: `3rq1k1/6pp/4p3/pp1nP3/P1pP4/2Pb1R2/1B4PP/4RQK1 w - - 4 30`
Side to move: White
Solution: 30.Rxd3 cxd3 31.Qxd3 b4
Unique: yes (30.Rxd3 0.00; 30.Qf2 -1.69)
Explanation: White is the exchange up, but the d3-bishop and d5-knight dominate everything. Returning the exchange removes the bishop and frees White's position. Being material up is useless if a piece dominates you.

**P12 (hard)**
Source: Paul Keres vs Vasily Smyslov, Zurich Candidates 1953
FEN: `2rq1rk1/pb3p1p/1p2pbp1/3p3R/2PP4/PP5R/1B3PPP/3Q1BK1 b - - 1 19`
Side to move: Black
Question: White's rooks are aimed at h7. Defend passively or counterattack?
Solution: 19...dxc4 20.Rxh7 c3 21.Qc1 Qxd4 22.Qh6 Rfd8 23.Bc1 Bg7 24.Qg5
Unique: yes (19...dxc4 -1.25; 19...h6 and 19...Bg7 both +1.59)
Explanation: White's attack needs time; Black's centre break opens the long diagonal and creates a passed c-pawn hitting b2. After 20.Rxh7 c3! Black's counterplay is faster, and the game ended 28...Qd4+ with Black winning. In dynamic positions, a counterattack in the centre often beats a flank attack.

### 5. Checkpoint (test)

Pass: 12 of 16

**Subtopic 1: Converting tiny advantages**

**C1 (concept)** You have a better knight versus a bad bishop and one weak enemy pawn on c6, which he defends comfortably. Your opponent has no counterplay. What does Shereshevsky's method recommend?
A) Win c6 at once by doubling everything on it and exchanging defenders.
B) Keep the c6 pressure, centralise your king, then open a second front on the kingside so his pieces must cover two flanks; make every useful move before any forcing action.
C) Trade the knight for the bishop to reach a pawn ending with the weak c6 pawn.
D) Offer a draw, because one weakness cannot be won.
Answer: B
Why: One weakness can usually be defended (A runs into a fortress); C is an untested transformation that may lose the knight's advantage; D ignores the second-weakness principle. "Do not hurry" plus two weaknesses is the method.

**C2 (position)**
Source: Tigran Petrosian vs Henrique Mecking, Wijk aan Zee 1971
FEN: `4b1kr/1nr2p2/1p2pPp1/p2pN1Pp/P2K1P2/2PB2P1/1P5R/R7 w - - 19 45`
Side to move: White
Question: Black's kingside is frozen by the f6/g5 wedge. Find the move that starts the second front.
Answer: 45.b4 Nd8 46.Rh4 Nb7 47.Ra2 Nd6
Why: b4 opens the queenside (axb4 cxb4 or b4-b5), giving the rooks a second target while Black's pieces stay tied to the kingside. Stockfish: +3.78; next best 45.g4 +3.09. Unique: yes.

**C3 (plan)**
Source: Milan Vukic vs Dusan Davcevski, Yugoslav Championship, Bjelovar 1979
FEN: `r3b3/n1k3pp/P1p1p3/2PpNp2/1N1P1PP1/4P2P/3K4/R7 w - - 9 39`
Solution: 39.gxf5 exf5 40.Rg1 g6 41.h4 Nc8 42.h5 Ne7
Side to move: White
Question: The a6-pawn ties Black's knight and king to the queenside. What is White's best plan?
A) 39.Kc3 and Kb3, then try to support a6-a7 with the king.
B) Open a second front on the kingside: exchange on f5 and bring the rook to the g-file, then use h4-h5.
C) 39.Nbd3 and Nf2, aiming the knights at e4.
D) 39.Rb1 to attack along the b-file.
Answer: B
Why: Weakness one (a6 passer) is fixed; the second must come from the kingside, where Black has few defenders. The game went 39.gxf5 40.Rg1 41.h4 42.h5 and Black collapsed. Stockfish: 39.Rg1 +4.22 and 39.gxf5 +4.19 (same plan, either order); 39.Kc3 +3.64.

**C4 (concept)** You are a clean pawn up in a queen-and-rook middlegame, but your king is slightly exposed and the opponent's pieces are active. Which transformation is usually best?
A) Trade queens, even if it costs back a little activity: the extra pawn wins more easily in the endgame and the opponent's dynamic chances disappear.
B) Trade all pawns on the side of your extra pawn to simplify.
C) Keep the queens to attack, because the extra pawn will still be there later.
D) Return the pawn to gain a tempo for an attack.
Answer: A
Why: When ahead in material, trade pieces, not pawns (B is the opposite), and remove the opponent's dynamic compensation (C keeps his counterplay alive). Transformation means changing to the advantage that is easiest to win with.

**Subtopic 2: High-level prophylaxis**

**C5 (concept)** Your opponent has just played a quiet rook move. Following Dvoretsky's prophylactic thinking, what is the first question to ask?
A) Which of my pieces is worst placed?
B) What would he play if it were his move again, and can I prevent it while improving?
C) Which pawn break do I have?
D) What can I attack immediately?
Answer: B
Why: Prophylactic thinking starts with the opponent's idea. A and C are Aagaard's other questions and come after you know what he wants; D is tactical-only thinking.

**C6 (plan)**
Source: Tigran Petrosian vs Henrique Mecking, Wijk aan Zee 1971
FEN: `4r2r/3b1p1k/1p2pPp1/p1np2Pp/P2N4/2P1R1P1/1PB2PK1/R7 w - - 3 35`
Solution: 35.f4 Rb8 36.Ree1 Nb7 37.Rh1 Kg8
Side to move: White
Question: White's wedge on f6 cramps Black, whose only counterplay ideas are ...e5 or ...Ne4/...Nd7 to challenge the dark squares. Which move fits a restriction approach best?
A) 35.f4, covering e5 and fixing the kingside before doing anything else.
B) 35.Bxg6+, winning a pawn.
C) 35.Rh1, attacking h5 at once.
D) 35.b4, opening the queenside immediately.
Answer: A
Why: f4 kills the ...e5 break for good and supports the knight's outposts; only then does White start play on the other flank (b4 came later, see C2). B loses material (fxg6). Stockfish 16 (depth 26): 35.f4, 35.Re5 and 35.Nf3 are all about +2.3 and equally good; 35.Rh1 and 35.b4 keep a big edge (about +2.0) but give Black more play; 35.Bxg6+ loses a piece (about -3.3). The question is about the restriction method, not a unique move.

**C7 (position)**
Source: Samuel Reshevsky vs Tigran Petrosian, Zurich 1953 (move 26, Black to play after 26.a4 in the lesson game)
FEN: `3rq1k1/5ppp/2n1r1b1/pp2P3/P1pP1QB1/2P1R3/1B4PP/4R1K1 b - - 0 26`
Solution: 26...Ne7 27.Bxe6 fxe6 28.Qf1 Nd5
Side to move: Black
Question: Which knight move answers "what does White want?" (White wants open lines and the e3/f4 squares for the rooks and queen)?
A) 26...Ne7, heading for d5.
B) 26...Nb8, heading for d7 and c6.
C) 26...Nxd4, winning a pawn.
D) 26...Na7, attacking a4 next.
Answer: A
Why: From d5 the knight covers e3, f4, c3 and b4 and cannot be challenged once White's light bishop takes on e6. C loses to cxd4; B and D put the knight far from the critical squares. Stockfish: 26...Ne7 +0.25; best alternatives +0.99 or worse.

**C8 (concept)** You have more space in a closed position, and the opponent's only freeing idea is to exchange rooks on the one open file. What is the Karpov approach?
A) Exchange the rooks yourself to simplify into a better endgame.
B) Occupy or block the file with a piece the opponent cannot easily remove, so his rooks have no exchange and no activity, then expand on the other wing.
C) Open a second file immediately so he cannot cover both.
D) Ignore the file and start a pawn storm at once.
Answer: B
Why: The side with more space avoids exchanges (24.Ba7 in Karpov-Unzicker). A gives the cramped side exactly what he wants; C and D give him counterplay before his only plan is neutralised.

**Subtopic 3: Mastery of varied structures**

**C9 (concept)** In an IQP position you are playing against the isolani (it is on d4). Which pair of decisions is most in line with classical and modern practice?
A) Keep all minor pieces on and attack the white king.
B) Blockade d5 with a knight and trade minor pieces, but stay alert to exceptions where a trade removes your own key defender.
C) Attack d4 with pawns (...e5) as quickly as possible.
D) Allow d4-d5 to get rid of the isolated pawn.
Answer: B
Why: Blockade plus trades is the classical plan (Lasker-Capablanca 1921). The "exception" clause matters: Karpov-Kasparov 1985 (21.Nxe6!) shows that the side with the IQP can lose a key defender in a trade too. C and D usually help the isolani's owner by opening lines.

**C10 (plan)**
Source: Tigran Petrosian vs H. Rossetto, Portoroz 1958
FEN: `r1bq1rk1/pp2bpnp/2p2np1/3pB3/3P4/P1NBPN2/1PQ2PPP/R4RK1 w - - 2 13`
Solution: 13.b4 a6 14.Bxf6 Bxf6 15.a4 Bf5 16.Bxf5 Nxf5 17.b5 axb5
Side to move: White
Question: Carlsbad structure. What is the standard long-term plan for White?
A) Minority attack: b4, a4 and b5 to create a weak c-pawn or isolated d-pawn.
B) Kingside pawn storm with g4 and h4.
C) Central break with e4 at once.
D) Play Ne5 and f4, a Stonewall attack.
Answer: A
Why: The minority attack is the main plan of the Carlsbad structure, and Petrosian carried it out move for move. Engine note: the move order is flexible: Stockfish ranks 13.h3 (+0.39), 13.Rfe1 (+0.28) and 13.b4 (+0.18) almost equal, and all of them lead to b4-b5 next. Unique move: no; unique plan: yes.

**C11 (position)**
Source: Emanuel Lasker vs Jose Raul Capablanca, Havana 1921, game 10
FEN: `2r3k1/p3npp1/1qp1p2p/3R4/3P4/8/PPQ1NPPP/3R2K1 b - - 0 24`
Side to move: Black
Question: Which recapture on d5?
Answer: 24...cxd5 25.Qd2 Nf5 26.b3
Why: cxd5 removes Black's weak c6 pawn and leaves the e7-knight free to go to f5, where it attacks the fixed d4 pawn. Black then needs only a second target (the queenside, ...a5-a4). 24...Nxd5 keeps the c6 weakness; 24...exd5 frees White. Stockfish: 24...cxd5 -0.79; 24...Nxd5 -0.11; 24...exd5 +0.04. Unique: yes.

**C12 (concept)** In a Maroczy bind (white pawns c4 and e4 against a Sicilian), Black's position is solid but cramped. Which statement is most accurate?
A) Black should keep as many pieces as possible to create complications.
B) Black is lost long-term; he must sacrifice a pawn for activity at once.
C) Trading pieces, especially dark-squared bishops and a pair of knights, eases the cramp, and Black waits for a well-prepared ...b5, ...d5 or ...f5 break.
D) Black should play ...e5 immediately to fix d4 and then attack on the kingside.
Answer: C
Why: The cramped side seeks exchanges and a timely break; the side with space avoids exchanges. D creates a permanent hole on d5; B misjudges a sound structure.

**Subtopic 4: Dynamic positions**

**C13 (concept)** Which of these is a dynamic, not a static, advantage?
A) The bishop pair in an open position.
B) A lead of three tempi in development while the opponent's king is still in the centre.
C) An outside passed pawn in a rook endgame.
D) The opponent's doubled, isolated c-pawns.
Answer: B
Why: Development lead and king safety at this moment are temporary: they vanish if not used. A, C and D last (static). Practical rule: dynamic trumps demand immediate, forcing action.

**C14 (position)**
Source: Mikhail Botvinnik vs Jose Raul Capablanca, AVRO 1938
FEN: `4r1k1/p6p/1p3np1/3p1P2/q1pP4/1nP3N1/1B3QPP/4R1K1 w - - 1 26`
Side to move: White
Question: White has given up the queenside for central activity. How does he turn the initiative into something lasting?
Answer: 26.Re6 Rxe6 27.fxe6 Kg7 28.Qf4 Qe8
Why: The rook trade creates a protected-looking passed pawn on e6, a permanent static trump, while Black's queen and knights are far away on the queenside. Stockfish: 26.Re6 +2.72; 26.fxg6 +0.36. Unique: yes. This passed pawn later decided the game with 30.Ba3!!.

**C15 (assessment)**
Source: Anatoly Karpov vs Garry Kasparov, World Championship, Moscow 1985, game 16
FEN: `r2qr1k1/5ppp/p4n2/1pbP1bB1/1n6/N1N2B2/PP1Q1PPP/3R1RK1 b - - 1 16`
Solution: 16...Nd3 17.Nab1 h6 18.Bh4 b4 19.Na4 Bd6 20.Bg3 Rc8 21.b3
Side to move: Black
Question: Black has sacrificed a pawn (White's d5 is extra). What is the main justification for 16...Nd3?
A) It wins the pawn back by force.
B) The knight on d3 is a permanent outpost that cuts White's position in two, paralyses the a3-knight and the rooks, and is worth more than the pawn.
C) It prepares a kingside mating attack with ...Ng4.
D) It forces a queen trade into a drawn endgame.
Answer: B
Why: The "octopus" knight on d3 could not be challenged by a pawn or a light-squared bishop; White's pieces (Na3-b1, Rd1) became passive. Stockfish rates 16...Nd3 and 16...Qd6 as practically equal (depth 24: -0.54 and -0.47; depth 22: -0.39 and -0.40, Black slightly better in both), confirming that the pawn is fully compensated; the question is about the idea, not a unique move. Kasparov won the game.

**C16 (concept)** When is a positional exchange sacrifice most likely to be correct?
A) When you are behind in development and need to simplify.
B) When the opponent's rook will have no open file and your minor piece gets a permanent outpost or blockade, ideally with a pawn as well.
C) When you have the bishop pair.
D) Whenever the opponent's king is castled on the same side.
Answer: B
Why: Rooks need open lines; a blockading or dominant minor piece plus a pawn often equals the exchange (Reshevsky-Petrosian 25...Re6, Petrosian-Spassky 1966 21.Ne3). A, C and D are not reasons in themselves.


---

## Topic: Tournament Psychology  (Level 4 FIDE & Competitive, site id l4m3)

Engine notes in this topic come from Stockfish 16 (depth 22-32); evaluations are from White's point of view (+ = White better). Seven-piece endgame claims were checked against the Syzygy tablebases (lichess tablebase service).

### 1. Lesson

**Part 1: Handling pressure**
- Board: FEN: `6rr/1k3p2/1pb1p1np/p1p1P2R/2P3R1/2P1B3/P1BK1PP1/8 b - - 5 26`
- Side to move: Black
- Source: Carlsen–Anand, World Championship match, Sochi 2014, game 6 (position after 26.Kd2?)
- Moves to show: 26...Nxe5! 27.Rxg8 Nxc4+ 28.Ke2 Rxg8 29.g3 (Black wins two pawns and is clearly better, engine about -2.2; in the game Anand played 26...a4? and Carlsen won)
- Text:

Pressure is not a mood; it is a change in how your brain processes the board. Under pressure, attention narrows onto your own plan, you see fewer of the opponent's ideas, and you trust the "picture" of the position you built a few moves ago instead of the position in front of you. This game is the cleanest illustration at world-championship level. Carlsen played 26.Kd2 after about a minute of thought (ChessBase, "Chess blindness of the champions"). The move allows 26...Nxe5!: the knight jump uncovers the g8-rook's attack on the g4-rook and, if White takes on g8, 27...Nxc4+ hits king and bishop at once. Carlsen saw it the moment he released the piece; Anand, also in about a minute, played 26...a4? because, as he said afterwards, he was absorbed in his own ...a5-a4 counterplay. He later admitted the missed chance stayed with him for the rest of the game, which he lost. Carlsen called himself extremely lucky. Peter Svidler's comment from the broadcast is the practical lesson: the move you play instantly is the one you most needed to check.

Notice that both errors share a root. Carlsen relaxed because the position "felt" safe; Anand was locked onto his plan. Nikolai Krogius (Psychology in Chess) describes exactly these mechanisms: images of the position that are carried forward without being refreshed, and plans that block perception of the opponent's resources. Jonathan Rowson (The Seven Deadly Chess Sins) names two of the sins that show up here: "Blinking", failing to notice that a critical moment has arrived, and "Wanting", letting thoughts about the result distort what you see.

What strong players do about it is procedural, not inspirational:
1. Treat every opponent move as new information. Before you continue your plan, ask what the last move changed: which lines opened, which pieces are now loose, which checks and captures are newly possible.
2. Run a short "danger scan" before every move you are about to play, even an obvious one: checks, captures and threats for the opponent after your move. Kotov (Think Like a Grandmaster) reports Blumenfeld's rule: write the move down, then look at the board once more with fresh, almost beginner's eyes for simple threats. Modern FIDE rules forbid writing the move before playing it, so do the same check mentally.
3. When you notice your own mistake, keep your face and body quiet and re-evaluate from zero. Carlsen said he did not hide his reaction; at top level, opponents read faces.
4. Breathe and slow down when the stakes rise, not when the clock is already low. Pressure moments (must-win games, last rounds, a sudden shock on the board) deserve extra time; routine positions do not.

The practical question at a tense moment is never "how do I feel?" but "what is the position asking for, and have I checked the opponent's best reply?"

- Remember:
  - Pressure narrows attention onto your own plan; the cure is a fixed per-move check of the opponent's checks, captures and threats.
  - Instant moves in tense positions are the most dangerous moves in chess.
  - After a shock (your error or theirs), stop, breathe, and evaluate the new position from scratch; the old evaluation is now worthless.
  - The opponent also feels pressure: a missed chance on one side is often followed by a mistake on the other.
  - Keep a neutral face; showing panic gives the opponent information.

**Part 2: Pre-game routines**
- Board: FEN: `5r1k/q5p1/1b2N2p/4P3/pp2Q3/4P3/1P4PP/2R3K1 b - - 0 32`
- Side to move: Black
- Source: Deep Fritz 10–Kramnik, Man vs Machine match, Bonn 2006, game 2 (position after 32.Nxe6)
- Moves to show: 32...Bxe3+ 33.Kh1 Bxc1 34.Nxf8 Qe3?? 35.Qh7# (engine: 32...Bxe3+ and 32...Re8 are equal-best here, both slightly better for Black; 34...Kg8 would have drawn)
- Text:

Vladimir Kramnik, the reigning world champion, played 34...Qe3?? and was mated on the spot. He told ChessBase that he had calculated this line many times since move 29 and rechecked it after each move, that he was not tired, and that it was "some kind of blackout". Alexander Roshal's explanation was that the mating pattern was unusual (queen on h7 protected by a knight on f8), so the square h7 never lit up as dangerous. Fernand Gobet (The Psychologist, "Errare humanum est") summarises the related ideas from Krogius: "retained images" (you keep calculating against a position that no longer exists) and "inert images" (an earlier evaluation, "I'm safe here", is carried forward unchecked). Kramnik checked the line he had prepared at move 29; he did not freshly scan the position after 34.Nxf8.

That is why routines matter. A routine is a set of habits that puts you at the board in the best possible state and makes your safety checks automatic, so they still run when you are excited, tired or certain. Top players differ a lot in the details; the common principle is consistency. Viswanathan Anand, asked by ESPN about the 2024 Candidates, advised players to keep the routines they already have, because big changes disturb rhythm. R.B. Ramesh (coach of Praggnanandhaa and Vaishali) stressed sleep, food, exercise, and keeping the routine even after a loss.

A practical pre-game routine for a classical round (adapt the times to your round):
- Evening before: finish preparation early; decide your opening and one back-up, then stop. Light review only, no new deep lines after dinner. Pack pens, water and a snack; check the event's rules on phones and electronic devices. Fixed bedtime.
- Morning: normal breakfast; 20-40 minutes walk or light exercise. Opening review of lines you already know: check the critical branch and the first moves out of book.
- 90-60 minutes before: last real meal (carbohydrate plus protein, nothing new or heavy). Then stop looking at the opening. Carlsen, per ESPN (2019), prepares only about 15-30 minutes on game days, to save energy.
- 15 minutes before: toilet, water, arrive. GM Noël Studer describes sitting at the board 5 minutes early, filling in the scoresheet, recalling a recent tournament where he played well, and repeating one positively phrased cue ("stay alert from move one" instead of "don't blunder").
- Move 1 onward: the per-move safety scan (opponent's checks, captures, threats; loose pieces; back rank) is part of the routine, rehearsed in training until it is automatic.

The routine should also prepare you for surprises. If the opponent deviates early, your rule is: no committal forcing lines you have not checked to the end; take time; play sound developing moves and get into a middlegame you understand.

- Remember:
  - A routine is about state and safety, not superstition: the same sleep, food, timing and per-move checks every round.
  - Stop new opening work early; the last hour belongs to calm and food, not new lines.
  - The per-move safety scan must run on the position in front of you, not on the line you calculated three moves ago.
  - Keep the routine through good and bad results; consistency is the point (Anand, Ramesh).
  - Plan for surprises: out of book means slow down and avoid forcing lines you have not verified.

**Part 3: Post-game discipline**
- Board: FEN: `1r6/5kp1/RqQb1p1p/1p1PpP2/1Pp1B3/2P4P/6P1/5K2 b - - 14 45`
- Side to move: Black
- Source: Deep Blue–Kasparov, New York 1997, game 2 (position after 45.Ra6; Kasparov resigned here)
- Moves to show: 45...Qe3! 46.Qxd6 Re8 47.h4 h5 48.Bf3 Qc1+ 49.Kf2 Qd2+ 50.Be2 Qf4+ 51.Kg1 Qc1+ 52.Kh2 Qf4+ (perpetual check)
- Text:

Kasparov resigned this position. The next morning, his friends showed him 45...Qe3!: after 46.Qxd6 Re8 47.h4 h5 the white king cannot escape the checks (Wikipedia, "Deep Blue versus Garry Kasparov", citing the match reporting). Modern Stockfish adds nuance: White can avoid the main line with 47.Qc7+ and keep an edge (about +1.2 at depth 32), but Black would have had real drawing chances instead of a zero. The 44.Kf1? that made the resource possible was itself an imprecision; 44.Kh1 kept the king away from the checks. Kasparov won game 1 but did not win another game in the match and lost it 3.5-2.5; game 2 was the turning point, emotionally as much as on the board.

Post-game discipline has three layers:

1. Before you resign or agree a draw: a deliberate "last look". Kasparov resigned against a machine he believed would not allow a perpetual; the belief replaced the check. Before you stop the clock, spend a few minutes on forcing moves only: every check, every capture, stalemate tricks, perpetual-check patterns. Simon Webb (Chess for Tigers) argues the defender should admit early that he is worse, so he can still fight actively, and use elimination: discard moves that lose at once and play the remaining plausible move quickly.

2. The first hour after the game: emotional processing, not analysis. Losing hurts and winning inflates. A short post-mortem with the opponent is useful (you learn how they saw the game), but then eat, walk, and get away from the board. Do not open the engine immediately: it turns a learning session into a list of shocks. Ramesh's advice to keep the routine after a loss is about exactly this.

3. Real analysis, later the same evening or after the event: own analysis first, engine second. GM Roeland Pruijssers (Chess.com, "How to analyze your own chess games correctly") recommends: (1) without an engine, mark the key moments (where you were unsure, spent time, or the evaluation turned, plus the point your preparation ended); (2) analyse those positions yourself and write variations and questions down; (3) only then compare with the engine, focusing on big swings rather than 0.2-pawn differences; (4) write two to four concrete lessons per game with move numbers. Botvinnik's method was the same in spirit: annotate your own games with strict honesty and publish the analysis so others can find its errors.

Good analysis classifies each error by cause: calculation (missed a move), evaluation (misjudged a position), time (right idea, no time to check), or psychology (fear, overconfidence, wanting a result). That classification is what changes your next game.

- Remember:
  - Never resign without a last forcing-move check: checks, captures, stalemate, perpetual.
  - First hour: decompress; no engine. Later: own analysis first, engine second.
  - Write two to four specific lessons per game, tied to move numbers, and label each error by cause.
  - Do the post-mortem honestly after wins too; winning games contain mistakes the result hides.
  - The goal of post-game work is the next game: sleep comes before deep analysis during an event.

**Part 4: Managing energy across an event**
- Board: FEN: `4k3/8/4q3/4PR2/5P2/6NK/8/8 w - - 3 131`
- Side to move: White
- Source: Carlsen–Nepomniachtchi, World Championship match, Dubai 2021, game 6 (position after 130...Qe6?, the losing move)
- Moves to show: 131.Kh4 Qh6+ 132.Nh5 Qh7 133.e6 Qg6 134.Rf7 Kd8 135.f5 Qg1 136.Ng7 (Black resigned; 131.Kg4 was an equally strong alternative to 131.Kh4)
- Text:

Game 6 lasted 136 moves and about 7 hours 45 minutes, finishing after midnight local time: the longest game in World Championship history. Nepomniachtchi defended accurately for hours, and according to the tablebases the position was still a draw before his 130th move. On the board above he had just played 130...Qe6?; only 130...Qc2 or 130...Qb1 would have held (Syzygy tablebase). After this loss the match turned: Carlsen won games 8, 9 and 11 after clear errors by his opponent and won 7.5-3.5. Commentators, Anand among them, said Nepomniachtchi seemed to lose his composure after game 6.

Energy is a resource you spend across the whole event, not just one game. What the evidence actually says:
- A chess game is a real physiological stressor. Troubat and colleagues (European Journal of Applied Physiology, 2009) measured 20 club and national players: heart rate rose from about 75 to 81-86 beats per minute during a game, with a sympathetic stress response, while energy expenditure stayed modest, about 1.5-1.7 kcal per minute (roughly 140 kcal for a 90-minute game).
- The widely repeated "grandmasters burn 6,000 calories a day" figure attributed to Robert Sapolsky (ESPN, 2019) is not supported by measurements; critics traced it to a misread thesis on breathing rates (Statistical Modeling blog, 2025). Do not plan your diet around it.
- Players do lose weight in long events: ESPN reported Caruana dropping from about 135 lb to 120-125 lb over a ten-day tournament, and Karpov losing 22 lb in the five-month 1984-85 match. The likely causes are stress, smaller meals and poor sleep.
- Sleep: a small Norwegian study (Moen, Olsen and Hrozanova, Frontiers in Psychology, 2020; 14 players) found young elite players averaged under 7 hours a night; the sample was too small for firm conclusions. Treat sleep as basic hygiene rather than a magic edge.

An event-energy plan:
- Before the event: fitness base (Caruana and Carlsen both train physically before big events, per ESPN), fixed sleep schedule shifted to the round time.
- During games: water and a small snack in long games; stand up and walk briefly when the opponent thinks; save your deepest thinks for critical moments.
- Double-round days: shorter opening preparation, a real meal between rounds, 20 minutes lying down, no engine analysis of game one before game two.
- Rest days: real rest (walk, sport, sleep); limited, focused preparation.
- Last rounds: decide in advance what result you need and what risk that justifies; tired players make the late-game errors, so keep reserves for the finish.

- Remember:
  - Long games leave a debt: plan sleep, food and preparation so that the next round starts fresh.
  - Late-game errors are the most common energy errors; keep simple safety checks running at move 120 as at move 20.
  - Use evidence, not myths: stress is real, 6,000 calories is not.
  - Between double rounds: food, rest, and no deep analysis.
  - Plan last-round strategy before the round, not during it.

### 2. Examples

**Example 1: The must-win trap**
Source: Anand–Carlsen, World Championship match, Chennai 2013, game 9 (after 27...b1=Q+)
FEN: `2bqnrk1/5p1p/5PpQ/3pP1P1/2pP1R2/2P3N1/6BP/1q4K1 w - - 0 28`
Side to move: White
Solution: 28.Bf1! Qd1 29.Rh4 Qh5 30.Nxh5 gxh5 (engine about equal)
Why this example: Anand, trailing 3-5 with four games left, needed to win and had a dangerous attack. He calculated for about 40 minutes, saw 28.Bf1 with 29.Rh4, got excited by a different idea, and played 28.Nf1?? which ran into 28...Qe1! (pinning the f1-knight and covering h4), after which Black won. Anand called his move "irresponsible, silly" (Chess.com report). Carlsen said he had been scared "basically all the time". 28.Bf1 was the only move that kept the balance (28.Kf2 about -3.5, 28.Nf1 about -5). The lesson: in must-win positions your hope makes the opponent's defensive move invisible. Before playing the move that "keeps the attack", ask what the opponent's most annoying reply is, and give the forcing replies (here ...Qe1) the same attention as your own threats.

**Example 2: The calm swindler**
Source: Evans–Reshevsky, U.S. Championship, New York 1963/64 (after 47.h4 Re2+ 48.Kh1 Qxg3??)
FEN: `2Q5/5Rpk/8/1p2p2p/1P2Pn1P/5Pq1/4r3/7K w - - 0 49`
Side to move: White
Solution: 49.Qg8+ Kxg8 50.Rxg7+ (draw: 50...Kxg7 is stalemate, and otherwise the rook keeps checking; 49.Qh8+ Kxh8 50.Rf8+ is an equal-best version of the same idea)
Why this example: Larry Evans was lost and kept making moves that set problems (47.h4!, leaving his pawns blocked and his king boxed in). Reshevsky grabbed a pawn with 48...Qxg3?? and walked into the "desperado rook" stalemate; 48...Qg6! would have won (Wikipedia, "Swindle (chess)"). Pressure works in both directions: the losing side who stays calm and looks for stalemate, perpetual and "desperado" resources often gets a second chance, and the winning side must spend a minute on the opponent's last tricks before cashing in.

**Example 3: The morning after a win**
Source: Anand–Gelfand, World Championship match, Moscow 2012, game 8 (after 14.Rxb1)
FEN: `rn1qr1k1/pp3p1p/3p2p1/2pP3n/2P3P1/2N2P2/PP1Q3P/1R1K1B1R b - - 0 14`
Side to move: Black
Solution: 14...Ng7 (about +1.0; White better but Black is in the game; 14...Nf6 is close, about +1.1)
Why this example: Gelfand had won game 7 and led 4-3. In game 8 Anand chose a sharp line with 3.f3, and after 13...Bxb1 14.Rxb1 Gelfand went for the forcing 14...Qf6? 15.gxh5 Qxf3+ 16.Kc2 Qxh1 17.Qf2, when the queen is trapped (about +3.2); he resigned. It is widely reported as the shortest decisive game in World Championship history. The modest retreat 14...Ng7 was needed. For pre-game routines the lesson is double: reset your mindset after a win exactly as after a loss, and when the opponent is clearly in preparation, avoid forcing lines you have not checked to the end. Anand, coming off a loss, showed the opposite discipline: a fresh, purposeful plan for the next game.

**Example 4: The blunder check before the winning move**
Source: Ivanchuk–Moiseenko, Russian Team Championship, Sochi 2005
FEN: `1r1q3k/2Rn2pp/1p2R3/6r1/1P2Q3/P3P3/1B3PP1/6K1 w - - 0 30`
Side to move: White
Solution: 30.Qc2 (about +6.4; also 30.Rxd7 and 30.Re8+ keep a smaller edge)
Why this example: White is winning. Ivanchuk played 30.Rb7?, attacking the b8-rook, and Black found 30...Nf8!!: the knight hits the e6-rook and clears the d-file, so 31.Rxb8 is met by 31...Qd1+ 32.Kh2 Qh5+ 33.Kg1 Qd1+ with perpetual check; the game was drawn (Wikipedia, "Swindle (chess)"). 30.Qc2 keeps the c7-rook protected and covers d1, so Black's queen never gets to check the white king. The routine lesson: just before the "obvious" winning move, run the same scan you do every move: what are the opponent's checks and pins, which of my pieces are loose, which of his pieces did my move just release?

**Example 5: What honest post-game analysis finds**
Source: Carlsen–Nepomniachtchi, World Championship match, Dubai 2021, game 6 (move 40, last move before the time control)
FEN: `8/5pk1/5p2/2N4p/pq2p2P/b3P1P1/R2R1P1K/8 w - - 0 40`
Side to move: White
Solution: 40.Rdc2 f5 41.Nxa4 (about +1.3)
Why this example: Carlsen had been short of time from around move 33 and played 40.Nxe4 (0.00), reaching the time control safely. Post-game analysis (summarised on Wikipedia's article on the game) showed 40.Rdc2 wins the a4-pawn and leads to a much better endgame. A good post-game note does not just say "40.Rdc2 was better"; it classifies the cause: the decisive inaccuracy was a clock problem created at moves 30-35, not a calculation failure at move 40. Notice also that Carlsen's practical choice was not a mistake in the full sense: with seconds left, the safe move that reaches move 40 is often correct. Your post-game job is to fix the earlier time management so that next time you have the minutes to find Rdc2.

**Example 6: Carrying the last loss into the next game**
Source: Nepomniachtchi–Carlsen, World Championship match, Dubai 2021, game 9 (after 26...Ra4)
FEN: `3rb1k1/1Bp2pp1/4p3/4P2p/r1P3nP/1N4P1/P4P2/R3R1K1 w - - 1 27`
Side to move: White
Solution: 27.f3 (about +0.1; 27.Nc5 and 27.Bf3 are equally fine)
Why this example: A few days after the 136-move loss in game 6, and directly after another loss in game 8, Nepomniachtchi played 27.c5?? and after 27...c6 his bishop on b7 was trapped (about -2.3); Black won. Any calm move (27.f3, 27.Nc5, 27.Bf3) keeps equality. The bishop had just grabbed the b7-pawn and had only one way back; a fresh mind checks the retreat of a piece that has gone pawn-hunting. A player still processing earlier losses tends to play "hope" moves and stops scanning his own loose pieces. This is the strongest argument for a strict post-game protocol: process the loss, sleep, and walk into the next game with the previous result truly closed.

**Example 7: Finishing calmly**
Source: Carlsen–Karjakin, World Championship match, New York 2016, rapid tiebreak game 4 (after 48...Qf2)
FEN: `6k1/4bpp1/1p1p4/5R1P/4PQ2/5P2/r4q1P/2R4K w - - 3 49`
Side to move: White
Solution: 49.Rc8+ Kh7 50.Qh6+ gxh6 51.Rxf7# (or 50...Kxh6 51.Rh8#)
Why this example: After twelve classical games and three tense rapid games, Carlsen needed only a draw but was already winning. Black's queen and rook have reached White's second rank, so a careless move could still allow checks and counterplay. Carlsen chose the most forcing finish: check, then a queen sacrifice that mates. The principle for the end of an event: when winning, prefer the line you can calculate to the end (forced mate, simple material win, trade into a dead-won endgame) over "good" moves that leave the opponent counterplay. Calculation is cheapest when everything is forcing.

**Example 8: The last game, the last hour**
Source: Ding–Gukesh, World Championship match, Singapore 2024, game 14 (before White's 55th move)
FEN: `B7/8/4b3/4kp2/5Rp1/6P1/1r6/6K1 w - - 16 55`
Side to move: White
Solution: 55.Ra4 (about -0.1; not unique: 55.Bg2 is equal-best and 55.Rf1 also holds)
Why this example: The score was 6.5-6.5 before the last classical game. Gukesh, a pawn up in a drawish endgame, kept pressing; his plan for the whole match was to press in every game with both colours, and he said afterwards that it just takes one game for that strategy to pay off (Chess.com). Ding played 55.Rf2??, offering a rook trade; after 55...Rxf2 56.Kxf2 Bd5! the bishops also come off and the king and pawn ending is lost (about -35). Ding said he was stunned and needed a while to understand what he had done. Two lessons: the player with nothing to lose can keep asking questions for hours at almost no cost, and the defender's mistakes arrive late, when energy is lowest. Before any trade in an endgame, check the resulting pawn ending.

### 3. Notes

**A. Handling pressure**

Definition. Pressure is any condition that raises the emotional cost of the next decision: the clock, the stakes (must-win, norm, title), a sudden change on the board, or the opponent's reputation. Its effects are predictable: narrower attention, reliance on old evaluations, faster and less checked moves, or freezing and losing time.

Recognition signs (in yourself):
- You are thinking about the result, rating or prize instead of the position (Rowson's "Wanting").
- You stopped looking at the opponent's ideas and are only calculating your plan.
- Your hands want to move before your scan is finished.
- After a shock you keep replaying the previous move in your head.

Method used by strong players and coaches:
1. Name the moment. Critical moments (a change in pawn structure, a trade decision, the opponent's unexpected move, the transition to an endgame) deserve extra time. Recognising them is half the battle; Rowson calls missing them "Blinking".
2. Candidate moves first. Kotov's method (Think Like a Grandmaster): list the candidate moves, analyse each once, then choose. "Kotov syndrome" is the opposite: after a long, inconclusive think you play an unexamined move in a hurry. Jacob Aagaard makes the same point: list the candidates, work out their consequences, then choose, rather than choosing emotionally and justifying afterwards. When stuck, Aagaard's three questions (what are the weaknesses, what does the opponent want, which is my worst piece) restart your thinking.
3. Safety scan before every move: opponent's checks, captures, threats; your loose pieces; back rank and king. Blumenfeld's rule, reported by Kotov: look at the board once more with a beginner's eyes before you commit.
4. After a shock: hands off the pieces, one slow breath, then re-evaluate from scratch. Your previous evaluation no longer applies (Krogius's retained and inert images).
5. When losing: Webb's swindler's rules: admit it early, go active, give material to activate pieces, use elimination (discard moves that lose immediately, play the one left quickly), keep a neutral face.
6. When winning: do not overpress. Webb advises keeping the position solid and waiting for more mistakes rather than rushing to refute the first one. Prefer forcing, calculable lines.

Time trouble. Krogius classifies its causes as (a) gaps in knowledge or practice, (b) genuinely complex positions, (c) deliberate time trouble to unsettle the opponent, and (d) doubts: about your analysis, style, the importance of the game. Its effects include obvious moves, premature exchanges, postponing decisions and missing changes in the position (summary in Exeter Chess Club, "Clock control"). Botvinnik recommended training games played specifically to use time evenly. Krogius suggested analysing a plan several moves deep, then playing it quickly.

Clock rules for classical (90 minutes + 30 seconds per move from move 1). These are coaching benchmarks, not laws:
- Opening (to about move 15): spend most of the time only when you leave preparation. Target at least 70 minutes left at move 15.
- Middlegame: target about 45 minutes at move 25 and 20-25 at move 35.
- Maximum single think: about 15-20 minutes, only at a critical moment. WGM Natalia Pogonina notes that thinks longer than 20 minutes tend to leave players dizzy and blunder-prone (Chess.com, "Time Management").
- Under 5 minutes: you play on the increment. Spend about 20-30 seconds per move and keep a reserve of at least a minute. Choose moves that keep pieces protected and avoid opening lines toward your king. Use the opponent's time to prepare your reply.
- Ahead on the clock: Webb suggests choosing the sharper option; behind on the clock, choose the simpler one.
- Never play an instant move in a sharp position, even in time trouble; the five-second safety scan is always affordable with a 30-second increment.

Typical mistakes: spending 25 minutes on a move-12 decision that you then play anyway; refusing to simplify in a winning position "to win more"; offering or accepting a draw out of fear rather than evaluation; continuing a plan after the opponent's move changed the position.

How to train it: training games with a strict time plan; solving with a chess clock; puzzles of the "defend this lost position" type (look for stalemate, perpetual, fortress); review of your own games marking where you felt pressure and what you did.

**B. Pre-game routines**

Definition. The fixed set of habits from the evening before until move 1, plus the per-move habits you rehearse until they are automatic. The goal is a stable state: rested, fed, prepared, alert, and not over-excited.

What top players report:
- Consistency over novelty: Anand advises keeping your existing routines in big events; R.B. Ramesh stresses sleep, food, exercise and keeping the routine after a loss (ESPN, Candidates 2024).
- Short game-day preparation: ESPN (2019) reported Carlsen prepares only about 15-30 minutes on game days, versus about three hours for Caruana; both approaches work for their owners, which is why you must test your own.
- Physical base: before major events Caruana runs, swims and plays tennis and basketball; Carlsen runs, does yoga, plays football, skied daily before the 2018 match, and on advice from Norway's Olympic training centre switched his in-game drink from diluted orange juice to a milk mix (ESPN, 2019).
- Pre-start cue: GM Noël Studer arrives five minutes early, fills in the scoresheet, recalls a recent good tournament, and repeats one positive cue (Lichess blog, "Grandmaster pre-game routine").

Checklist and timeline (classical round at 15:00):
- Evening before (until 22:00): decide the opening and one alternative; review existing files only; prepare bag (pens, water, snack, ID, printed pairing); screens off 45-60 minutes before a fixed bedtime.
- Morning (08:00-11:30): normal breakfast; walk or light exercise; 60-90 minutes of opening review of lines you already know: critical branch, first moves out of book, typical middlegame plans.
- 13:30 (90 minutes before): last meal, familiar food, carbohydrate plus protein; no new lines after this point.
- 14:00-14:40: rest, short walk, a few easy tactics to switch pattern recognition on (not hard ones that create doubt).
- 14:45 (15 minutes before): toilet, water bottle, phone left behind or switched off as the regulations require, arrive at the board.
- 14:55: scoresheet, breathing, one cue word.
- During the game: per-move safety scan; quick note of time used at moves 15, 25, 35 against your benchmarks.

Handling a surprise in the opening: spend real time on the first move out of book; choose a solid setup you understand; avoid forcing lines you have not checked to the end (Example 3); remember that the opponent's preparation also runs out.

Typical mistakes: studying a new line at the board an hour before the round; heavy or unfamiliar meals; arriving late and starting in a rush; changing your routine after one bad result; pre-game routines so long that they cost energy.

How to train it: rehearse the routine in local tournaments and rapid events before using it in a big one; keep a one-line log after each game ("slept 7 h, prep 90 min, felt sharp/flat") and adjust from evidence.

**C. Post-game discipline**

Definition. What you do from the moment the result is decided until the next game begins: the last look before resigning or agreeing a draw, the emotional reset, the analysis, and the conversion of the analysis into training.

The last look (before resigning or agreeing a draw in a worse position): five minutes on forcing moves only. Checks, captures, stalemate patterns (a boxed-in king with blocked pawns), perpetual-check routes, fortress ideas. Kasparov in 1997 skipped this and resigned a position with drawing chances.

Post-game protocol:
1. Immediately: shake hands, sign the scoresheet, optional short post-mortem with the opponent (listen more than talk).
2. First hour: food, water, walk. No engine, no social media.
3. Evening (or after the event): own analysis first. Mark the key moments without an engine; analyse them on a board; write variations and questions (Pruijssers method).
4. Then the engine: compare only the big swings; find where your evaluation and the engine's diverge and ask why.
5. Write two to four lessons, each with a move number and a cause tag: calculation, evaluation, time, psychology, opening knowledge.
6. Feed the lessons into training: a recurring tag (for example "time" in five games) becomes next month's training focus.

Handling losses and tilt. Tilt is when the emotional residue of one game damages the next. Example 6 shows how dangerous it is at the highest level. The best players treat each game as a new start: a Lichess analysis of all of Carlsen's classical games since 2010 (blog by user jk_182) found he scored about 72% in games directly after a loss, versus about 65% after a win and 64% after a draw. Practical rules: no deep analysis of a painful loss on the night before the next round if it costs sleep; write one sentence about what went wrong, then close the file until after the event; next morning, start the normal routine.

Handling wins. A win is also a disruption. Gelfand's loss the day after his game-7 win (Example 3) is a reminder that elation reduces caution. Analyse wins as strictly as losses; Botvinnik annotated and published his own games so that others could find his mistakes.

Typical mistakes: blaming luck or conditions; analysing only the losing move instead of the decision chain that led to it; letting the engine do all the thinking; never reviewing old lesson notes.

**D. Managing energy across an event**

Definition. Planning physical and mental resources across all rounds: sleep, food, physical activity, preparation volume, and in-game effort, so that your level in rounds 7-9 matches rounds 1-3.

Evidence (state only what sources show):
- Stress response: heart rate rises about 6-11 beats per minute during a game, with sympathetic activation; energy cost is modest, about 1.5-1.7 kcal per minute (Troubat et al., 2009; 20 male players, mean rating about 1757).
- The "6,000 calories per day" claim is not supported by measurement (Statistical Modeling blog, 2025, tracing Sapolsky's figure).
- Weight loss in long events is real (ESPN, 2019: Caruana, Karpov 1984-85, Kasimdzhanov 2004), mainly from stress, smaller meals and disrupted sleep.
- Sleep studies in chess players are small (Moen et al., 2020, 14 players); good sleep is still standard sports advice.
- Load management: ESPN (2019) noted Carlsen played about six to eight events a year, fewer than many peers, and took long breaks to recover.

Event-energy plan (nine-round open, one game a day, one double-round day, one rest day):
- Rounds 1-3: play solid, good chess; Ramesh emphasises a good start because a bad start becomes a long, draining fight.
- Double-round day: 30-45 minutes of preparation for the morning game only; between rounds a real meal and 20-30 minutes lying down; prepare game two in 30 minutes; no engine look at game one.
- Rest day: sleep in, sport or a long walk, two to three hours of chess at most.
- Long game the night before: shorter preparation next morning; choose a familiar opening; protect sleep over preparation.
- Last round: decide the target before the game (what result do you need for the prize, norm or rating goal?). If a draw is enough, choose a solid opening but still play the position: offering a draw from a better position can be a rational match decision (Carlsen in game 12 of the 2018 match, then winning the rapid tiebreak 3-0), but it was criticised by Kasparov and only makes sense when the overall situation favours it. If you must win, choose a long, balanced game with many pieces and let the opponent make decisions late, as Gukesh did in 2024.

In-game energy: stand up and walk when the opponent is thinking; drink regularly; a small snack after move 30 in long games; spend your concentration in bursts at critical moments, not uniformly.

Typical mistakes: late-night blitz or analysis between rounds; skipping meals because of nerves; spending the rest day on eight hours of preparation; playing for a win in the last round "on autopilot" without asking what result you actually need.

**Links to other ideas.** Handling pressure links to calculation method (candidate moves, blunder checks) and to defence (fortresses, perpetuals, stalemate). Pre-game routines link to opening repertoire design (a repertoire you can review in 60 minutes). Post-game discipline links to every other topic because it decides what you train next. Energy management links to endgame technique: most energy errors happen in long endgames.

**Key sources**
- Nikolai Krogius, Psychology in Chess (RHM, 1976): images, retained images, causes and effects of time trouble (summarised in Exeter Chess Club, "Clock control", and in F. Gobet, "Errare humanum est", The Psychologist).
- Alexander Kotov, Think Like a Grandmaster (Batsford, 1971): candidate moves, the tree of analysis, Kotov syndrome, Blumenfeld's rule.
- Jonathan Rowson, The Seven Deadly Chess Sins (Gambit, 2000): Thinking, Blinking, Wanting, Materialism, Egoism, Perfectionism, Looseness. Further reading: Rowson, Chess for Zebras (Gambit, 2005).
- Simon Webb, Chess for Tigers (1978; Batsford editions): swindling, clock management, winning won positions.
- Jacob Aagaard, Thinking Inside the Box (Quality Chess): the three questions and the decision process.
- GM Roeland Pruijssers, "How to analyze your own chess games correctly" (Chess.com blog).
- GM Noël Studer, "Grandmaster pre-game routine" (Lichess blog, 2023).
- WGM Natalia Pogonina, "Time Management" (Chess.com).
- ESPN, "The grandmaster diet: How to lose weight while barely moving" (2019); ESPN India, "FIDE Candidates 2024: How do you ace the chess marathon?" (Ramesh, Anand).
- Troubat, Fargeas-Gluck, Tulppo, Dugué, "The stress of chess players as a model to study the effects of psychological stimuli on physiological responses", European Journal of Applied Physiology 105 (2009).
- Moen, Olsen, Hrozanova, "Associations between sleep patterns and performance development among Norwegian chess players", Frontiers in Psychology 11 (2020).
- Statistical Modeling, Causal Inference, and Social Science blog, "It's Sapolsky time..." (June 2025), on the 6,000-calorie claim.
- ChessBase: "Chess blindness of the champions" (Sochi 2014); "How could Kramnik overlook the mate?" (2006). Chess.com reports on WCh 2013 game 9, 2018 game 12 and 2024 game 14. TWIC report on Sochi 2014 game 6. Wikipedia: "Swindle (chess)", "Deep Blue versus Garry Kasparov", "Carlsen versus Nepomniachtchi, World Chess Championship 2021, Game 6".

### 4. Practice

**P1 (easy)**
Source: Nepomniachtchi–Carlsen, World Championship match, Dubai 2021, game 9 (after 27.c5??)
FEN: `3rb1k1/1Bp2pp1/4p3/2P1P2p/r5nP/1N4P1/P4P2/R3R1K1 b - - 0 27`
Side to move: Black
Solution: 27...c6 28.f3 Nh6
Unique: yes (27...c6 wins the trapped b7-bishop, about -2.3; the next best moves are about equal)
Your opponent is tilting after earlier losses and has just moved the c-pawn past your c7-pawn. Punish it: 27...c6 shuts the bishop in on b7, and ...Rb8 or ...Ra7 will collect it. When the opponent's last move looks careless, check first which of his pieces lost its retreat.

**P2 (easy)**
Source: Anand–Carlsen, World Championship match, Chennai 2013, game 9 (after 28.Nf1??)
FEN: `2bqnrk1/5p1p/5PpQ/3pP1P1/2pP1R2/2P5/6BP/1q3NK1 b - - 1 28`
Side to move: Black
Solution: 28...Qe1 29.Rh4 Qxh4 30.Qxh4 Qa5
Unique: yes (28...Qe1 about -4.8; 28...Bg4? about +2.6)
White, in a must-win, hopes for 29.Rh4 and mate on h7. 28...Qe1! pins the knight to the king and covers h4, so after 29.Rh4 Black simply takes the rook. Under pressure you must find the one defensive move that answers the threat directly, not a counterattack.

**P3 (easy-medium)**
Source: Evans–Reshevsky, U.S. Championship, New York 1963/64 (after 47.h4 Re2+ 48.Kh1)
FEN: `2Q5/5Rpk/8/1p2p1qp/1P2Pn1P/5PP1/4r3/7K b - - 2 48`
Side to move: Black
Solution: 48...Qg6 49.Rf8 Qe6 50.Rh8+ Kg6 51.Qxe6+ Nxe6
Unique: no. 48...Re1+ (repeating, about -4.4 at depth 22, then ...Qg6) is equally good; the one move that throws the win away is 48...Qxg3?? (49.Qg8+! Kxg8 50.Rxg7+ with stalemate or perpetual).
The opponent offers a pawn on g3. Before taking, look at his king: if all White's pawns are blocked and the king has no moves, every capture near it may create stalemate. The safe win is to trade queens and convert a piece up (Wikipedia's note on the game).

**P4 (medium)**
Source: Karpov–Csom, Bad Lauterberg 1977
FEN: `q3r2k/2QR3n/pp2pp2/8/P1P5/1P4N1/6n1/6K1 b - - 0 49`
Side to move: Black
Solution: 49...Ng5 50.Qb7 Qxb7 51.Rxb7
Unique: yes (49...Ng5 about -4.5; 49...Nf8?? allows mate)
Karpov was dead lost and set a trap. In the game Csom played 49...Nf8?? and 50.Nf5!! mated by force (50...exf5 51.Qh2+ Nh4 52.Qxh4+ Kg8 53.Qg3+ Ng6 54.Qxg6+ Kh8 55.Qg7#). 49...Ng5 brings the knight back to guard f7 and h7, so the Nf5 and Qh2 ideas fail; after 50.Qb7 Qxb7 51.Rxb7 Black is a piece up in the endgame. Winning players are swindled when they make a "natural" move without asking what the losing side wants.

**P5 (medium)**
Source: Carlsen–Anand, World Championship match, Sochi 2014, game 6 (after 26.Kd2? a4?)
FEN: `6rr/1k3p2/1pb1p1np/2p1P2R/p1P3R1/2P1B3/P1BK1PP1/8 w - - 0 27`
Side to move: White
Solution: 27.Ke2 Ne7
Unique: no (27.Ke2 about +0.4; 27.Rg3 +0.2, 27.Kd1 and 27.f3 0.00 also hold; 27.Bxa4?? loses to 27...Nxe5, about -5)
You have just blundered and the opponent missed it. The ...Nxe5 trick (discovered attack on g4 plus ...Nxc4 with check) is still on the board. Fix it now: 27.Ke2 takes the king off the d-file so ...Nxc4 is no longer check. Carlsen played exactly this. Relief is dangerous; your first job after a lucky escape is to remove the tactic for good.

**P6 (medium)**
Source: Keres–Eliskases, Noordwijk 1938
FEN: `8/PP6/r7/8/8/2k5/8/1K6 b - - 0 56`
Side to move: Black
Solution: 56...Rb6+ 57.Kc1 Rh6
Unique: yes (56...Rxa7? 57.b8=Q, about +2.8; 56...Ra5?? loses)
Two connected pawns on the seventh look decisive. The calm defender finds 56...Rb6+! 57.Kc1 Rh6!, threatening ...Rh1 mate, so White never has time to promote and the game was drawn. When lost, look first for checks and mating threats against a king that is short of squares.

**P7 (medium)**
Source: Grischuk–Polgar, Biel 2007 (after 60.Ne5+ Kh3)
FEN: `8/8/5n2/4N3/5P2/6Pk/5K2/8 w - - 1 61`
Side to move: White
Solution: 61.f5
Unique: yes (61.f5 about +8 and winning; 61.Kf3? Ng4! draws)
Polgar's 60...Kh3 invited 61.Kf3?, and after 61...Ng4! White has nothing; the game was drawn. The winning move keeps the pawns advancing and does not walk into knight forks. When your opponent suddenly puts the king on a "silly" square, ask what it is waiting for.

**P8 (medium-hard)**
Source: Ivanchuk–Moiseenko, Russian Team Championship, Sochi 2005 (after 30.Rb7?)
FEN: `1r1q3k/1R1n2pp/1p2R3/6r1/1P2Q3/P3P3/1B3PP1/6K1 b - - 1 30`
Side to move: Black
Solution: 30...Nf8 31.Bxg7+ Kg8
Unique: yes (30...Nf8 about 0.0; every other move loses, for example 30...Kg8 about +6.9)
The b8-rook is attacked and Black is lost on material. 30...Nf8!! attacks the e6-rook and clears the d-file: after 31.Rxb8 Qd1+ 32.Kh2 Qh5+ 33.Kg1 Qd1+ Black has perpetual check, and 31.Bxg7+ Kg8 also holds. The game was drawn. This is what a defender under pressure must do: count the opponent's threats, then look for the move that creates threats of your own.

**P9 (hard)**
Source: Carlsen–Nepomniachtchi, World Championship match, Dubai 2021, game 6 (after 130.Kh3, move 130 of a 7-hour game)
FEN: `4k3/8/8/4PR2/5P2/6NK/q7/8 b - - 2 130`
Side to move: Black
Solution: 130...Qc2
Unique: no. 7-piece tablebase: only 130...Qc2 and 130...Qb1 draw; every other move loses, including the game's 130...Qe6?.
In queen versus rook, knight and two pawns, the defender needs checking distance: both drawing moves keep the queen on the far side of the board, where it can check the white king from a distance. The game's 130...Qe6 brought the queen close to the white pieces; after 131.Kh4 Qh6+ 132.Nh5 the knight shielded the king and the pawns advanced with tempo. The lesson for energy management: the final hour of a long game demands the same discipline as the first, and a practical defender keeps his queen at a distance in such endings.

**P10 (hard)**
Source: Deep Fritz 10–Kramnik, Man vs Machine, Bonn 2006, game 2 (after 34.Nxf8)
FEN: `5N1k/q5p1/7p/4P3/pp2Q3/8/1P4PP/2b4K b - - 0 34`
Side to move: Black
Solution: 34...Kg8 35.Ng6 Qe3
Unique: no (34...Kg8 0.00; 34...g6 about +0.2 is also playable; 34...Qe3?? 35.Qh7# was the game)
The line you calculated five moves ago did not include the knight on f8. Rescan: the white queen and knight both see h7. 34...Kg8 takes the king off the mating square and keeps ...Qe3/...Qf2 counterplay; ChessBase gave it as the drawing move. Routine before every move: "what are his checks, and where can he mate me?"

### 5. Checkpoint (test)

Pass: 13 of 17

**Handling pressure**

Q1. Classical game, 90 minutes + 30 seconds. Move 34, you have 4 minutes left, your opponent 25. The position is sharp with queens on and you suspect a winning combination exists but you cannot calculate it to the end. What is the best practical approach?
A) Spend 3 minutes calculating the combination; if it works, play it; the increment will save you afterwards.
B) Spend about a minute on a safety scan and choose a sound move that keeps your pieces protected and your king covered; play the next moves on the increment, and calculate the combination only if it becomes clearly forced.
C) Play the combination immediately because hesitation in time trouble is worse than a risk.
D) Offer a draw to stop the clock pressure.
Answer: B
Why: With 4 minutes you cannot verify a long line, and spending 3 minutes leaves 1 minute plus increment for a complicated position: the classic Krogius effect pattern (rushed obvious moves, missed changes). A combination you cannot verify is a gamble; D gives away a position that may be good. Keep the position under control, keep a reserve, and let the opponent, who has more time, make the committal decisions.

Q2. Your opponent plays a move you did not consider at all. Your evaluation was +1.5 for you. What is the correct first step?
A) Continue your plan; unexpected moves are usually weak.
B) Recalculate your main line to see whether it still works.
C) Stop and look at the new position from zero: what has the move changed (lines, loose pieces, checks, captures, threats), before returning to any plan.
D) Play quickly to show confidence.
Answer: C
Why: The old evaluation and the old line belong to a position that no longer exists (Krogius's retained and inert images). Recalculating the old line (B) is the same mistake in disguise. Example: Sochi 2014, game 6, where both players kept their previous picture after 26.Kd2.

Q3. Find the calm swindler's finish.
Source: Karpov–Csom, Bad Lauterberg 1977 (after 49...Nf8??)
FEN: `q3rn1k/2QR4/pp2pp2/8/P1P5/1P4N1/6n1/6K1 w - - 1 50`
Side to move: White
Answer: 50.Nf5 exf5 51.Qh2+ Nh4 52.Qxh4+ Kg8 53.Qg3+ Ng6 54.Qxg6+ Kh8 55.Qg7#
Why: Karpov was lost but kept his pieces aimed at the black king. 50.Nf5!! threatens Qh2+ and Rh7 mates; mate follows in all lines (engine: mate in 7). The losing side who stays alert gets these chances only because he has not mentally resigned.

Q4. You need a win in the last round. After 30 moves you have a slightly better, complex position with 35 minutes against your opponent's 8. Which plan is best?
A) Force matters immediately with a speculative sacrifice while the opponent is short of time.
B) Keep the tension and make useful, safe moves that pose questions, while avoiding exchanges that remove complexity; let the opponent make difficult decisions on the clock.
C) Simplify into an endgame where you are slightly better to avoid risk.
D) Play very fast yourself to increase his panic.
Answer: B
Why: Webb's clock advice: when ahead on time choose the sharper, more complex option, but complexity is not the same as speculation (A). Blitzing yourself (D) throws away your clock advantage and invites your own mistakes. Simplifying (C) reduces the opponent's chances to go wrong when you need a win.

**Pre-game routines**

Q5. Your round starts at 15:00. At 13:45 you discover a dangerous new idea in your opponent's main line. What should you do?
A) Analyse it deeply until the round; it could decide the game.
B) Switch to a completely different opening you have not played this year.
C) Note it briefly, decide on a simple, sound reply you already understand (or play your prepared alternative), then stop and follow your normal pre-game routine.
D) Ignore it entirely.
Answer: C
Why: Deep new work in the last 90 minutes costs energy and creates doubt (one of Krogius's causes of time trouble). An unfamiliar opening (B) is worse than a known one with a small risk. Ignoring it (D) is careless. A clear, simple decision followed by your normal routine protects both preparation and state.

Q6. Your opponent deviates on move 9 with a move you have never seen, and you sense deep preparation. Which approach is best?
A) Go for the sharpest forcing line, since you must punish the novelty.
B) Spend real time now, choose a solid developing setup you understand, and avoid forcing lines you cannot calculate to the end.
C) Play fast to make him think you know it.
D) Offer a draw.
Answer: B
Why: Example 3 (Gelfand, Moscow 2012) shows the cost of entering forcing lines inside the opponent's preparation. The first moves out of book are worth time; the goal is a playable middlegame, not a refutation.

Q7. You often blunder in the first 5-10 moves after leaving preparation. Which routine change is most targeted?
A) Longer opening preparation in the morning.
B) Add a fixed "out of book" checkpoint: when preparation ends, note the clock, take at least 5-10 minutes for an assessment (structure, plans, opponent's threats) and run the full safety scan on every move until the position settles.
C) Play more blitz before the round to warm up.
D) Drink coffee before the game.
Answer: B
Why: The problem is a transition point, so the fix is a routine at that transition. More preparation (A) only moves the transition later; blitz before the round (C) tends to encourage fast, unchecked moves.

Q8. Choose the king move.
Source: Deep Blue–Kasparov, New York 1997, game 2 (after 43...Qb6+)
FEN: `R7/1r3kp1/1qQb1p1p/1p1PpP2/1Pp1B3/2P4P/6P1/6K1 w - - 11 44`
Solution: 44.Kh1
Side to move: White
Which move gives Black the fewest checking chances? A) 44.Kf1 B) 44.Kh1 C) 44.Kh2 D) 44.Qxb6
Answer: B
Why: Engine: 44.Kh1 about +4.0, 44.Kh2 +3.6, 44.Qxb6 +3.5 (all winning), 44.Kf1 +2.7. With the king on f1, the black queen can check on e3, c1 and f4 and the line 44...Rb8 45.Ra6 Qe3! gives drawing chances; on h1 the king is shielded by g2 and h3. C and D also win, which is why the question asks for the safest choice. A routine before every king move: list the opponent's checks in the new position.

**Post-game discipline**

Q9. You lost a five-hour game at 20:30; the next round is at 10:00. What is the best plan for the evening?
A) Analyse the game with the engine until midnight so you do not repeat the mistake tomorrow.
B) Short post-mortem, meal, walk, one written sentence about the main mistake, light check of tomorrow's opening, normal bedtime; full analysis after the event.
C) Play online blitz to get the loss out of your system.
D) Skip dinner and prepare a new opening for tomorrow.
Answer: B
Why: During an event, sleep and emotional reset matter more than complete analysis. Engine analysis of a painful loss late at night (A) costs sleep and keeps the loss active; blitz (C) adds fatigue and frustration. R.B. Ramesh's advice is to keep the routine after a loss.

Q10. What is the correct order for analysing a tournament game?
A) Engine first to find the mistakes, then try to understand them.
B) Mark key moments without an engine, analyse them yourself and write your lines down, then compare with the engine focusing on large swings, then write two to four lessons with causes.
C) Only analyse the moment where you lost.
D) Ask the opponent at the post-mortem and treat their view as final.
Answer: B
Why: This is the Pruijssers method and Botvinnik's principle of self-analysis. Engine-first analysis (A) skips the part that trains your own judgement; analysing only the final error (C) misses the decision chain that led to it.

Q11. In a post-game review you see that your losing move came at move 39 with 40 seconds left, after spending 35 minutes on moves 18-20. How should you tag the error?
A) Calculation error at move 39.
B) Time-management error originating at moves 18-20, with move 39 as its consequence.
C) Bad luck.
D) Opening error.
Answer: B
Why: The move-39 mistake is real, but the cause that you can fix is the earlier time spending. Tagging it only as calculation (A) leads to the wrong training. Compare Example 5: Carlsen's 40.Nxe4 was a consequence of time trouble that started around move 33.

Q12. Post-mortem question: what should White have played instead of 45.c7??
Source: Bouaziz–Miles, Riga Interzonal 1979 (after 44...Rh1)
FEN: `5bk1/5pp1/p1P5/8/1p4Pp/5P1P/P1RR1QK1/1q5r w - - 0 45`
Solution: 45.g5
Side to move: White
Options: A) 45.c7 B) 45.g5 C) 45.Qe2 D) 45.Rd8
Answer: B
Why: In the game 45.c7?? allowed 45...Rxh3!!, with a mating attack on the white king (engine: 0.00 right after 45...Rxh3; Miles went on to win). After 45.g5 (about +8.7) the sacrifice no longer works, because 45...Rxh3 46.Kxh3 leaves Black without a follow-up, and the c-pawn decides later. 45.Rd8 (+3.3) also wins but less cleanly; 45.Qe2?? allows 45...Qg1 mate. The post-game lesson: a passed pawn running to promotion is not the priority while the opponent's queen and rook are next to your king; first remove the sacrifice, then promote.

Q13. After a painful loss you notice you are thinking about it during the next game. Which in-game technique is most useful?
A) Try harder to win quickly to make up the points.
B) Use your routine cues: write the move, look at the clock benchmark, run the safety scan; bring attention back to the current position each time your mind drifts.
C) Offer an early draw to avoid another loss.
D) Analyse the previous game mentally during the opponent's time so it is out of the way.
Answer: B
Why: Tilt shows up as "hope" moves and missing your own loose pieces (Example 6). Routine cues give attention a concrete job. A and C let the previous result decide today's strategy.

**Managing energy across an event**

Q14. Nine-round open with a double round on day 3 (10:00 and 16:00). Your morning game lasts until 14:30 and you lose. What is best before the 16:00 game?
A) Analyse the morning game with an engine to understand the loss.
B) Eat a proper meal, lie down for 20-30 minutes, then 20-30 minutes of light preparation for the next opponent; no analysis of the morning game.
C) Skip lunch to have more preparation time.
D) Play a few online blitz games to stay sharp.
Answer: B
Why: With only 90 minutes, energy and an emotional reset are the scarce resources. Analysis of the morning game (A) keeps the loss active; skipping food (C) costs you in the last hours of the afternoon game.

Q15. Last round. A draw guarantees you a GM norm; your opponent needs to win for a prize. Which approach fits?
A) Play your sharpest opening to "go out in style".
B) Choose a solid, familiar opening, keep the position simple and safe, accept a draw if offered in a balanced position, but keep playing normal, correct chess if the opponent overpresses.
C) Offer a draw on move 1 and resign if refused.
D) Play extremely passively and avoid all exchanges.
Answer: B
Why: Your target is clear before the round, so your risk level should match it. The opponent must take risks; solid, active, correct chess punishes overpressing. Extreme passivity (D) often loses, because it gives the side that must win a free hand.

Q16. Which statement about energy in tournament chess is supported by evidence?
A) Grandmasters burn about 6,000 calories a day in tournaments, so you should eat far more than usual.
B) A chess game triggers a clear stress response (higher heart rate, sympathetic activation) but only modest energy expenditure; weight loss in long events comes mainly from stress, smaller meals and disrupted sleep.
C) Chess has no measurable physiological effect.
D) Sleep has been proven to add about 50 rating points per extra hour.
Answer: B
Why: Troubat et al. (2009) measured heart rate up from about 75 to 81-86 and energy use of about 1.5-1.7 kcal per minute; the 6,000-calorie claim (A) has been traced to a misread study; C contradicts the data; D has no support (the 2020 Norwegian sleep study was small and found no significant link with rating change).

Q17. Find the winning simplification.
Source: Ding–Gukesh, World Championship match, Singapore 2024, game 14 (after 55.Rf2??)
FEN: `B7/8/4b3/4kp2/6p1/6P1/1r3R2/6K1 b - - 17 55`
Side to move: Black
Answer: 55...Rxf2 56.Kxf2 Bd5 57.Bxd5 Kxd5 58.Ke3 Ke5
Why: The rook trade and then the bishop trade (56...Bd5!, which White cannot avoid without losing the bishop or allowing the black king in) lead to a king and pawn ending where Black's extra pawn and active king win (engine about -35). Gukesh saw it and won the title. Every other 55th move keeps the game drawish (about -0.2 to -0.3). When the opponent offers a trade late in a long game, calculate the pawn ending to the end; it is often the most forcing and least risky way to win.


---

## Topic: Deep Self-Analysis  (Level 4 FIDE & Competitive, site id l4m4)

### 1. Lesson

**Part 1: Honest self-criticism**
- Board: FEN: `5r1k/q5p1/1b2p2p/4P3/pp1NQ3/4P3/1P4PP/2R3K1 w - - 0 32`  (side to move: White)
- Source: Deep Fritz 10 vs Vladimir Kramnik, Man vs Machine match (game 2), Bonn 2006
- Moves to show: 32.Nxe6 Bxe3+ 33.Kh1 Bxc1 34.Nxf8 Qe3 35.Qh7#
- Text:
  The reigning world champion had defended well against the machine and had calculated this line in advance. He even rechecked it after every move. After 34.Nxf8 he played 34...Qe3, offering a queen trade, and was mated at once by 35.Qh7#. 34...Kg8! would have held: after 35.Ng6 Qe3 36.Qc4+ Kh7 37.Nf8+ the game ends in a perpetual, and Stockfish 16 gives 0.00. Kramnik told the press it was "some kind of blackout", and he said he could not find an explanation. ChessBase gave two reasons. First, his attention was on the queenside pawns and on ways to deflect the white queen. Second, the trainer Alexander Roshal noted that a queen mating on h7 with support from a knight on f8 is a very rare pattern. With the knight on g5 or f6, h7 would have stood out as a mating square at once. From f8 the knight did not trigger the alarm.

  Honest self-criticism starts here. "I blundered" is a verdict, not an analysis. A real post-mortem asks what kind of failure it was and why it happened at that moment. Kramnik's error was not a gap in calculating skill. He had calculated deeper lines correctly. It was a perception error, a blind spot created by an unusual piece placement, and it came at the moment the position changed: the knight had just landed on f8. Coaches call the general mechanism a "retained image". You keep working with the picture of the position as it was a move or two earlier and fail to re-scan after a capture or a piece arrives. The cure is different for each kind of error. A calculation error calls for more calculation training. A perception error calls for a fixed scanning habit, done on every move, above all right after a capture. Do it even in lines you have already "solved".

  Strong players are brutally specific about their own mistakes. Botvinnik argued in the foreword to *One Hundred Selected Games* that you should publish your annotations so that others can criticise them, because public scrutiny keeps the analysis honest. In *Training for the Tournament Player* (Dvoretsky and Yusupov), the chapter on analysing your own games asks for four things: find the turning points, find the reasons for the mistakes, look for missed possibilities, and check the opening. Dvoretsky adds a warning about self-annotation. Winners tend to credit deep planning. Losers tend to blame chance. Both stories are comfortable, and both are usually false.

  Typical mistakes in self-analysis include switching on the engine before forming your own view, labelling everything "time trouble" or "nerves", and annotating only the moves where the evaluation bar jumped. Also look at the decision that put you there: the quiet move ten moves earlier that made the blunder possible.
- Remember:
  - Name the error type (calculation, evaluation, perception or blind spot, time, psychology, knowledge) before you name the move.
  - Blind spots cluster: unusual piece placement, backward moves, quiet moves, and the move right after a capture.
  - Re-scan checks, captures and threats for both sides on every move, even in a line you "already calculated".
  - Your own lines come first, the engine second. Otherwise you learn the engine's thinking, not your own weaknesses.
  - An honest annotator writes down what they actually thought at the board, not what they now know was right.

**Part 2: Finding psychological weaknesses**
- Board: FEN: `B7/8/4b3/4kp2/6p1/6P1/1r3R2/6K1 b - - 17 55`  (side to move: Black)
- Source: Ding Liren vs Gukesh D, FIDE World Championship (game 14), Singapore 2024
- Moves to show: 55...Rxf2 56.Kxf2 Bd5 57.Bxd5 Kxd5 58.Ke3 Ke5
- Text:
  With the score 6.5-6.5 and the last classical game under way, Ding was a pawn down in a rook-and-bishop ending. Engines considered it holdable. In the position before the diagram he had several quiet moves that kept the draw: 55.Bg2, 55.Ra4 and 55.Bc6 are all close to equal. He played 55.Rf2, offering a rook trade. The trade had worked for him earlier in the match. Here, after 55...Rxf2 56.Kxf2 Bd5, the bishops come off and Black's king reaches the centre with an extra pawn: the king-and-pawn ending is lost. After the game Ding said he was "totally in shock" once he understood what he had done.

  This was not a failure of chess knowledge. Ding knows pawn endings at world-class level. It was a decision taken under accumulated tension, in a long defence, with the match on the line. The urge to "end the suffering" pushed him toward simplification. Jonathan Rowson's *The Seven Deadly Chess Sins* (Gambit) gives a working vocabulary for such errors. **Thinking**: unnecessary or mistaken thinking. **Blinking**: missing the critical moment or failing to decide. **Wanting**: caring too much about the result. **Materialism**: neglecting non-material factors. **Egoism**: not paying enough attention to the opponent and their ideas. **Perfectionism**: running out of time by trying too hard. **Looseness**: losing focus or "losing the plot". Ding's 55.Rf2 combines wanting (the wish for the game to be over) with blinking: a liquidation is always a critical moment, and he did not treat it as one.

  To find your own psychological weaknesses, look for patterns across many games, not explanations for a single game. Typical signatures:
  - Blunders cluster in winning positions (looseness).
  - Losses follow a long think that produced nothing (perfectionism).
  - Collapses come in the game after a painful loss (tilt).
  - Bad moves come right after the opponent's surprise (blinking).
  - Recurring "I didn't consider his reply" (egoism, or what Dan Heisman calls "hope chess": moving without checking the opponent's forcing answers).

  The evidence is in your scoresheets. Note the clock time for every move, and add one honest sentence about what you felt.

  Two mistakes are typical. The first is treating psychology as an excuse ("I was nervous") instead of a trainable skill. The second is fixing the symptom instead of the trigger. If you collapse after liquidations, the fix is a rule: "every trade into a pawn ending gets a full stop and a fresh count". "Concentrate harder" is not a fix.
- Remember:
  - A psychological weakness shows up as a pattern across games, never in a single game.
  - Every trade into a simpler ending, especially a pawn ending, is a critical moment: stop, count, calculate.
  - Write clock times and a one-line feeling on the scoresheet. They are the raw data for psychology.
  - Map each recurring error to a Rowson sin, then design a rule that triggers before that situation arises.
  - Emotional states carry over: the game after a loss needs a reset routine.

**Part 3: Refining decisions with the coach and AI**
- Board: FEN: `5k2/8/5pK1/5PbP/2Bn4/8/8/8 b - - 8 68`  (side to move: Black)
- Source: Magnus Carlsen vs Fabiano Caruana, World Championship (game 6), London 2018
- Moves to show: 68...Bh4 69.Bd5 Ne2 70.Bf3 Ng1
- Text:
  Caruana, a piece up, pressed for many moves against Carlsen's fortress and played 68...Nf3; the game was drawn. Shortly afterwards the engine Sesse announced that 68...Bh4!! wins, with mate in 30. Chess.com's report says the win was checked with Sesse, Stockfish and endgame tablebases. Garry Kasparov tweeted the line 69.Bd5 Ne2 70.Bf3 Ng1!!. Leading grandmasters with the engine in front of them could not fully explain the winning paths. Carlsen said he would not disagree with the computers, "I just don't understand it", and admitted he had become "way too casual" earlier in the game. Our Stockfish 16 check shows how the engine gets there. At depth 18 to 22 it rates 68...Bh4, 68...Nf3 and 68...Nc6 as equal (about -1.2 each), so a quick glance at the engine would have told you nothing. Only from about depth 26 does 68...Bh4 pull ahead (about -2.0), and at depth 30 it stands at about -3 while every other move stays near -1. Engine evaluations need time to settle before you trust them.

  The example shows what engines are for in self-analysis and what they are not for. An engine is an oracle for *facts* about a position: whether a move loses, whether a line works, whether an endgame is a tablebase win. It is not a teacher of *understanding*. A move like 68...Bh4 that no human could find is not a training target. The useful question is: "what did I fail to consider, and could I have found it?" In this ending, the honest lesson for Black is a method lesson: in a long technical ending, look for king-and-knight manoeuvres that go backwards (…Ng1!) and for bishop moves that "make room" rather than attack. The lesson is not "I should have seen a 30-move mate".

  The professional workflow has three passes. First, your own analysis with no engine, recording the candidate moves you actually considered. Second, discuss it with a coach or a strong partner, who sees your thinking patterns, not just your moves. Third, run the engine as a blunder check and a source of refutations. When the engine's top move is not on your list, ask "why not my move?" Play your move and let the engine show the refutation, then put the reason into one sentence. A sentence like "...Nxe5 works because the knight lands on c4 with check" is something you can learn. "+2.4" is a number you will forget.

  Know the engines' limits. In closed, blocked or fortress positions, the number can mislead: an engine may show +1.5 in a dead-drawn fortress, or 0.00 where a human can still press for many hours. With seven pieces or fewer, use tablebases. In strategic positions, compare engines. Leela Chess Zero (neural network) and Stockfish sometimes disagree, and the disagreement is itself information. Game-report tools and personalised puzzle sets are useful because they search *across* dozens of games for recurring weak themes. That is pattern-finding a human coach would need weeks to do by hand. The coach then turns the pattern into a training plan.
- Remember:
  - Your own analysis first, then the coach, then the engine. Reverse that order and you learn nothing about yourself.
  - Use the engine to ask "why not my move?", and write the answer in words.
  - Separate learnable lessons from engine-only miracles. Train the method, not the 30-move line.
  - Distrust engine numbers in fortresses and blocked structures. Use tablebases for 7 pieces or fewer, and cross-check engines.
  - Tools that scan many games find recurring themes. A coach turns themes into a training plan.

### 2. Examples

**Example 1: The relaxed winner (Part 1)**
Source: Mikhail Chigorin vs Wilhelm Steinitz, World Championship (game 23), Havana 1892
FEN: `8/pp2R2p/3BNkb1/3P1p2/7p/8/PP1rr2P/5R1K w - - 1 32`
Side to move: White
Solution: 32.Rxb7 Bh5 33.Rb3
Why this example: Chigorin had outplayed Steinitz and was a piece up. 32.Rxb7 keeps a decisive edge: Stockfish 16 gives about +3.4, and no other move comes close (+0.8). Chigorin instead played 32.Bb4??, and after 32...Rxh2+ he resigned because 33.Kg1 Rdg2# follows. That blunder ended the match. Two black rooks on the second rank with the white king on h1 is a standing mating threat. Chigorin had respected it for several moves, then stopped checking for one move. Coaches use this game to show "looseness" in a winning position. The error is not hard to see. It comes from the moment the player stops asking "what are all of my opponent's checks?". An honest post-mortem labels it a vigilance error, not a calculation error, and the training response is a checking routine, not more tactics puzzles.

**Example 2: A rule that stopped being true (Part 1)**
Source: Ian Nepomniachtchi vs Magnus Carlsen, World Championship (game 9), Dubai 2021
FEN: `3rb1k1/1Bp2pp1/4p3/2P1P2p/r5nP/1N4P1/P4P2/R3R1K1 b - - 0 27`
Side to move: Black
Solution: 27...c6 28.f3 Nh6
Why this example: White had just played 27.c5??, and 27...c6! shuts in the bishop on b7. It is lost a few moves later, and Stockfish gives about -2.2, with 27...c6 far ahead of anything else. Nepomniachtchi later explained that ...c6 never works while his pawn stands on c4. That was true for many moves, and he kept using the rule after his own pawn move made it false. This is a textbook "retained image" or outdated-assumption error. The position changed, but the mental model did not. It also came after a painful loss in game 6 and a blunder in game 8, so an honest classification has two layers: the mechanism (an outdated assumption) and the context (an emotional run of games). Writing down both is what makes self-criticism useful.

**Example 3: Wanting, and the backward move (Part 2)**
Source: Viswanathan Anand vs Magnus Carlsen, World Championship (game 9), Chennai 2013
FEN: `2bqnrk1/5p1p/5PpQ/3pP1P1/2pP1R2/2P3N1/6BP/1q4K1 w - - 0 28`
Side to move: White
Solution: 28.Bf1 Qd1 29.Rh4 Qh5 30.Nxh5 gxh5
Why this example: Anand was behind in the match and needed to win, and he had built a mating attack on h7. After 27...b1=Q+ he played 28.Nf1??, and 28...Qe1! pinned the knight and defended h4: Black won. The only move that holds is the backward 28.Bf1! (about 0.00), which keeps the g3-knight covering h5. Every other move loses (Nf1 about -4.8, Kf2 about -3.2). This shows two weaknesses working together. Wanting (Rowson): the attacker who needs a win keeps the knight "in the attack" and does not want to retreat the bishop. And a geometric blind spot: Black's defence 28...Qe1 is a backward queen move along the first rank, the kind of move attackers most often overlook.

**Example 4: Tunnel vision on your own plan (Part 2)**
Source: Magnus Carlsen vs Viswanathan Anand, World Championship (game 6), Sochi 2014
FEN: `6rr/1k3p2/1pb1p1np/p1p1P2R/2P3R1/2P1B3/P1BK1PP1/8 b - - 5 26`
Side to move: Black
Solution: 26...Nxe5 27.Rxg8 Nxc4+ 28.Kd3 Nb2+
Why this example: Carlsen's 26.Kd2? (26.Kd1 and several other moves were safe) allowed 26...Nxe5!. After 27.Rxg8 Nxc4+ the knight escapes with check and Black wins material. Stockfish gives about -2.4, against +0.4 for the next best move. Anand thought for about a minute and played 26...a4. He later said he had been concentrating on his plan of ...a4-a3 and counterplay, and he only saw the tactic after his move. Carlsen saw his own error the moment he let go of the king. Psychologically it is a perfect pair. One player relaxes ("a king move can't hurt"). The other is locked into his plan and does not ask what the opponent's last move changed (Rowson's egoism, in the specific form of ignoring the opponent's move). The professional habit it teaches: before continuing your plan, spend ten seconds on "what did his last move allow?"

**Example 5: Resigning a position you never analysed (Part 3)**
Source: Deep Blue vs Garry Kasparov, rematch (game 2), New York 1997
FEN: `1r6/5kp1/RqQb1p1p/1p1PpP2/1Pp1B3/2P4P/6P1/5K2 b - - 14 45`
Side to move: Black
Solution: 45...Qe3 46.Qxd6 Re8 47.h4 h5
Why this example: Kasparov resigned here, convinced he was lost after the computer's 45.Ra6. Post-game analysis by his friends found 45...Qe3!. After 46.Qxd6 Re8 the black queen and rook are active against White's open king, and in the line 47.h4 h5 Black has perpetual-check chances. Our Stockfish 16 check: 45...Qe3 is the only move that keeps Black alive. It scores about +1.0 for White at depth 32, while 45...Qxc6 is about +4.6 and anything else is worse. Deeper in the line White keeps only a small edge (about +0.3 at depth 34 after 46...Re8), and after 47.h4 h5 the engine shows 0.00. It is a model case for working with analysis. Kasparov made a decision based on an impression and on fear of the opponent, not on calculation. Analysis afterwards showed that the "obvious" verdict was wrong. The rule for tournament players: never resign without writing down the opponent's winning line, and when the position is still sharp, look for checks and perpetuals first.

**Example 6: The win found by post-game analysis (Part 3)**
Source: Vladimir Kramnik vs Deep Fritz 10, Man vs Machine match (game 1), Bonn 2006
FEN: `8/5pkp/1p6/3Npp2/3b4/6P1/P3PPKP/8 w - - 4 30`
Side to move: White
Solution: 30.Kf3 Bc5 31.e3
Why this example: Kramnik played 30.a4?, a natural pawn push, and the game was drawn. ChessBase readers later analysed the endgame in depth. Zoran Petronijevic gave the most convincing proof, and several others reached the same conclusion: 30.e3! (or 30.Kf3, or 30.Kf1) wins, with the white king heading for the queenside. Stockfish 16 agrees (depth 26 to 28): the king moves and e3 are all about +1.6 to +2.1, while 30.a4 drops to about +0.4. Unique: no, since 30.Kf3, 30.e3 and 30.Kf1 are practically equal. The lesson is general: in knight-versus-bishop endings, improve the king and fix the pawns before you push. The example also shows the right use of analysis. Patient, shared post-game analysis, of the kind Botvinnik recommended, turned "a draw" into a concrete, learnable endgame lesson.

### 3. Notes

**Subtopic 1: Honest self-criticism**

*Definition.* Self-criticism in chess means reconstructing your decision process: what you saw, what you missed, what you felt, how long you took. You then name the root cause of each error. Finding the "best move" is not the goal. The goal is to find the gap between how you thought and how you should have thought.

*The academy's error classification.* Tag every significant error with one primary type and, if needed, one context tag. The five types follow the Dvoretsky/Yusupov advice to find the *reasons* for mistakes.
1. **Calculation**: you saw the idea but went wrong in the line. You miscounted, missed an intermediate move, or ended the line too early.
2. **Evaluation**: you calculated correctly but misjudged the final position. For example, you thought a pawn ending was drawn or that the compensation was enough.
3. **Perception or blind spot**: you never considered the move at all. Typical cases are backward moves, long-diagonal retreats, quiet moves, unusual mating patterns (Kramnik's Nf8 + Qh7), and retained images after a capture.
4. **Knowledge**: you did not know an opening idea, an endgame technique or a standard plan.
5. **Practical or psychological**: time trouble, nerves, overconfidence, tilt, fear of the opponent.

The first link in the causal chain is the root cause. If you spent 30 minutes on move 18 and blundered on move 34 with two minutes left, the blunder is a symptom. Time management is the root cause.

*Method: the post-mortem protocol.*
1. **At the board:** write your clock time after every move, or every few moves in rapid time controls. Put a short mark on moves you felt unsure about.
2. **Right after the game:** write down your thoughts at the critical moments before you see any engine. That includes your candidate moves, what you feared, and what you expected from the opponent. Memory rewrites itself within hours.
3. **Engine-free analysis:** analyse on a board, the way Kotov describes in *Think Like a Grandmaster*. List the candidate moves first, then examine each branch. Find the turning points and the missed possibilities.
4. **Compare with the opponent or coach:** the opponent's thoughts often show the move you never considered.
5. **Engine check:** look for evaluation swings and compare the engine's top lines with *your* candidate list. If the engine's move is not on your list, that is a perception gap. If it is on your list but you rejected it, that is a calculation or evaluation gap.
6. **Classify and log:** add one line to your error log: game, move, type, context, and the lesson in one sentence.

*Typical blind spots catalogued by coaches.* Backward moves (Anand's 28.Bf1, Carlsen's 28...Qe1). Retreats along long diagonals. Quiet intermediate moves. The opponent's defensive resources: "hope chess" in Dan Heisman's terms, which means moving without checking the opponent's forcing replies. Unusual piece placements. Positions right after captures and promotions, where the position has just changed shape.

*Typical mistakes.*
- Using the engine first.
- Analysing only losses. Botvinnik's students presented wins as well as losses, and wins hide errors too.
- Labelling everything as "time" or "nerves".
- Annotating to protect your ego. Dvoretsky noted that winners credit their planning and losers blame luck.

*How to train it.* Keep the error log for 20 to 30 serious games, then count. If 40% of your errors are perception errors involving backward moves, do targeted solving: exercises with defensive and retreating solutions, and the Woodpecker Method by Axel Smith and Hans Tikkanen (Quality Chess, over 1,100 exercises solved in repeated, faster cycles) to make patterns automatic. Check the log again after another 20 games.

**Subtopic 2: Finding psychological weaknesses**

*Definition.* A psychological weakness is a recurring decision distortion caused by emotion, expectation or attention, not by lack of chess knowledge. Rowson's seven sins form a usable map:
- **Thinking**: unnecessary or misdirected thought.
- **Blinking**: missing critical moments or failing to decide.
- **Wanting**: caring too much about the result.
- **Materialism**: neglecting non-material factors.
- **Egoism**: ignoring the opponent's ideas.
- **Perfectionism**: chasing the perfect move into time trouble.
- **Looseness**: losing focus.

*Recognition signs, and the data to find them.*
- **Clock data:** long thinks before simple moves (perfectionism), very fast moves in critical positions (blinking or looseness).
- **Score context:** errors when winning (looseness), errors in must-win games (wanting), errors when the opponent is higher rated (fear, a form of egoism in which you play the opponent's reputation instead of the position).
- **Sequence:** collapses in the game after a loss (tilt; see Nepomniachtchi's games 8 and 9 in 2021).
- **Move type:** liquidations, especially into pawn endings, are critical moments that many players treat as routine (Ding's 55.Rf2).
- **Opponent model:** Kasparov chose 7...h6 against Deep Blue in game 6 of 1997, a move order that allows the known knight sacrifice on e6. One explanation offered is that he expected the machine not to sacrifice. Playing against an assumed opponent instead of the board is a psychological error with concrete consequences.

*Step-by-step method.*
1. Take your last 20 to 30 serious games.
2. For each decisive error, record the score situation, the clock, the type of position, and what happened in the previous game.
3. Look for clusters, and name the sin.
4. Write a **trigger rule** that fires before the situation arises. Examples: "Every capture that changes the material balance gets a full blunder-check of the opponent's checks." "When I'm winning, I sit on my hands for 20 seconds before every move." "When I need a win, I list my opponent's best defence before I commit."
5. Rehearse the rule in training games and in solving.

*Typical mistakes.*
- Using psychology as an excuse instead of something to train.
- Diagnosing from one dramatic game.
- Changing your whole style when you need one targeted rule.
- Ignoring physical factors: sleep, food, energy across a long event. Dvoretsky and Yusupov list health and character among a player's strengths and weaknesses.

*How to train it.*
- Play serious training games under tournament conditions, with a clock and a scoresheet, to collect clean data.
- Do solving sessions with a time limit to train decisiveness (against perfectionism).
- Practise "defence-only" exercises to train respect for the opponent's resources (against egoism and hope chess).
- After a loss, follow a fixed reset routine: a short walk, one written lesson, then close the file. That stops tilt from carrying over.

**Subtopic 3: Refining decisions with the coach and AI**

*Roles.* The player supplies honest raw material: annotated games with thoughts and clock times. The coach finds patterns in *how you think*, asks the questions you don't ask yourself, and designs training. The engine supplies facts and refutations. Game-report tools and personalised puzzle sets scan many games for recurring weak themes, which gives the coach a head start.

*Engine-use checklist.*
1. **Blunder check:** run the whole game and mark swings bigger than about 1 pawn.
2. **Candidate comparison:** at each critical moment, compare the engine's top three moves with your written candidate list.
3. **"Why not my move?"** Play your move on the board and let the engine show the refutation. Write the reason in one sentence.
4. **Depth and stability:** let the evaluation settle. Distrust a number that flips with depth.
5. **Know the limits:** in blocked and fortress positions engine numbers can mislead. Tablebases give certainty with 7 pieces or fewer. A second engine (Leela Chess Zero next to Stockfish) gives a second opinion in strategic positions.
6. **Learnable or not:** separate ideas you can learn (a typical regrouping, a defensive geometry) from engine-only lines (Caruana's 68...Bh4).

*Working with a coach.*
- Bring two or three games a week with your own notes and times, not a raw PGN.
- Include wins. Botvinnik reportedly insisted on at least one lost game among the games his students presented, and wins hide errors too.
- Ask "what pattern do you see across these games?", not "what was best on move 23?"
- Agree on one training target per month, and measure it in your error log.

*Typical mistakes.*
- Treating the engine as a judge ("+0.7, so I was better") instead of a sparring partner.
- Memorising engine lines.
- Asking the coach to repeat the engine.
- Never re-testing yourself on your own error positions. Turn every logged error into a flashcard puzzle.

*Links to other ideas.* Prophylactic thinking (asking what the opponent wants) cures egoism. Endgame technique turns post-mortem findings like Kramnik–Fritz game 1 into skills. Calculation training (Kotov's tree, Aagaard's *Grandmaster Preparation* series, whose three questions are "What are the weaknesses? What is the worst piece? What is my opponent intending?") fixes the calculation errors your log identifies.

**Key sources**
- Mark Dvoretsky and Artur Yusupov, *Training for the Tournament Player* (chapters on a chess player's strengths and weaknesses and on analysing your own games).
- Mark Dvoretsky, *Secrets of Chess Training* and the *School of Chess Excellence* series.
- Mikhail Botvinnik, *One Hundred Selected Games* (foreword on analysis and publishing it for criticism).
- Jonathan Rowson, *The Seven Deadly Chess Sins* (Gambit).
- Alexander Kotov, *Think Like a Grandmaster*.
- Jacob Aagaard, *Grandmaster Preparation* series (Quality Chess).
- Alex Yermolinsky, *The Road to Chess Improvement* (Gambit, 1999; a frank, self-critical model of annotating your own games).
- Axel Smith and Hans Tikkanen, *The Woodpecker Method* (Quality Chess, 2019).
- Dan Heisman, "Passive vs Basic Hope Chess" (Chess.com article).
- ChessBase, "How could Kramnik overlook the mate?" (2006) and "Solution to the historical riddle: Kramnik could have defeated Fritz".
- Chess.com, "World Chess Championship Game 6: Caruana Misses Nearly Impossible Win" (2018).
- GM Roeland Pruijssers, "How to analyze your own chess games correctly" (Lichess blog).

### 4. Practice

**P1 (easy)**
Source: Chigorin vs Steinitz, World Championship (game 23), Havana 1892, after 32.Bb4??
FEN: `8/pp2R2p/4Nkb1/3P1p2/1B5p/8/PP1rr2P/5R1K b - - 2 32`
Side to move: Black
Solution: 32...Rxh2+ 33.Kg1 Rdg2#
Unique: yes (forced mate in two).
Explanation: Two rooks on the seventh rank (the second rank from White's side) against a king in the corner. This is the threat Chigorin stopped checking for. Train the reflex: when the opponent has two heavy pieces on your back ranks, list every check on every move.

**P2 (easy)**
Source: Anand vs Gelfand, World Championship (game 8), Moscow 2012, after 14...Qf6
FEN: `rn2r1k1/pp3p1p/3p1qp1/2pP3n/2P3P1/2N2P2/PP1Q3P/1R1K1B1R w - - 1 15`
Side to move: White
Solution: 15.gxh5 Qxf3+ 16.Kc2 Qxh1 17.Qf2
Unique: yes (15.gxh5 about +3.0, next best 15.Kc2 about +1.0).
Explanation: Gelfand's queen went after f3 and the h1-rook, a materialist plan. After the knight is taken, ...Qxh1 grabs the rook, but 17.Qf2 traps the queen on h1 and Black resigned. Blunder-check "free" material by asking: can my piece get back out?

**P3 (easy-medium)**
Source: Deep Fritz vs Kramnik, Bonn 2006 (game 2), after 34.Nxf8
FEN: `5N1k/q5p1/7p/4P3/pp2Q3/8/1P4PP/2b4K b - - 0 34`
Side to move: Black
Solution: 34...Kg8 35.Ng6 Qe3 36.Qc4+ Kh7 37.Nf8+
Unique: no. 34...Kg8 holds (0.00, perpetual) and 34...g6 is also close to equal (about +0.2). 34...Qe3?? loses to 35.Qh7#, and 34...g5? also loses.
Explanation: Before offering a trade, scan every check and capture the opponent has, including those of a piece sitting in an unusual spot like f8.

**P4 (medium)**
Source: Nepomniachtchi vs Carlsen, World Championship (game 9), Dubai 2021
FEN: `3rb1k1/1Bp2pp1/4p3/4P2p/r1P3nP/1N4P1/P4P2/R3R1K1 w - - 1 27`
Side to move: White
Solution: 27.f3 Nh6 28.Be4
Unique: no. 27.f3 (about +0.1), 27.Bf3 and 27.Nc5 (both about -0.1) are all fine. The point is to avoid 27.c5??, which loses the bishop to 27...c6 (about -2.2).
Explanation: The question is what changes when the c-pawn advances: the b7-bishop loses its c6 escape square. Old truths ("...c6 doesn't work") expire when the pawns move.

**P5 (medium)**
Source: Chigorin vs Steinitz, World Championship (game 23), Havana 1892
FEN: `2r1r1k1/pp3p1p/3B2b1/6N1/3n3p/2P5/PP3KPP/R4R2 w - - 2 24`
Side to move: White
Solution: 24.cxd4 Rc2+ 25.Kg1 Ree2 26.Rae1
Unique: yes (24.cxd4 about +2.9, next best 24.Rae1 about +0.1).
Explanation: Steinitz offers the knight to get both rooks to the second rank. Fear says "don't take, the checks look scary". Calculation says take: after 25.Kg1 the checks run out and White keeps the extra piece. Honest analysis separates scary from dangerous. Ironically, Chigorin calculated this correctly and blundered eight moves later.

**P6 (medium)**
Source: Deep Blue vs Kasparov, rematch (game 6), New York 1997, after 7...h6
FEN: `r1bqkb1r/pp1n1pp1/2p1pn1p/6N1/3P4/3B1N2/PPP2PPP/R1BQK2R w KQkq - 0 8`
Side to move: White
Solution: 8.Nxe6 Qe7 9.O-O fxe6 10.Bg6+ Kd8 11.Bf4
Unique: yes (8.Nxe6 about +1.1, next best 8.Ne4 about +0.3).
Explanation: The knight sacrifice on e6 was known opening theory against this move order. Kasparov's choice is often explained as an assumption that the machine would not sacrifice: an error of opponent modelling and knowledge, not of calculation. In your log this would be a knowledge or psychology error, and the fix is opening study, not tactics.

**P7 (medium)**
Source: Anand vs Carlsen, World Championship (game 9), Chennai 2013, after 28.Nf1??
FEN: `2bqnrk1/5p1p/5PpQ/3pP1P1/2pP1R2/2P5/6BP/1q3NK1 b - - 1 28`
Side to move: Black
Solution: 28...Qe1 29.Rh4 Qxh4 30.Qxh4 Qa5
Unique: yes (28...Qe1 about -4.5; 28...Bg4 or 28...Qd1 leave White winning).
Explanation: A quiet backward queen move pins the f1-knight and covers h4, so White's mating attack disappears. Attackers overlook moves like this one because they "go the wrong way".

**P8 (medium-hard)**
Source: Anand vs Carlsen, World Championship (game 9), Chennai 2013, after 26.Qh6
FEN: `2bqnrk1/5p1p/5PpQ/3pP1P1/2pP4/1pP3N1/6BP/5RK1 b - - 3 26`
Side to move: Black
Solution: 26...b2 27.Rf4 b1=Q+
Unique: yes (26...b2 about 0.00; 26...Bg4 about +6.2 and others worse).
Explanation: White threatens mate with Rf4-h4 or Nh5. Carlsen kept his nerve and played the only move, pushing the pawn to promote with check. Defending well means calculating your counter-threat with the same seriousness as the opponent's attack, not "hoping".

**P9 (medium-hard)**
Source: Deep Blue vs Kasparov, rematch (game 6), New York 1997
FEN: `r2k1b1r/pb1nq1p1/2p1p1Bp/1p1n4/P2P1B2/5N2/1PP2PPP/R2QR1K1 w - - 3 14`
Side to move: White
Solution: 14.Bg3 Kc8 15.axb5 cxb5 16.Qd3
Unique: yes (14.Bg3 about +2.4, next best 14.Be5 about +0.4).
Explanation: The f4-bishop is attacked by the d5-knight. The strong reply is a retreat, and it heads for h4, where it would pin the queen against the king on the d8-h4 diagonal. Backward moves that prepare a forward strike are a classic blind spot. In your error log, "never considered the retreat" belongs under perception.

**P10 (hard)**
Source: Ding Liren vs Gukesh D, World Championship (game 14), Singapore 2024
FEN: `B7/8/4b3/4kp2/5Rp1/6P1/1r6/6K1 w - - 16 55`
Side to move: White
Solution: 55.Bg2
Unique: no. 55.Bg2 (about -0.1), 55.Ra4 (about -0.2) and 55.Bc6 (about -0.3) all hold. 55.Rf2?? loses the pawn ending after 55...Rxf2 56.Kxf2 Bd5.
Explanation: The task is to *refuse* the tempting liquidation. Before any trade into a pawn ending, stop and calculate the pawn ending to the end. Here Black's centralised king plus the extra pawn win.

**P11 (hard)**
Source: Chigorin vs Steinitz, World Championship (game 23), Havana 1892
FEN: `8/pp2R2p/3BNkb1/5p2/3P3p/8/PPr1r2P/5R1K w - - 4 31`
Side to move: White
Solution: 31.d5 Rcd2 32.Rxb7
Unique: yes (31.d5 about +2.9; 31.Kg1 about -0.4).
Explanation: A quiet pawn move defends the e6-knight, so Black's rook tricks against e6 disappear, while White keeps the extra piece. In the game Chigorin found 31.d5 and, after 31...Rcd2, should have continued 32.Rxb7. He played 32.Bb4?? instead. Finding the hard quiet move and then missing a mate-in-two one move later is the clearest proof that the problem was vigilance, not skill.

### 5. Checkpoint (test)

Pass: 11 of 14

**Part 1: Honest self-criticism**

**C1.** A 2050 player's scoresheet shows 35 minutes spent on move 19, deciding whether to sacrifice on h6, before rejecting the idea. On move 33, with 3 minutes left, they played a natural-looking knight move and lost a piece to a backward bishop retreat. What should go in the error log as the *root* cause?
A) Calculation: they miscalculated the knight move on move 33
B) Practical (time management) as root cause, with a perception error (backward move) as the immediate symptom
C) Knowledge: they did not know the typical bishop retreat
D) Psychology: nerves in time trouble, with nothing chess-specific to log
Answer: B
Why: The first link in the causal chain is the 35-minute think that produced nothing. The blunder at move 33 is real and should also be tagged (a backward-move blind spot), but training only tactics would miss the cause. A good log records both layers.

**C2.**
FEN: `6rr/1k3p2/1pb1p1np/p1p1P2R/2P3R1/2P1B3/P1B2PP1/2K5 w - - 4 26`
Solution: 26.Rg3
Side to move: White
Question: Carlsen wanted to bring his king closer to the centre. Which king move is a serious mistake?
A) 26.Kd1  B) 26.Kb2  C) 26.Kd2  D) 26.Kb1
Answer: C
Why: After 26.Kd2? Black plays 26...Nxe5! 27.Rxg8 Nxc4+, a knight fork with check, and Black is clearly better (about -2.3). 26.Kd1, 26.Kb2 and 26.Kb1 keep the balance (about 0.0 to +0.3), and the engine's top choice is 26.Rg3. The question tests what the opponent can do *after* "harmless" king moves: which square puts the king on a knight-check square?

**C3.** You lost a sharp game an hour ago. Which order of work gives the most honest post-mortem?
A) Engine first to find the errors, then reconstruct what you were thinking
B) Write down your thoughts and critical moments, analyse without an engine, compare with the opponent or coach, then engine check, then classify and log
C) Analyse with the opponent first, then engine, then skip writing your thoughts since you already discussed them
D) Engine check, then send the PGN to your coach without comments to avoid bias
Answer: B
Why: Your memory of what you thought fades and gets "corrected" by the engine. Once you have seen the engine line you can't un-see it, and you lose the evidence of your own blind spots. Classification needs your actual thoughts, not the engine's.

**C4.** After 25 logged games, a player's errors are: 9 perception errors (6 involving the opponent's backward or quiet moves), 5 evaluation errors in endgames, 4 time-trouble errors, 2 opening-knowledge errors. Which training plan fits best?
A) More opening preparation, since openings decide games at 1900+
B) A defence-and-quiet-move solving block (exercises whose solutions are retreats or prophylactic moves), plus a fixed "opponent's checks, captures, threats" scan before each move; endgame evaluation work second
C) Blitz every day to improve speed and reduce time trouble
D) Woodpecker cycles of standard attacking combinations only
Answer: B
Why: Train the biggest cluster first, and target its specific content. Generic attacking puzzles do not train the habit of seeing the *opponent's* quiet resources. Time trouble here is smaller than the perception problem, and blitz does not fix the root cause of either.

**C5.**
Source: Deep Blue vs Kasparov, rematch (game 6), New York 1997, after 17...exf5
FEN: `r1k2b1r/p2nq1p1/2b4p/1p1n1p2/3P4/3Q1NB1/1PP2PPP/R3R1K1 w - - 0 18`
Side to move: White
Question: Find the move that keeps a decisive attack.
Answer: 18.Rxe7 Bxe7 19.c4
Why: The exchange sacrifice removes the queen that holds Black's position together, and 19.c4 opens lines against the king. 18.Rxe7 is far ahead of anything else (about +3.4; the next best, 18.c4, is about -0.6). Kasparov resigned after 19.c4. The lesson for self-analysis: Kasparov's real error came at move 7. The game was effectively decided by an opening-knowledge and opponent-model decision, which a careless post-mortem focused on the final combination would miss.

**Part 2: Finding psychological weaknesses**

**C6.** A player needs a win in the last round for a norm. In an equal middlegame they reject three solid continuations, sacrifice a pawn for vague pressure, and lose. Which of Rowson's sins best describes the core problem, and what is the best preventive rule?
A) Materialism; rule: never give pawns
B) Wanting; rule: before committing, write down the opponent's best defence and play the move you would play if the result didn't matter
C) Looseness; rule: walk around between moves
D) Perfectionism; rule: move faster
Answer: B
Why: Wanting means caring too much about the result, so that the position gets bent to fit the needed outcome. The fix is a decision rule that brings back objectivity. Avoiding sacrifices as a blanket rule would be a bad overcorrection.

**C7.** Your log shows six games where you missed a tactic the opponent's *last move* made possible, because you were busy carrying out your own plan (like Anand's 26...a4 in Sochi 2014). Which diagnosis and remedy fit best?
A) Egoism (insufficient attention to the opponent); before each move ask "what did his last move change: new attacks, new weaknesses, new squares?"
B) Perfectionism; set a strict time limit per move
C) Thinking; stop calculating long lines
D) Materialism; value activity more than pawns
Answer: A
Why: Rowson's egoism covers not paying enough attention to the opponent and their ideas. The remedy is a fixed habit that redirects attention, ideally rehearsed in solving positions where the key move exploits the opponent's last move.

**C8.**
FEN: `B7/8/4b3/4kp2/5Rp1/6P1/1r6/6K1 w - - 16 55`
Solution: 55.Bg2
Side to move: White
Question: Three of these moves hold the draw. Which one loses?
A) 55.Rf2  B) 55.Bg2  C) 55.Ra4  D) 55.Bc6
Answer: A
Why: 55.Rf2 allows 55...Rxf2 56.Kxf2 Bd5. The bishops come off and the king-and-pawn ending with an extra black pawn is lost; the engine sees a forced win. The other three moves keep the rooks and are close to equal (about -0.1 to -0.3). This is Ding–Gukesh 2024, game 14: the urge to simplify under prolonged pressure is a classic psychological trap.

**C9.** In a 9-round open you lose a 6-hour game in round 5 after missing a draw. The next game starts in 14 hours. Which routine best reduces the risk of a tilt collapse like Nepomniachtchi's in games 8 and 9 of 2021?
A) Analyse the lost game with the engine until 2 a.m. so the mistake is fully understood
B) Short engine-free review (write one lesson in one sentence), then close the file; sleep, food and a light opening check; a pre-game note: "today's game is new; play the position, not the score"
C) Skip all preparation and play a quick draw no matter the position
D) Play blitz online to "get the feeling back"
Answer: B
Why: Tilt means the emotional state of the last game carrying over into the next. You need to record one lesson so it isn't lost, then detach and recover. Deep late-night analysis and blitz both feed the emotional loop. A forced quick draw treats the symptom and may throw away half a point.

**C10.** A player's clock data: in 7 of 10 losses they used over 40% of their time on moves 15 to 22, and their errors came in time trouble. In those long thinks they compared two moves that the engine rates within 0.2 of each other. What is the most precise diagnosis?
A) Weak calculation, so they need harder calculation exercises
B) Perfectionism: spending time to separate moves of nearly equal value; rule: when two candidates look equal after a full pass, choose by a practical criterion (safer king, simpler plan) and move
C) Looseness; they should think longer
D) Knowledge, so they need more opening theory
Answer: B
Why: Rowson's perfectionism shows up as running out of time by trying too hard. The engine data shows the thinks were not finding anything, because the choices were nearly equal. The fix is a decision rule for "equal" candidates and solving with a time limit.

**Part 3: Refining decisions with the coach and AI**

**C11.** In a blocked position with locked pawn chains and no open files, Stockfish shows +1.4 for you. Leela Chess Zero shows +0.3, and your coach says the position looks like a fortress. What is the best conclusion?
A) Trust Stockfish: +1.4 is a clear advantage
B) Treat the number as unreliable: look for a concrete plan (a break, a king walk, a piece route); if none exists, the evaluation is probably inflated and the position may be a fortress
C) Trust Leela because neural networks are always right in strategic positions
D) Average the two numbers to +0.85
Answer: B
Why: Engine numbers in blocked or fortress positions can mislead in either direction. Disagreement between engines and a human fortress judgement are signals to test the position with plans, not to pick a number. No engine is "always right".

**C12.**
Source: Spassky vs Fischer, World Championship (game 1), Reykjavik 1972
FEN: `5k2/pp4pp/3bpp2/1P6/8/P2KP3/5PPP/2B5 b - - 0 29`
Solution: 29...Ke7
Side to move: Black
Question: Fischer played the famous 29...Bxh2; after 30.g3 the bishop was shut in, and he eventually gave it up for pawns. What does a modern engine check (Stockfish 16, depth 30) say about 29...Bxh2 itself?
A) It loses by force: the bishop is immediately lost for nothing
B) It is a real concession (roughly +0.5 for White) but not a forced loss; the game was decided later
C) It is Black's best winning attempt
D) It is the only move that draws
Answer: B
Why: Quiet moves like 29...Ke7, 29...a6, 29...Ke8 or 29...f5 all keep about 0.00 (the solution move is not unique; they are equal-best). After 29...Bxh2 30.g3 the engine gives White about +0.6 at depth 30 (at depth 22 it even calls it equal): long practical chances for White, but not a forced win. A careful post-mortem separates "a risky decision" from "the decisive error" and looks for the later moves where the evaluation really changed, instead of blaming the most famous move.

**C13.** At a critical moment the engine's top move is 23.Nd1!, a retreat that is not on your candidate list. You played 23.Nd5 (engine about -0.8). What is the most useful next step?
A) Note "23.Nd1 +0.3" in the PGN and move on
B) Play 23.Nd5 on the board, let the engine show the refutation, write in words why it fails and what 23.Nd1 achieves, then tag it "perception: backward knight move" in your log
C) Memorise the engine's top line for 10 moves
D) Ask the coach to confirm the engine's move is better
Answer: B
Why: "Why not my move?" turns a number into a reason, and the missing candidate shows a perception gap you can train. Memorising long engine lines and asking the coach to repeat the engine teach nothing about your own thinking.

**C14.** You get one hour a week with a strong coach. What should you bring to make the session most effective?
A) Your latest loss as a raw PGN so the coach can analyse it fresh
B) Two or three recent serious games, including a win, with your own notes, clock times and marked critical moments, plus your error-log summary and a question like "what pattern do you see?"
C) A list of engine evaluations from your last ten games
D) The opening you want to learn next
Answer: B
Why: A coach's unique value is seeing patterns in *how you think*. That needs your own thoughts and times, wins included, because wins hide errors too. Raw PGNs and engine numbers turn the coach into a slower engine.


---

---

# Appendix: what could not be checked

Each level's writer noted what they could not verify. These notes are collected here so the developer and coaches know where a second look helps. None of them changes a puzzle answer.

**Level 1 Beginner**
- Solutions were checked with a purpose-built chess engine (its move generator passes the standard perft tests), not with Stockfish. Mates were checked by exhaustive search, so "unique" means no other first move mates as fast. Other answers were checked by search to depth 3 to 6 only. A Stockfish re-check can be added later.
- Positional opening questions are marked as principle-based: an engine verdict would not mean much there.

**Level 2 Intermediate**
- Game scores come from published sources and were checked for legality and with Stockfish 16. They were not compared one by one against an online database.
- Endgame results rest on known theory plus the engine, without tablebases.
- Teaching material comes from books and coaches' written articles and course pages. Videos were not watched.
- Advanced Tactics: some books and coach pages are cited by name from earlier research but were not opened again while writing: Neishtadt, Yusupov, Umnov, Lakdawala, Farnsworth, ChessKid, the English Chess Federation worksheet, Heisman, Serper, Mackenzie, and several chess.com and Wikipedia term pages.
- Advanced Tactics: Adams vs Torre (New Orleans 1920) is probably not a genuine game, so it appears only as a note, never as a puzzle. In Torre vs Lasker (Moscow 1925), sources disagree on move 33, so the lesson uses moves 1 to 32 only.
- Advanced Tactics: the Interference part has 3 examples, fewer than the others; no further clean real-game position with a single winning move was found.
- Advanced Tactics: three historical details were written from memory and not checked against a source: the moves after 34.e7 in Botvinnik vs Capablanca (AVRO 1938), the "gold coins" story about Levitsky vs Marshall (the file calls it a legend), and crediting "LPDO" (loose pieces drop off) to John Nunn.
- Engine numbers can move slightly between runs. Where they did, the text gives approximate values or names both moves.

**Level 3 Advanced**
- Game scores were written out from standard published sources and checked move by move for legality and with Stockfish 16. They were not compared one by one against an online database.
- Endgame evaluations come from Stockfish 16 without tablebases, so "draw" and "win" in Endgame Mastery rest on known theory plus the engine.
- Advanced Dynamics: no position from Nezhmetdinov's games was included, because the game scores could not be checked against a database.

**Level 4 FIDE & Competitive**
- Positions come from real games replayed from published scores, unless the item's source line says the position was taken from a published diagram.
- Evaluations are Stockfish 16 (depth 20 to 34). Different engines and depths can differ by a few tenths. Where a move is a practical or plan choice rather than the single best engine move, the item says so, and "Unique: no" items name the alternatives.

/** Level 4 stations, written like level 3 (stations-l3.js). */
const station = (say, ...steps) => [{ see: 'lesson', say }, ...steps];
const Q = (say, options, why) => ({ quiz: true, say, options, answer: 0, why });
const S = (solve, say, after, more) => ({ solve, say, after, ...more });

module.exports = {
  l4m1: {
    0: station('Engine preparation means you know the idea behind a move, not only the move itself.',
      Q('What should you take from an engine line?', ['The idea, so you can find it again at the board', 'Only the exact moves', 'Only the number it shows'], 'Memory fails under pressure. An idea you understand can be rebuilt.'),
      S(5, 'White ignores an attacked rook. Find the queen move that hits two targets.', 'The queen hits e6 and g7, and the rook can be given up.'),
      S(4, 'Black to move. A prepared move attacks your queen. Grab the pawn.', 'It is the only way, and you must know the defence that follows.')),
    1: station('A surprise weapon pulls your opponent out of their preparation early.',
      Q('When does a surprise weapon work best?', ['When you know its plans better than your opponent', 'When you have never looked at it', 'When it loses a piece for nothing'], 'The surprise is only worth something if you know what comes next.'),
      S(1, 'Black grabbed a rook. Now trap the queen.', 'The black queen has no square to go to.'),
      S(2, 'You meet a new gambit. Do not be greedy: open your pieces.', 'The bishop comes out, and the king gets a new defender.')),
    2: station('Opening theory moves on. A fashionable line can be refuted a year later.',
      Q('Why follow new games in your openings?', ['Old verdicts can change', 'Theory never changes', 'Only to copy the winner’s clothes'], 'A move that was popular last year may now have an answer.'),
      S(9, 'Here is the antidote to a popular bishop move. Develop with a challenge.', 'The trade leads to a queen check that wins back material.'),
      S(8, 'Black to move. Put a knight on the famous square.', 'The knight on d3 cannot be chased by a pawn.')),
    3: station('Against a computer, keep the position closed and make long plans it sees late.',
      Q('What kind of position is hardest for your engine-like opponent?', ['Closed positions with long plans', 'Open positions full of tactics', 'Positions with many forced lines'], 'Engines are strongest where calculation decides.'),
      S(6, 'The king can defend. Find the calm king move.', 'The king steps to d1, and the bishop stays active.'),
      S(10, 'Break in the centre and attack d5.', 'The centre opens on White’s terms.'))
  },
  l4m2: {
    0: station('To convert a tiny edge, do not hurry. Fix a weakness and improve every piece first.',
      Q('What turns a tiny edge into a win?', ['Patience and a second weakness', 'Trading into any endgame', 'Pushing every pawn at once'], 'One weakness can be held. The second one usually cannot.'),
      S(5, 'Black to move. Take the pawn that leaves White with a weakness.', 'The rook comes to b4, and White is tied down.'),
      S(6, 'The rook cuts the king off. Push the passed pawn.', 'Technique wins: the pawn goes forward while the king is shut out.')),
    1: station('At the top level, players stop plans many moves before they start.',
      Q('What does high-level prophylaxis mean?', ['Stopping plans before they even start', 'Waiting until the attack arrives', 'Only defending, never attacking'], 'You remove the opponent’s best idea while building your own.'),
      S(1, 'Black to move. Make your king safe by taking the bishop.', 'The knight heads for d6, where it stops the pawn breaks.'),
      S(2, 'Black to move. Recapture so that the pawn blocks White’s e-pawn.', 'The pawn blocks the e-pawn for good.')),
    2: station('A strong player is at home in open and closed positions, with and without queens.',
      Q('How do you master many structures?', ['Learn the plans of each pawn structure', 'Play only one structure', 'Avoid all pawn moves'], 'The pawns tell you where the pieces want to go.'),
      S(4, 'Choose the recapture that fixes Black’s kingside.', 'The dark squares are weak, and a queen check follows.'),
      S(8, 'The queenside is frozen. Open a second front.', 'The pawn takes space and locks in the black bishop.')),
    3: station('In dynamic positions activity counts more than material. Sometimes you give the exchange back.',
      Q('In a dynamic position, what counts most?', ['Piece activity and the initiative', 'The exact number of points', 'Keeping the queenside pawns'], 'A monster bishop or knight can be worth more than a rook.'),
      S(11, 'Give the exchange back and remove the strong bishop.', 'The great bishop is gone, and White’s own pieces wake up.'),
      S(7, 'Let the queenside go and prepare to play in the centre.', 'The e4 break is coming.'))
  },
  l4m3: {
    0: station('Under pressure, slow down and look for your opponent’s resources as well as your own.',
      Q('You have just blundered. What now?', ['Breathe, then find the best move in the new position', 'Resign at once', 'Move fast to hide it'], 'The opponent may not have seen it. Play the position in front of you.'),
      S(5, 'Your opponent has a trick. Step your king away from it.', 'The trick is gone and the game continues.'),
      S(4, 'You are lost. Set a trap that gives them a chance to go wrong.', 'A lost game is not over until the last mistake is made.')),
    1: station('A routine before the game puts your mind in the same calm place every time.',
      Q('What is a good pre-game routine?', ['Rest, food, a short warm-up and a calm mind', 'Learning a new opening five minutes before', 'Skipping sleep to study'], 'A fresh head finds more than one extra line of theory.'),
      Q('Why keep the routine the same?', ['It lowers nerves because it feels familiar', 'It makes the opponent weaker', 'It decides the colour you get'], 'Familiar steps tell your mind that this is just another game.'),
      S(7, 'Now warm up. Keep your pawns moving forward and win.', 'The pawns stay together, and the advance wins.')),
    2: station('After the game, look at it honestly, first on your own and then with help.',
      Q('What is the best first step after a game?', ['Write down what you were thinking', 'Blame the clock', 'Forget it at once'], 'Your thoughts from the game are what you need to improve, and they fade fast.'),
      S(10, 'Rescan the board. Keep your king safe from the knight and queen.', 'The king steps out, and both threats on h7 are met.')),
    3: station('A tournament is long. Save energy so you still calculate well in the last hour.',
      Q('How do you keep energy across a long event?', ['Sleep, water, food and short breaks', 'Play blitz all night', 'Study new openings between rounds'], 'Tired players miss simple things, so rest is part of the preparation.'),
      S(6, 'Two pawns on the seventh look scary. Start with a check.', 'Calm defence: the rook then threatens mate.'),
      S(2, 'Black to move. A quiet queen move stops the attack.', 'The knight is pinned, and the mate threat is gone.'))
  },
  l4m4: {
    0: station('Honest self-criticism means finding where your thinking went wrong, not only the bad move.',
      Q('What do you write down about a mistake?', ['Why you thought the move was good', 'Only the move number', 'Only the result'], 'The reason behind a mistake is the thing that repeats.'),
      S(3, 'Before any trade, scan their checks. Move your king to safety.', 'Every threat was checked before the trade.'),
      S(11, 'Defend your knight with a quiet pawn move.', 'The rook tricks are gone, and White keeps the extra piece.')),
    1: station('Everyone has habits. Some players love material, some fear checks, some trade too early.',
      Q('How do you find your own weak habit?', ['Look for the same mistake across many games', 'Judge from one game only', 'Ask only about your wins'], 'One mistake can be chance. A pattern is a habit.'),
      S(10, 'Do not trade into the pawn ending. Keep the bishops.', 'The tempting trade is refused, and the advantage stays.'),
      S(8, 'Black to move. Stay calm: the passed pawn is your answer.', 'The pawn promotes with check before the attack arrives.')),
    2: station('A coach and an engine help most when you bring your own ideas to them first.',
      Q('What is the best way to use an AI or coach?', ['Say your idea first, then compare', 'Copy the answer without thinking', 'Only ask who is winning'], 'Comparing shows exactly where your judgement differs.'),
      S(9, 'Your bishop is attacked. Retreat it to a better route.', 'The bishop heads for h4, where it works harder.'),
      S(5, 'Do not fear the checks. Take the knight.', 'The checks look scary, but they can be met.'))
  }
};

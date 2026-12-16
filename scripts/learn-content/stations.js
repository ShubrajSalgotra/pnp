/**
 * Hand-made stations for levels 2 to 4. They replace the automatic station of a lesson part.
 * Key: topic id, then the index of the part (0 is the first part). Steps, in the order they are played:
 *   N is a practice puzzle number, or 'lesson' for the board of the lesson part itself.
 *   { see: N, say, upto }                  play the moves of puzzle N one by one (`upto` moves at most)
 *   { ask: N, say, options, answer, why }  a question about the position of puzzle N
 *   { solve: N, say, show, after }         the student plays the first move of puzzle N (`show` lights up on a wrong try)
 *   { quiz, options, answer, why }         a question with no board
 * `say` is short and spoken. `why` and `after` are shown when the answer is in.
 */
module.exports = {
  l2m1: {
    0: [
      { see: 'lesson', say: 'Removing the defender: take away the piece that protects something. Watch Morphy remove defenders one by one.' },
      { solve: 7, say: 'Same position, before the finish. Bring your last piece into the attack.', show: ['h1'], after: 'The rook joins, and the pinned rook on d7 is lost next.' },
      { quiz: true, say: 'What does it mean to remove the defender?', options: ['Take away or chase away the piece that guards something', 'Trade your queen for a rook', 'Move your king to safety'], answer: 0, why: 'A defender has a job. If it is captured or driven off, what it guarded is left alone.' },
      { solve: 13, say: 'Black to move. Take the piece that guards the queen, with check.', show: ['e4'], after: 'The queen was pulled away, and the mate cannot be stopped.' }
    ],
    1: [
      { see: 'lesson', say: 'Interference: put a piece between a defender and what it guards. The defender is cut off without being touched.' },
      { quiz: true, say: 'Which pieces can be interfered with?', options: ['Queens, rooks and bishops', 'Knights and pawns', 'Only the king'], answer: 0, why: 'Only pieces that guard along a line can be cut off. Knights, pawns and kings do not use lines.' },
      { solve: 'lesson', say: 'Now you do it. Put a piece in the way, with check.', show: ['f6'], after: 'The line is cut, and the queen has to give itself up.' },
      { ask: 6, say: 'White threatens Qxb7 mate. Which black piece covers b7 from far away?', options: ['The bishop on g2', 'The rook on c8', 'The queen on e8'], answer: 0, show: ['g2'], why: 'The bishop on g2 covers b7 along the long diagonal. Cut that diagonal and b7 falls.' },
      { solve: 6, say: 'Cut the long diagonal with a pawn.', show: ['d4'], after: 'The bishop is blocked, and Black loses the exchange.' }
    ],
    3: [
      { ask: 3, say: 'White’s rook on d1 has two jobs. What are they?', options: ['Guard d3 + back rank', 'Attack king + queen', 'Guard the king'], answer: 0, show: ['d1'], why: 'The rook on d1 guards the bishop on d3, and it also stops a rook landing on e1 with mate.' },
      { solve: 3, say: 'Black to move. Hit the overloaded rook.', show: ['d3'], after: 'If the rook takes back, the back rank collapses.' },
      { quiz: true, say: 'What is an overloaded piece?', options: ['A piece with two jobs that cannot do both', 'A piece that is attacked twice', 'A piece that has not moved yet'], answer: 0, why: 'Overloaded is the diagnosis. The move that wins is the weapon.' },
      { solve: 'lesson', say: 'Black to move. White’s queen has two jobs. Make it choose.', show: ['b2'], after: 'Whatever the queen does, one job is left undone.' },
      { solve: 9, say: 'One more. A pawn on g2 guards two squares at once.', show: ['h3'], after: 'The pawn cannot guard both, and Black wins material.' }
    ],
    4: [
      { see: 'lesson', upto: 8, say: 'A windmill: a rook gives a discovered check and picks up a piece, again and again.' },
      { quiz: true, say: 'What keeps a windmill turning?', options: ['A check each time the rook moves, so Black cannot answer', 'A pawn running to the last rank', 'The queen going round the board'], answer: 0, why: 'Each move uncovers a check. Black must answer it, so White takes something for free every turn.' },
      { solve: 10, say: 'Your turn. Take the bishop and give check at the same time.', show: ['b7'], after: 'The windmill turns, and a piece falls.' },
      { solve: 11, say: 'Now from Black’s side. Start the windmill.', show: ['g2'], after: 'Check, take, check, take: the same windmill, the other way round.' }
    ],
    2: [
      { see: 2, say: 'Deflection pulls a guard away from its job. Watch: the bishop takes with check, and the king has to take back.' },
      { ask: 2, say: 'Black’s queen on e5 looks safe. Which piece is guarding it?', options: ['The knight on c6', 'The king on b7', 'The rook on h8'], answer: 0, show: ['c6'], why: 'The knight on c6 is the only guard. Take the guard away and the queen is free.' },
      { solve: 2, say: 'Your turn. Take the guard with check, then the queen is yours.', show: ['c6'], after: 'The guard is gone, so the queen falls.' },
      { see: 1, say: 'A decoy pulls a piece onto a bad square. Here the king is dragged to d8.' },
      { solve: 1, say: 'Same idea. Find the check that drags the king out.', show: ['g5'], after: 'The king had to step to the square where it is mated.' },
      { solve: 5, say: 'One more. The queen guards the back rank. Force it away.', show: ['a1'], after: 'The queen left its post, and the back rank fell.' },
      { quiz: true, say: 'What is the difference between a deflection and a decoy?', options: ['A deflection pulls a piece away from its job. A decoy pulls it onto a bad square.', 'A deflection pulls a piece onto a bad square. A decoy pulls it away.', 'They mean the same thing.'], answer: 0, why: 'Deflection takes a piece away from what it protects. Decoy lures it onto a square where it is weak.' }
    ]
  },
  l2m2: {
    0: [
      { see: 'lesson', say: 'Pawns never move back, so every pawn move changes the position for good. Watch what White gets from a pawn trade.' },
      { quiz: true, say: 'What is an isolated pawn?', options: ['A pawn with no friendly pawn on the next files', 'A pawn on the edge of the board', 'A pawn that has moved twice'], answer: 0, why: 'No pawn beside it can ever defend it, so its square in front and the pawn itself become weak.' },
      { solve: 'lesson', say: 'Put the knight where it will stand in front of the isolated pawn.', show: ['d4'], after: 'The knight sits in front of Black’s isolated pawn, a square it can never leave.' },
      { quiz: true, say: 'Where does a knight love to stand against an isolated pawn?', options: ['On the square in front of it', 'Behind it, on the back rank', 'Far away on the other wing'], answer: 0, why: 'In front of the pawn, the knight blocks it and cannot be chased by a pawn.' },
      { solve: 4, say: 'An isolated pawn leaves weak squares. Strike at f7.', show: ['e5'], after: 'The weak square paid off, and the attack won material.' }
    ],
    1: [
      { see: 'lesson', say: 'A piece is good or bad because of the squares it controls. Watch the knight find a great square.' },
      { quiz: true, say: 'What makes a piece good or bad?', options: ['The squares it controls in this pawn structure', 'The name of the piece', 'Its colour only'], answer: 0, why: 'The same bishop can be strong in one structure and stuck behind its own pawns in another.' },
      { solve: 'lesson', say: 'Jump the knight to the best square on the board.', show: ['c3'], after: 'No pawn can chase this knight, and Black’s position is already in trouble.' },
      { solve: 5, say: 'Your worst piece is the last rook. Bring it to the open file.', show: ['a1'], after: 'Now Black cannot hold both g7 and d6.' }
    ],
    2: [
      { see: 'lesson', say: 'A pawn break is a pawn move that attacks an enemy pawn and opens lines. Watch Fischer use one.' },
      { quiz: true, say: 'What does a pawn break do?', options: ['It attacks an enemy pawn and opens files or diagonals', 'It promotes a pawn to a queen', 'It protects the king'], answer: 0, why: 'A break offers an exchange, so files and diagonals open for your pieces.' },
      { solve: 'lesson', say: 'Play the pawn break that opens the position.', show: ['e4'], after: 'The break starts to open the position. Fischer then prepared f4 and f5.' },
      { solve: 11, say: 'A break next to the king. Open the diagonal and the g-file.', show: ['f5'], after: 'The break opened lines straight at the king.' }
    ],
    3: [
      { see: 'lesson', say: 'An outpost is a square deep in enemy ground that no enemy pawn can attack. Watch the knight settle in.' },
      { quiz: true, say: 'What is an outpost?', options: ['A square no enemy pawn can attack, in their half', 'A pawn on the seventh rank', 'A piece on the edge'], answer: 0, why: 'A piece there cannot be chased by a pawn, so it can stay for a long time.' },
      { solve: 'lesson', say: 'Black to move. Put the knight on the outpost.', show: ['b4'], after: 'The knight sits on d3, and it stayed there until move 34.' },
      { ask: 3, say: 'White has a piece on an outpost. Which one?', options: ['The knight on d5', 'The queen on h4', 'The rook on f3'], answer: 0, show: ['d5'], why: 'No black pawn can ever attack d5, so the knight there is perfectly safe.' },
      { solve: 3, say: 'Now the outpost knight strikes.', show: ['d5'], after: 'The knight hits h7 and g8 at once, and the attack breaks through.' }
    ],
    4: [
      { see: 'lesson', upto: 6, say: 'Rooks and queens want open files. Here the rooks and queen line up on the c-file.' },
      { quiz: true, say: 'Where do rooks want to be?', options: ['On open files and the seventh rank', 'In the corners', 'Behind their own pawns'], answer: 0, why: 'An open file lets a rook reach the enemy position. On the seventh rank it attacks pawns and traps the king.' },
      { solve: 2, say: 'Two rooks on the seventh rank. Take with check.', show: ['g7'], after: 'The two rooks eat the pawns and drive the king back.' },
      { solve: 1, goal: 'mate', say: 'A queen and bishop on the long diagonal. Find the mate.', show: ['d4'], after: 'The battery on the long diagonal gives mate.' }
    ]
  },
  l2m3: {
    0: [
      { see: 'lesson', say: 'In a king and pawn ending, the kings fight for the opposition. Watch White take it twice.' },
      { quiz: true, say: 'What is the opposition?', options: ['Kings face each other with one square between, and the side not to move holds it', 'Both kings stand next to each other', 'Both kings are on the same colour'], answer: 0, why: 'The side that does not have to move holds the opposition, and the other king must give way.' },
      { solve: 'lesson', say: 'White to move. Take the opposition.', show: ['e3'], after: 'The king takes the opposition, and the pawn will get through.' },
      { quiz: true, say: 'Where are the key squares of a pawn on e4?', options: ['d6, e6 and f6', 'd5, e5 and f5', 'a1, b1 and c1'], answer: 0, why: 'Key squares are in front of the pawn. If your king reaches one, the pawn queens.' },
      { solve: 2, say: 'Head for a key square. Go the way that outflanks the black king.', show: ['d4'], after: 'The king heads for f6, and Black cannot stop it.' },
      { solve: 14, say: 'A king move that looks wrong. Which way is the key?', show: ['c4'], after: 'The king goes round and reaches a key square.' }
    ],
    1: [
      { see: 'lesson', say: 'Triangulation: the king walks a triangle to lose a move. Carlsen did it in a real game.' },
      { quiz: true, say: 'What is triangulation for?', options: ['To lose a move and hand the turn to the other side', 'To attack a pawn with the king', 'To save time on the clock'], answer: 0, why: 'The same position comes back, but now it is the other player who must move.' },
      { quiz: true, say: 'Why does the king lose a move?', options: ['So the same position comes back with the other side to move', 'To get closer to the pawn', 'To avoid a check'], answer: 0, why: 'In these positions whoever has to move loses ground. The triangle passes that duty on.' },
      { solve: 13, say: 'The kings have matched each other. Change the rhythm.', show: ['d1'], after: 'The rhythm changed, and Black can no longer match the king.' }
    ],
    2: [
      { see: 'lesson', upto: 8, say: 'The Lucena position: the pawn is on the seventh, but the king is stuck in front of it.' },
      { quiz: true, say: 'What is the aim in the Lucena position?', options: ['Build a bridge with the rook to shelter the king', 'Give up the rook for the pawn', 'Draw by repetition'], answer: 0, why: 'The rook on the fourth rank is the bridge. It blocks the checks, so the king can walk out and the pawn queens.' },
      { solve: 8, say: 'Build the bridge. Put the rook where the checks will stop.', show: ['g1'], after: 'The bridge is ready, and the king can step out.' },
      { solve: 7, say: 'The same idea with a different pawn. Cut the king off first.', show: ['f1'], after: 'The king is cut off, and the bridge comes next.' }
    ],
    3: [
      { see: 'lesson', upto: 8, say: 'The Philidor position: Black defends. The rook stays on the sixth rank and waits.' },
      { quiz: true, say: 'When does the rook leave the sixth rank?', options: ['When the pawn steps onto the sixth rank', 'As soon as possible', 'Never'], answer: 0, why: 'Until then the rook blocks the king. After that the rook goes to the far end and checks from behind.' },
      { solve: 'lesson', goal: { from: 'h6', to: ['g6', 'b6'] }, line: false, say: 'Black to move. Keep the rook on the sixth rank, where it is safe.', show: ['h6'], after: 'The rook keeps the white king out.' },
      { solve: 9, say: 'The pawn has reached the sixth rank. Now go to the far end.', show: ['b6'], after: 'The rook checks from behind, and the king has nowhere to hide.' }
    ],
    4: [
      { see: 'lesson', upto: 8, say: 'A queen against a pawn on the seventh. Checks pull the king in front of its own pawn.' },
      { quiz: true, say: 'What do the queen’s checks do?', options: ['They force the king to block its own pawn', 'They take the pawn at once', 'They wait for the king to move away'], answer: 0, why: 'The black king must step in front of its pawn, and that gives the white king time to come closer.' },
      { quiz: true, say: 'Which pawn gives the defender real drawing chances?', options: ['A bishop or rook pawn', 'A centre pawn', 'Any pawn'], answer: 0, why: 'With a centre pawn the queen wins easily. A bishop or rook pawn can draw unless the king is close.' },
      { solve: 5, goal: { from: 'a1', to: ['f6', 'a2', 'b2'] }, line: false, say: 'A centre pawn on the seventh. Start the checks, or pin the pawn.', show: ['a1'], after: 'With a centre pawn, the queen wins even with the king far away.' }
    ]
  },
  l2m4: {
    0: [
      { see: 'lesson', say: 'The Ruy Lopez asks one question: can White win the e5 pawn? Here the answer is no, and Black wins a pawn back.' },
      { quiz: true, say: 'What is the big question of the Ruy Lopez?', options: ['Can White win the e5 pawn?', 'Can Black castle early?', 'Who gets the bishop pair?'], answer: 0, why: 'The bishop on b5 attacks the knight that guards e5. The threat is only real once the rook is on e1.' },
      { solve: 1, goal: { to: ['e4', 'd4'] }, line: false, say: 'The e4 pawn is loose. Win it back.', show: ['f6'], after: 'The threat was not real yet, so Black takes the pawn back.' },
      { solve: 4, say: 'A trap. White took a pawn on g4. Black to move, aim at h2.', show: ['d8'], after: 'The open h-file is the highway, and the queen mates on h1.' },
      { solve: 12, say: 'The knight on e4 strikes. Fork the king and the queen.', show: ['e4'], after: 'The rook is pulled away, and the bishop takes the queen.' }
    ],
    1: [
      { see: 'lesson', upto: 8, say: 'The Open Sicilian: both sides get what they want, and the position is out of balance on purpose.' },
      { quiz: true, say: 'How is the Sicilian out of balance?', options: ['Black swapped a wing pawn for a centre pawn', 'White gave up a piece', 'Both sides have the same pawns'], answer: 0, why: 'Black traded his c-pawn for White’s d-pawn. That gives Black the half-open c-file, and White the extra centre.' },
      { solve: 3, say: 'Black to move. Trap the bishop so it has no square.', show: ['c5'], after: 'The bishop on b3 has no way out.' },
      { solve: 11, say: 'A race with kings on opposite sides. Give the exchange to pull a defender away.', show: ['d3'], after: 'The rook left the fifth rank, and now the knight hits the only guard of h7.' }
    ],
    2: [
      { see: 'lesson', upto: 7, say: 'The Queen’s Gambit Declined: a solid centre. White now prepares the minority attack on the queenside.' },
      { quiz: true, say: 'What is the minority attack?', options: ['Two pawns attack three to make a weakness', 'A queen attack on the king', 'A rook swing to the kingside'], answer: 0, why: 'White’s pawns on the queenside go forward against more black pawns. The aim is a weak c-pawn.' },
      { quiz: true, say: 'What is Black’s problem in the Queen’s Gambit Declined?', options: ['The bishop on c8 is shut in by its own e6 pawn', 'The queen is pinned', 'The king cannot castle'], answer: 0, why: 'Black’s solid centre costs him: the light-squared bishop on c8 is locked in.' },
      { solve: 10, say: 'Black to move. Remove the knight that guards d4.', show: ['f7'], after: 'The knight is gone, so the d4 pawn falls.' }
    ]
  },
  l2m5: {
    0: [
      { see: 'lesson', say: 'Calculation is not just thinking about moves. You move the pieces in your head, then look at the new board.' },
      { quiz: true, say: 'What is calculation?', options: ['Moving pieces in your head, then looking at the new board', 'Counting the material', 'Guessing the best move'], answer: 0, why: 'You picture the board after each move, and then you look at it as if it were real.' },
      { solve: 'lesson', say: 'Before you move, picture the mate. Start with the queen sacrifice.', show: ['d3'], after: 'The king has to take, and the double check mates.' },
      { solve: 1, say: 'Picture every flight square first. Then check with the bishop.', show: ['c4'], after: 'The king has only e7, and the knight mates there.' },
      { solve: 2, say: 'When every move is check, the tree is a single line. Start it.', show: ['f5'], after: 'Every move was a check, and the last one is mate.' }
    ],
    1: [
      { see: 'lesson', say: 'List the moves worth calculating before you calculate anything. Here Black finds a queen move that wins.' },
      { quiz: true, say: 'What do you look at first when you list candidate moves?', options: ['Checks, captures and threats', 'Quiet pawn moves', 'The clock'], answer: 0, why: 'Checks, captures and threats are called forcing moves. They limit the opponent’s answers.' },
      { quiz: true, say: 'Why look at every forcing move, even the silly ones?', options: ['They limit the opponent’s answers and are fastest to calculate', 'They always win', 'They are fast to play'], answer: 0, why: 'Engines never skip a move for looking odd. People do, and that is where tactics hide.' },
      { solve: 'lesson', goal: { from: 'c3', to: ['g3', 'b4', 'a3'] }, line: false, say: 'Black to move. Look at the forcing queen moves. Which one wins?', show: ['c3'], after: 'Several queen moves win here. Pick the cleanest.' },
      { solve: 6, say: 'A knight move that is not a check or a capture. It attacks the queen.', show: ['c6'], after: 'The knight attacks the queen and takes away a defender of h2.' },
      { solve: 8, say: 'A promotion is a candidate too. Start with a check.', show: ['e3'], after: 'Check, then promote with check, and White has no time.' }
    ],
    2: [
      { see: 'lesson', upto: 9, say: 'Every move here is a check, so the tree has only one branch. Watch the Evergreen Game.' },
      { quiz: true, say: 'What is the tree of analysis?', options: ['The trunk is the position, the branches are the candidate moves and replies', 'The trunk is the queen', 'The branches are pawn moves'], answer: 0, why: 'Each branch is a move you may play, and the smaller branches are the replies you must check.' },
      { quiz: true, say: 'How do you work through the tree?', options: ['Calculate each branch once and give it a clear score', 'Jump between ideas as often as you like', 'Play the first move you see'], answer: 0, why: 'Do not wander back and forth. At the end of each branch, say whether you like the position.' },
      { solve: 'lesson', say: 'White to move. Black threatens a mate on g2. Start with a check.', show: ['e1'], after: 'The only first move that works, and every move after it is check.' },
      { solve: 9, say: 'The pawn on d5 looks guarded. Picture the board after the knight takes.', show: ['c3'], after: 'The pawn recaptures, and the bishop attacks the queen, which has no square.' }
    ],
    3: [
      { see: 'lesson', say: 'The Elephant Trap: White took a pawn and thinks Black’s knight is pinned. Watch the check come.' },
      { quiz: true, say: 'What must you check before you play a line?', options: ['The opponent’s best defence and in-between moves', 'Only your own plan', 'Only the first move'], answer: 0, why: 'A line is only good if it works against the best reply, and against a check or capture in the middle.' },
      { solve: 'lesson', say: 'Black to move. The pin is not real. Take the pawn.', show: ['f6'], after: 'If the queen is taken, the check wins it back, and Black is a piece up.' },
      { solve: 10, say: 'Black to move. A check comes before the natural capture.', show: ['e6'], after: 'The in-between check works first, and only then the capture.' },
      { solve: 5, say: 'The natural move saves the queen. Find the quiet pin instead.', show: ['f8'], after: 'The knight on c3 is pinned, and the mate on c1 cannot be stopped.' }
    ]
  }
};

/* The rules of every game. In French it is Pat talking to his mother. */
function ARCADE_RULES(fr) {
const nonoDemo = `<div class="demo"><svg viewBox="0 0 190 64" font-family="Barlow Condensed" font-weight="700" font-size="30" fill="#fff"><text x="2" y="43">2 1</text>${[0, 1, 2, 3, 4].map(i => `<rect x="${48 + i * 28}" y="18" width="27" height="27" fill="${[1, 1, 0, 1, 0][i] ? '#111' : '#fffdf6'}"/>`).join('')}<path d="M110 24l15 15m0-15l-15 15M166 24l15 15m0-15l-15 15" stroke="#d0021b" stroke-width="3"/></svg><span>${fr ? '« 2 1 » : deux cases noires ensemble, un espace, puis une case noire.' : '“2 1”: two black squares together, a gap, then one black square.'}</span></div>`;
const mineDemo = `<div class="demo"><svg viewBox="0 0 126 126" font-family="Barlow Condensed" font-weight="700" font-size="32" text-anchor="middle">${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${3 + c * 41}" y="${3 + r * 41}" width="38" height="38" fill="${r === 0 && c === 2 ? '#7dbdb2' : '#fffdf6'}"/>`).join('')).join('')}<text x="63" y="74" fill="#1450b0">1</text><text x="63" y="33" fill="#1450b0">1</text><text x="104" y="74" fill="#1450b0">1</text><path d="M98 9v26" stroke="#111" stroke-width="4"/><path d="M100 10l16 7-16 7z" fill="#d0021b"/></svg><span>${fr ? 'Le 1 touche une seule case cachée : la mine est là. On y met un drapeau.' : 'The 1 touches only one hidden square, so the mine is there. Flag it.'}</span></div>`;
const RULES = {
  freecell: fr ? ['Rangez toutes les cartes dans les quatre piles en haut à droite, une pile par sorte, de l’as au roi.', [
    'Touchez une carte : elle va à la meilleure place. Touchez-la encore pour l’envoyer ailleurs. Vous pouvez aussi la glisser.',
    'Dans les colonnes, on pose une carte sur une carte de l’autre couleur et d’un rang plus haut. Exemple : un 7 rouge sur un 8 noir.',
    'Les quatre cases en haut à gauche gardent chacune une carte en attente. Essayez de ne pas toutes les remplir.',
    'Une colonne vide peut recevoir n’importe quelle carte.',
    'Annuler défait le dernier coup, autant de fois que vous voulez. Indice montre un coup possible.']]
    : ['Move every card to the four piles at the top right, one pile for each suit, from ace to king.', [
    'Tap a card and it goes to the best place. Tap it again to send it somewhere else. You can also drag it.',
    'In the columns, a card goes on a card of the other colour that is one rank higher. Example: a red 7 on a black 8.',
    'The four spaces at the top left each hold one card for later. Try not to fill them all.',
    'An empty column can take any card.',
    'Undo takes back the last move, as many times as you like. Hint shows a possible move.']],
  solitaire: fr ? ['Rangez toutes les cartes dans les quatre piles en haut à droite, une pile par sorte, de l’as au roi.', [
    'Touchez une carte : elle va à la meilleure place. Vous pouvez aussi la glisser.',
    'Dans les colonnes, on pose une carte sur une carte de l’autre couleur et d’un rang plus haut. Exemple : un 7 rouge sur un 8 noir.',
    'Touchez le paquet en haut à gauche pour tourner une carte. Quand il est vide, touchez-le pour le reprendre, autant de fois que vous voulez.',
    'Une colonne vide peut seulement recevoir un roi.',
    'Annuler défait le dernier coup. Indice montre un coup possible.',
    'Chaque partie peut être réussie.']]
    : ['Move every card to the four piles at the top right, one pile for each suit, from ace to king.', [
    'Tap a card and it goes to the best place. You can also drag it.',
    'In the columns, a card goes on a card of the other colour that is one rank higher. Example: a red 7 on a black 8.',
    'Tap the pack at the top left to turn a card. When it is empty, tap it to start again, as often as you like.',
    'An empty column can only take a king.',
    'Undo takes back the last move. Hint shows a possible move.',
    'Every deal can be won.']],
  crapette: fr ? ['Videz votre crapette et votre main avant Paddy.', [
    'Votre crapette est la grosse pile à gauche. On voit seulement la carte du dessus.',
    'Au milieu, les piles montent de l’as au roi, peu importe la sorte. Sous chaque pile, on voit la carte qu’il faut. Un as commence une nouvelle pile.',
    'Touchez une carte pour la jouer au milieu : celle de votre crapette d’abord, puis votre main ou le dessus de vos quatre piles.',
    'Si une carte de votre main peut aussi aller sur une de vos piles, elle se lève et le jeu attend. Touchez-la encore pour la jouer au milieu, ou touchez la pile de votre choix.',
    'Jouez des suites pour arriver à votre crapette. Exemple : pour un valet, montez jusqu’au 10 avec votre main et vos quatre piles, où toutes les cartes restent visibles.',
    'Si rien ne va, discartez pour finir votre tour : touchez une carte de votre main, puis une de vos quatre piles.',
    'Sur vos quatre piles, on met la même carte ou une carte juste en dessous. Exemple : un 8 ou un 7 sur un 8. Une pile vide prend tout.',
    'Vous pouvez aussi ne rien jouer : touchez Passer. Si vous ne pouvez pas jouer du tout, Paddy continue jusqu’à ce que vous puissiez.',
    'Au début de votre tour, vous pigez pour avoir 5 cartes. Si vous videz votre main, vous rejouez, même en discartant.',
    'Un joker remplace n’importe quelle carte. Touchez-le, puis touchez une pile du milieu. Ceux de votre crapette sont mis de côté pour plus tard.']]
    : ['Empty your crapette and your hand before Paddy does.', [
    'Your crapette is the big pile beside your hand. Only its top card shows.',
    'In the middle, piles go up from ace to king, whatever the suit. Under each pile you see the card it needs. An ace starts a new pile.',
    'Tap a card to play it in the middle: your crapette first, then your hand or the top of your four piles.',
    'If a card in your hand could also go on one of your piles, it lifts and the game waits. Tap it again to play it in the middle, or tap the pile you want.',
    'Play runs to reach your crapette card. Example: for a jack, build up to 10 from your hand and your four piles, where every card stays visible.',
    'If nothing goes, discard to end your turn: tap a card in your hand, then one of your four piles. If something can still go to the middle, press the pile twice.',
    'Your four piles take the same card or the one just below. Example: an 8 or a 7 on an 8. An empty pile takes anything.',
    'You may also play nothing: tap Pass. If you cannot play at all, Paddy carries on until you can.',
    'At the start of your turn you draw up to 5 cards. If you empty your hand, you play again, even by discarding.',
    'A joker stands for any card. Tap it, then tap a middle pile. Jokers from your crapette are put aside for later. You may discard one too.', 'The lowest crapette starts. If nobody can play at all, it is a draw.']],
  'dame-de-pique': fr ? ['Finissez avec le moins de points possible.', [
    'Chaque cœur vaut 1 point. La dame de pique vaut 13 points.',
    'Au début de la manche, touchez 3 cartes à donner à Lise, puis « Passer à Lise ». Donnez vos cartes dangereuses.',
    'Touchez une carte pour la jouer. Il faut jouer la sorte demandée si vous en avez. Les cartes défendues sont plus pâles.',
    'La plus haute carte de la sorte demandée ramasse les quatre cartes, et leurs points.',
    'Si vous n’avez pas la sorte demandée, jouez ce que vous voulez. C’est le moment de donner un cœur ou la dame de pique !',
    'Si vous ramassez tous les cœurs et la dame de pique, les trois autres prennent 26 points.',
    'La partie finit quand quelqu’un atteint 100 points. Le plus petit total gagne.']]
    : ['Finish with as few points as you can.', [
    'Each heart is worth 1 point. The queen of spades is worth 13.',
    'At the start of a round, tap 3 cards to give to Lise, then “Pass to Lise”. Give away your dangerous cards.',
    'Tap a card to play it. You must follow the suit that was led if you can. Cards you may not play are paler.',
    'The highest card of the suit that was led takes the four cards, and their points.',
    'If you have none of that suit, play anything. That is the time to give away a heart or the queen of spades!',
    'If you take every heart and the queen of spades, the three others get 26 points.',
    'The game ends when someone reaches 100 points. The lowest total wins.']],
  jigsaw: [fr ? 'Reconstituez l’image.' : 'Put the picture back together.', []],
  mahjong: fr ? ['Enlevez toutes les tuiles, deux par deux.', [
    'Touchez une tuile, puis une autre tuile pareille. Les deux disparaissent.',
    'On peut prendre une tuile si rien n’est posé dessus et si son côté gauche ou droit est libre.',
    'Les tuiles pâles peuvent être prises. Les tuiles grises sont bloquées pour le moment.',
    'Indice montre une paire. Annuler remet la dernière paire.',
    'Nouvelle partie donne le choix : Facile a de grosses tuiles et on ne reste jamais pris.',
    'S’il ne reste plus de paire, le jeu propose de mélanger les tuiles.']]
    : ['Clear all the tiles, two by two.', [
    'Tap a tile, then another one just like it. Both disappear.',
    'You can take a tile if nothing sits on top of it and its left or right side is open.',
    'Light tiles can be taken. Grey tiles are blocked for now.',
    'Hint shows a pair. Undo puts the last pair back.',
    'Change size gives a choice of three. Each size keeps its own game. In Easy the tiles are big and you never get stuck.',
    'If no pairs are left, the game offers to shuffle the tiles.']],
  nonograms: fr ? ['Noircissez les bonnes cases pour faire apparaître un dessin caché.', [
    'Les chiffres disent combien de cases noires se suivent dans la rangée ou la colonne, dans l’ordre.',
    'Entre deux groupes, il y a toujours au moins une case vide.',
    'Touchez Remplir, puis les cases à noircir. Vous pouvez glisser le doigt pour en faire plusieurs.',
    'Touchez Croix pour marquer les cases qui restent vides. Cela aide beaucoup.',
    'Commencez par les plus grands chiffres. Dans une rangée de 5, un « 5 » remplit tout.',
    'Le bouton du haut donne la liste des grilles. Commencez par les 5 sur 5.'], nonoDemo]
    : ['Fill in the right squares to reveal a hidden picture.', [
    'The numbers say how many black squares come together in that row or column, in order.',
    'There is always at least one empty square between two groups.',
    'Tap Fill, then the squares to fill. You can drag to fill several.',
    'Tap Cross to mark squares that stay empty. It helps a lot.',
    'Start with the biggest numbers. In a row of 5, a “5” fills it all.',
    'The button at the top lists the puzzles. Start with 5 by 5.'], nonoDemo],
  minesweeper: fr ? ['Ouvrez toutes les cases sans toucher une mine.', [
    'Touchez une case pour l’ouvrir. La première est toujours sans danger.',
    'Un chiffre dit combien de mines se cachent dans les 8 cases autour.',
    'Quand vous êtes sûre qu’une case cache une mine, gardez le doigt dessus un instant : un drapeau apparaît.',
    'Vous pouvez aussi choisir Drapeau en bas. Un simple toucher met alors un drapeau.',
    'Quand un chiffre a tous ses drapeaux, touchez-le pour ouvrir les autres cases autour.',
    'Commencez par Facile.'], mineDemo]
    : ['Open every square without hitting a mine.', [
    'Tap a square to open it. The first one is always safe.',
    'A number says how many mines hide in the 8 squares around it.',
    'When you are sure a square hides a mine, hold your finger on it for a moment and a flag appears.',
    'You can also choose Flag at the bottom. A single tap then places a flag.',
    'When a number has all its flags, tap it to open the other squares around it.',
    'Start with Easy.'], mineDemo],
  blockfall: fr ? ['Remplissez des rangées complètes avec les pièces qui tombent.', [
    'Glissez le doigt vers la gauche ou la droite pour déplacer la pièce. Touchez le jeu pour la tourner.',
    'Les flèches font la même chose. Tomber envoie la pièce tout en bas.',
    'Une rangée pleine disparaît et donne des points. Quatre rangées d’un coup en donnent beaucoup.',
    'Les cases vides en bas montrent où la pièce va tomber.',
    'Le jeu va plus vite toutes les 10 rangées. Il finit quand la pile atteint le haut.',
    'Pause arrête le jeu.']]
    : ['Fill complete rows with the falling pieces.', [
    'Drag left or right to move the piece. Tap the board to turn it.',
    'The arrows do the same. Drop sends the piece to the bottom. In levels 1 to 4 it does not stick there: move it if you like, then press Looks good.',
    'In levels 1 and 3 the pieces are already turned. In 3 and 4 they fall slowly, and Stop makes the piece wait. Level 5 is the ordinary game. To change, press Level beside the board.',
    'A full row disappears and scores points. Four rows at once score a lot.',
    'The empty squares below show where the piece will land.',
    'The game speeds up every 10 rows. It ends when the pile reaches the top.',
    'Pause stops the game.']],
  '2048': fr ? ['Unissez les tuiles jusqu’à obtenir 2048.', [
    'Glissez le doigt vers la gauche, la droite, le haut ou le bas. Toutes les tuiles glissent de ce côté.',
    'Deux tuiles pareilles qui se touchent s’unissent : 2 et 2 font 4, 4 et 4 font 8.',
    'Une nouvelle tuile arrive après chaque coup.',
    'Un truc : gardez votre plus grande tuile dans un coin.',
    'La partie finit quand plus rien ne bouge. Annuler défait un coup.']]
    : ['Join the tiles until you make 2048.', [
    'Swipe left, right, up or down. Every tile slides that way.',
    'Two equal tiles that meet join up: 2 and 2 make 4, 4 and 4 make 8.',
    'A new tile arrives after each move.',
    'A tip: keep your biggest tile in a corner.',
    'The game ends when nothing can move. Undo takes back a move.']]
};

// the same rules when easy touch is on: only taps
const EASY = {
  jigsaw: fr ? ['Touchez une image, puis le nombre de morceaux. « Mes photos » prend une photo de votre iPad ; Effacer, sous la photo, l’enlève du jeu.', 'Les morceaux sont en bas. Les flèches jaunes en montrent d’autres.', 'Touchez un morceau : il devient jaune autour. Touchez ensuite sa place sur l’image pâle.', 'Si c’est la bonne place, il se fixe. Sinon, il tremble et revient : touchez une autre place, il est encore choisi.', 'Indice montre un morceau et sa place. Bords montre seulement les morceaux du contour.', 'Le casse-tête est gardé. Vous pouvez le continuer un autre jour.']
    : ['Tap a picture, then the number of pieces. “My photos” uses a photo from your iPad; Delete, under the photo, takes it out of the game.', 'The pieces are at the bottom. The yellow arrows show more of them.', 'Tap a piece and it gets a yellow edge. Then tap its place on the pale picture.', 'If it is the right place, it locks. If not, it shakes and comes back: tap another place, it is still chosen.', 'Hint shows a piece and its place. Edges shows only the border pieces.', 'The puzzle is kept. You can carry on another day.'],
  nonograms: RULES.nonograms[1].map((t, i) => i === 2 ? (fr ? 'Touchez Remplir, puis chaque case à noircir. Touchez-la encore pour l’effacer.' : 'Tap Fill, then each square to fill. Tap it again to clear it.') : t),
  minesweeper: fr ? ['Choisissez Creuser en bas, puis touchez une case pour l’ouvrir. La première est toujours sans danger.', 'Un chiffre dit combien de mines se cachent dans les 8 cases autour.', 'Quand vous savez où est une mine, gardez le doigt sur la case jusqu’à ce qu’un drapeau apparaisse. Ou choisissez Drapeau en bas, puis touchez la case.',
    'Un drapeau empêche d’ouvrir la case. Pour l’enlever, faites la même chose.', 'Quand un chiffre a tous ses drapeaux, touchez-le pour ouvrir les autres cases autour.', 'Si vous touchez une mine, Continuer vous laisse poursuivre la partie.', 'Commencez par Facile.']
    : ['Choose Dig at the bottom, then tap a square to open it. The first one is always safe.', 'A number says how many mines hide in the 8 squares around it.', 'When you know where a mine is, hold your finger on the square until a flag appears. Or choose Flag at the bottom, then tap the square.',
    'A flag stops the square from being opened. To take it off, do the same again.', 'When a number has all its flags, tap it to open the other squares around it.', 'If you hit a mine, Keep going lets you carry on with the game.', 'Start with Easy.'],
  blockfall: fr ? ['Posez le doigt sur le jeu et glissez : la pièce suit votre doigt. Elle vous attend tant que vous la tenez.', 'Glissez vers le bas pour la descendre.', 'Touchez le jeu un petit coup pour tourner la pièce.', 'Les boutons font la même chose. Tomber envoie la pièce tout en bas.', 'Les cases vides en bas montrent où la pièce va tomber.', 'Une rangée pleine disparaît et donne des points.', 'Le jeu finit quand la pile atteint le haut. Pause l’arrête un moment.']
    : ['Put your finger on the board and slide: the piece follows it, and waits for as long as you hold it.', 'Slide down to bring it down.', 'Tap the board quickly to turn the piece.', 'The buttons do the same. Drop sends the piece to the bottom.', 'The empty squares below show where the piece will land.', 'A full row disappears and scores points.', 'The game ends when the pile reaches the top. Pause stops it for a while.']
};


// Pat's own words: tu, québécois, and the names of the buttons as they are written on them
const P = {
  freecell: ['{Toi}, faut que tu ranges toutes les cartes dans les quatre piles d’en haut à droite, une pile par sorte, de l’as au roi.', [
    'Pèse sur une carte : a s’en va à la meilleure place. Pèse encore dessus pour l’envoyer ailleurs.',
    'Dans les colonnes, tu mets une carte sur une carte de l’autre couleur, un rang plus haut. Un 7 rouge sur un 8 noir, mettons.',
    'Les quatre cases d’en haut à gauche gardent chacune une carte en attendant. Essaye de pas toutes les remplir.',
    'Une colonne vide prend n’importe quelle carte.',
    '« Annule » défait ton dernier coup, autant de fois que tu veux. « Aide-moi » te montre un coup.',
    '« Recommence » repart la même donne. « Brasse les cartes » t’en donne une nouvelle.']],
  solitaire: ['{Toi}, range toutes les cartes dans les quatre piles d’en haut à droite, une pile par sorte, de l’as au roi.', [
    'Pèse sur une carte : a s’en va à la meilleure place.',
    'Dans les colonnes, tu mets une carte sur une carte de l’autre couleur, un rang plus haut. Un 7 rouge sur un 8 noir, mettons.',
    'Pèse sur le paquet d’en haut à gauche pour tourner une carte. Quand y est vide, pèse dessus pour le reprendre, autant de fois que tu veux.',
    'Une colonne vide prend juste un roi.',
    '« Annule » défait ton dernier coup. « Aide-moi » te montre un coup.',
    'Toutes les parties se gagnent. Lâche pas.']],
  crapette: ['{Toi}, vide ta crapette pis ta main avant Paddy.', [
    'Ta crapette, c’est la grosse pile. On voit juste la carte du dessus.',
    'Au milieu, les piles montent de l’as au roi, peu importe la sorte. En dessous de chaque pile, tu vois la carte qu’a veut. Un as part une nouvelle pile.',
    'Pèse sur une carte pour la jouer au milieu : celle de ta crapette en premier, après ça ta main ou le dessus de tes quatre piles.',
    'Si une carte de ta main peut aller sur une de tes piles aussi, a se lève pis le jeu t’attend. Pèse encore dessus pour la jouer au milieu, ou pèse sur la pile que tu veux.',
    'Fais des suites pour te rendre à ta crapette. Pour un valet, monte jusqu’au 10 avec ta main pis tes quatre piles, où toutes les cartes restent visibles.',
    'Si y a rien qui va, discarte pour finir ton tour : pèse sur une carte de ta main, pis sur une de tes quatre piles. S’y reste de quoi à jouer au milieu, pèse deux fois sur la pile.',
    'Sur tes quatre piles, tu mets la même carte ou celle juste en dessous. Un 8 ou un 7 sur un 8, mettons. Une pile vide prend n’importe quoi.',
    'Tu peux aussi rien jouer : pèse sur « Passe ». Si tu peux pas jouer pantoute, Paddy continue jusqu’à ce que tu puisses.',
    'Au début de ton tour, tu piges pour avoir 5 cartes. Si tu vides ta main, tu rejoues, même en discartant.',
    'Un joker remplace n’importe quelle carte. Pèse dessus, pis pèse sur une pile du milieu. Ceux de ta crapette sont mis de côté pour plus tard. Tu peux aussi en discarter un.',
    'La plus basse crapette commence. Si personne peut plus jouer pantoute, c’est nul.',
    'Le piton en bas place ta main de l’as au roi. « Fais-le taire » ferme la trappe à Paddy.']],
  'dame-de-pique': ['{Toi}, finis avec le moins de points possible.', [
    'Chaque cœur vaut 1 point. La dame de pique en vaut 13.',
    'Au début de la manche, pèse sur 3 cartes à donner, pis sur le piton pour les passer. Débarrasse-toi de tes cartes dangereuses.',
    'Pèse sur une carte pour la jouer. Faut que tu fournisses la sorte demandée si t’en as. Les cartes que tu peux pas jouer sont plus pâles.',
    'La plus haute carte de la sorte demandée ramasse les quatre cartes, pis leurs points.',
    'Si t’as pas la sorte demandée, joue ce que tu veux. C’est le temps de donner un cœur ou la dame de pique !',
    'Si tu ramasses tous les cœurs pis la dame de pique, les trois autres mangent 26 points.',
    'La partie finit quand quelqu’un arrive à 100 points. Le plus p’tit total gagne.']],
  jigsaw: ['{Toi}, refais l’image, un morceau à la fois.', []],
  mahjong: ['{Toi}, enlève toutes les tuiles, deux par deux.', [
    'Pèse sur une tuile, pis sur une autre pareille. Les deux s’en vont.',
    'Tu peux prendre une tuile si y a rien dessus pis si son côté gauche ou son côté droit est libre.',
    'Les tuiles pâles, tu peux les prendre. Les grises sont pognées pour tout de suite.',
    '« Aide-moi » te montre une paire. « Annule » remet la dernière paire.',
    '« Change la grandeur » te donne trois choix. Chaque grandeur garde sa partie. Dans Facile, les tuiles sont grosses pis tu restes jamais pognée.',
    'Si y reste pus de paire, le jeu t’offre de brasser les tuiles.']],
  nonograms: ['{Toi}, noircis les bonnes cases pour faire sortir un dessin caché.', [
    'Les chiffres disent combien de cases noires se suivent dans la rangée ou la colonne, dans l’ordre.',
    'Entre deux groupes, y a toujours au moins une case vide.',
    'Pèse sur « Noircis », pis sur chaque case à noircir. Pèse encore dessus pour l’effacer.',
    'Pèse sur « Fais un X » pour marquer les cases qui restent vides. Ça aide en masse.',
    'Commence par les plus gros chiffres. Dans une rangée de 5, un « 5 » remplit toute.',
    '« Choisis une grille » te donne la liste. Commence par les 5 sur 5.']],
  minesweeper: ['{Toi}, ouvre toutes les cases sans peser sur une mine.', [
    'Choisis « Creuse », pis pèse sur une case pour l’ouvrir. La première est jamais dangereuse.',
    'Un chiffre dit combien de mines se cachent dans les 8 cases autour.',
    'Quand tu sais où est une mine, garde ton {doigt} sur la case jusqu’à ce qu’un drapeau sorte. Ou choisis « Drapeau », pis pèse sur la case.',
    'Un drapeau empêche d’ouvrir la case. Pour l’enlever, fais la même affaire.',
    'Quand un chiffre a tous ses drapeaux, pèse dessus pour ouvrir les autres cases autour.',
    'Si tu pèses sur une mine, « Continue » te laisse finir ta partie.',
    'Commence par Facile.']],
  blockfall: ['{Toi}, remplis des rangées complètes avec les pièces qui tombent.', [
    'Une rangée pleine s’efface. En bas, y a toujours des trous à boucher.',
    'Les flèches déplacent la pièce. « Drop » l’envoye en bas. Si ça demande « Sûre ? », pèse encore.',
    'Rendue en bas, a colle pas : tu peux encore la bouger. Quand t’es contente, pèse sur « C’est beau ».',
    'Dans les niveaux où ça tombe, « Arrête » fait attendre la pièce, pis « Continue » la fait repartir.',
    'Dans les niveaux 1 pis 3, les pièces sont déjà tournées. Le niveau 5, c’est le vrai jeu : ça va de plus en plus vite, pis la pièce colle tout de suite.',
    'Tu peux aussi mettre ton {doigt} sur le jeu pis glisser la pièce.',
    'Pour changer de niveau, pèse sur « Niveau » à côté du jeu.']],
  '2048': ['{Toi}, colle les tuiles ensemble jusqu’à 2048.', [
    'Glisse ton {doigt} vers la gauche, la droite, le haut ou le bas. Toutes les tuiles glissent de ce bord-là.',
    'Deux tuiles pareilles qui se touchent se collent : 2 pis 2 font 4, 4 pis 4 font 8.',
    'Une nouvelle tuile arrive après chaque coup.',
    'Un truc : garde ta plus grosse tuile dans un coin.',
    'La partie finit quand y a pus rien qui bouge. « Annule » défait un coup.']],
  sudoku: ['{Toi}, remplis la grille avec les chiffres de 1 à 9.', [
    'Dans chaque rangée, chaque colonne pis chaque carré de 9 cases, chaque chiffre va juste une fois.',
    'Pèse sur une case, pis sur un chiffre à côté de la grille.',
    'Pèse sur « Efface » pour vider la case. Les chiffres du départ bougent pas.',
    'Si un chiffre est là deux fois, les deux deviennent rouges.',
    '« Aide-moi » remplit une case, ou te montre un chiffre qui va pas là.',
    '« Annule » défait ton dernier coup. « Change le niveau » te donne trois choix, pis chaque niveau garde sa grille.']],
  'mots-caches': ['{Toi}, trouve les mots cachés dans la grille.', [
    'Pèse sur la première lettre d’un mot, pis sur sa dernière lettre. Le mot se fait encercler.',
    'La liste des mots est à côté de la grille. Ceux que t’as trouvés sont barrés.',
    'Dans Facile, les mots vont vers la droite ou vers le bas. Dans Moyen pis Difficile, y vont en travers aussi.',
    '« Aide-moi » fait clignoter la première lettre d’un mot.',
    '« Change la grandeur » te donne trois choix, pis chaque grandeur garde sa grille.']],
  yum: ['{Toi}, brasse les dés pis fais plus de points que Ginette.', [
    'Pèse sur « Brasse ». Pèse sur les dés que tu veux garder, pis brasse les autres. T’as trois coups par tour.',
    'Après ça, écris tes points sur une ligne. Chaque ligne sert une fois. Les points que ça donne sont en bleu pâle.',
    'Pèse sur la ligne, pis encore dessus pour l’écrire. Comme ça, un coup de {doigt} de travers compte pas.',
    'De As à Six, tu comptes juste les dés de ce chiffre-là. À 63 points, t’as 35 de plus.',
    'Brelan, trois pareils ; carré, quatre pareils : tu comptes tous les dés. Main pleine, trois pareils pis deux pareils : 25.',
    'Petite suite, quatre de suite : 30. Grande suite, cinq de suite : 40. Yum, cinq pareils : 50. Chance, tous les dés.',
    'Un autre Yum quand ta ligne Yum est déjà pleine : 100 de plus.',
    '« Aide-moi » te montre quoi garder ou où écrire. « Annule » reprend ta dernière ligne.']],
  cribbage: ['{Toi}, rends-toi à 121 points avant Réjean.', [
    'Tu reçois 6 cartes. Mets-en 2 dans le crib. Le crib va à toi une fois sur deux.',
    'Chacun joue une carte à son tour, pis on compte jusqu’à 31. Le roi, la dame pis le valet valent 10.',
    'En jouant, tu fais des points : 15 donne 2, 31 donne 2, une paire donne 2, une suite donne une par carte. La dernière carte donne 1.',
    'Si tu peux pas jouer sans passer 31, pèse sur « Go ».',
    'Après, on compte les mains avec la carte virée. Chaque quinze vaut 2, chaque paire vaut 2, une suite vaut une par carte, quatre cartes de la même sorte valent 4.',
    'Le valet de la même sorte que la carte virée donne 1. Si la carte virée est un valet, celui qui a le crib prend 2.',
    'Le jeu compte pour toi. Pèse sur « Continue » pour voir la suite.',
    '« Aide-moi » lève les cartes à jouer.']],
  bridge: ['{Toi}, toi pis Lise contre Réjean pis Ginette. Annoncez combien de levées vous allez faire, pis faites-les.', [
    'Une partie, c’est 4 donnes. Chacun a 13 cartes. L’as compte 4 points, le roi 3, la dame 2, le valet 1.',
    'D’abord les enchères. Pèse sur un chiffre pis une sorte, pis sur « Dis ». 1♠, ça promet 7 levées avec pique comme atout : 6 de plus que le chiffre. SA, c’est sans atout.',
    'Faut toujours dire plus haut que le dernier : trèfle, carreau, cœur, pique, SA. Si t’as rien à dire, « Passe ». Trois passes de suite, c’est fini.',
    'Pèse sur ce que les autres ont dit : le jeu t’explique ce que ça veut dire.',
    'Après, on joue. Faut fournir la sorte demandée. La plus haute ramasse la levée, sauf si quelqu’un coupe avec de l’atout.',
    'Une main est étalée sur la table : c’est le mort. Si c’est toi ou Lise qui a gagné les enchères, tu joues les deux mains.',
    '3SA, 4♥, 4♠, 5♣ pis 5♦ rapportent un gros bonus. À deux, ça prend à peu près 25 points.',
    '« Aide-moi » te dit quoi annoncer pis pourquoi, ou quelle carte jouer. « Annule » reprend ton dernier coup.']],
  'cinq-lettres': ['{Toi}, devine le mot de cinq lettres en six essais.', [
    'Pèse sur cinq lettres pour écrire un vrai mot, pis pèse sur « Essaye-le ».',
    'Pour écrire ailleurs, pèse d’abord sur une case de la rangée.',
    'Vert : la bonne lettre à la bonne place. Jaune : la lettre est dans le mot, mais ailleurs. Gris : a est pas dans le mot.',
    'Les lettres à côté de la grille prennent les mêmes couleurs.',
    'Les accents comptent pas : É, c’est E.',
    '« Aide-moi » te donne une lettre. « Efface » enlève la lettre de la case choisie, sinon la dernière.',
    'Dans Facile, la première lettre est donnée, pis les vertes restent là. « Change le niveau » te donne le choix.']],
  'dix-par-dix': ['{Toi}, place les pièces pour remplir des rangées pis des colonnes.', [
    'T’as trois pièces. Pèse sur une pièce, pis sur sa place dans le jeu. A se montre en pâle.',
    'Pèse encore à la même place pour la mettre là. Pèse ailleurs pour la changer de place. Tu peux la glisser aussi.',
    'Les pièces tournent pas. Tu les places dans l’ordre que tu veux, pis t’en reçois trois autres.',
    'Une rangée ou une colonne pleine s’efface. Le reste bouge pas.',
    'Chaque case donne 1 point. Une ligne donne 10, deux d’un coup 30, trois 60.',
    'Y a rien qui presse. La partie finit quand y a pus une pièce qui rentre. Une pièce pâle rentre nulle part pour le moment.',
    '« Annule » reprend ton dernier coup. « Change le niveau » : dans Facile, y a moins de grosses pièces.']],
  'chacun-son-coin': ['{Toi}, trouve la place de chaque {bete}.', [
    'Y faut {une} {bete} dans chaque rangée, {une} dans chaque colonne pis {une} dans chaque couleur.',
    'Deux {bete} se touchent jamais, même par le coin.',
    'Pèse une fois sur une case : un X, pour dire que c’est pas là. Pèse encore : {une} {bete}. Une troisième fois, la case se vide.',
    'Quand t’en places {une}, des p’tits points montrent les cases qui marchent pus.',
    'Regarde les p’tites couleurs en premier. Y a rien qu’une réponse, pis t’as jamais besoin de deviner.',
    '« Aide-moi » te montre où regarder pis pourquoi. Pèse encore, pis ça se fait tout seul. Prends-en tant que tu veux.',
    '« Change la grandeur » : 6, 8 ou 10 rangées.']],
  'mots-croises': ['{Toi}, trouve les mots avec les indices.', [
    'L’indice est à côté de la grille. Pèse sur les lettres pour écrire le mot.',
    'Pèse sur une case pour changer de mot. Si deux mots se croisent là, pèse encore dessus pour l’autre.',
    'Quand le mot est bon, y devient vert pis le jeu passe au prochain.',
    '« Autre mot » t’amène à un mot pas fini. « Efface » enlève une lettre. « Aide-moi » t’en donne une.',
    'Les accents comptent pas : É, c’est E.',
    'Dans Facile, t’as juste les lettres du mot, en gros. « Change le niveau » te donne trois choix.']],
  'mot-a-mot': ['{Toi}, fais des mots avec tes lettres, pis fais plus de points que Lise.', [
    'Pèse sur une de tes lettres, pis sur une case du jeu. Pèse sur une lettre que tu viens de mettre pour la reprendre.',
    'Pour changer tes lettres d’ordre, pèse sur une lettre, pis sur la place où tu la veux. « Mêle » les mélange, ça donne des idées.',
    'Le premier mot passe par l’étoile du milieu. Les autres doivent toucher un mot déjà là.',
    'Tes lettres vont toutes dans la même rangée ou la même colonne. Tous les mots que ça fait doivent être bons.',
    'Le jeu te dit combien de points ça donne. Quand t’es contente, pèse sur « Joue ».',
    'Chaque lettre a ses points. « Lettre » pis « mot » sur une case disent ce qui est doublé ou triplé. Toutes tes 7 lettres d’un coup : 40 points de plus.',
    'La lettre avec une étoile remplace n’importe quelle lettre, mais a vaut zéro.',
    'Si le jeu connaît pas ton mot, tu peux y dire que c’est un vrai mot. Y te croit.',
    '« Aide-moi » place un mot pour toi. « Annule » reprend ta dernière lettre. « Change tes lettres » t’en donne des nouvelles, mais tu passes ton tour.',
    '« Change le niveau » décide si Lise joue fort ou pas.']]
};
const PJ = ['Pèse sur une image, pis sur le nombre de morceaux. « Prends ton casse-tête en photo » ouvre ton appareil photo ; « Efface », en dessous d’une de tes photos, l’enlève du jeu.', 'Les morceaux sont en bas ou à côté de l’image. Les flèches jaunes t’en montrent d’autres.', 'Pèse sur un morceau : y devient jaune autour. Pèse après ça sur sa place dans l’image pâle.', 'Si c’est la bonne place, y reste là. Sinon, y branle pis y revient : pèse sur une autre place, y est encore choisi.', '« Aide-moi » te montre un morceau pis sa place. « Bords » montre juste les morceaux du tour.', 'Ton casse-tête est gardé. Tu peux le continuer une autre journée.'];
Object.assign(RULES, {
  sudoku: ['Fill the grid with the digits 1 to 9.', ['Each row, each column and each box of 9 squares holds every digit once.', 'Press a square, then a digit beside the grid.', 'Press Erase to empty the square. The digits given at the start do not move.', 'If a digit is there twice, both turn red.', 'Help me fills one square, or shows a digit that is wrong.', 'Undo takes back your last move. Change level gives three choices, and each level keeps its own grid.']],
  'mots-caches': ['Find the words hidden in the grid.', ['Press the first letter of a word, then its last letter.', 'The list of words is beside the grid. The ones you have found are struck out.', 'In Easy, words run to the right or down. In Medium and Hard they run slantwise too.', 'Help me makes the first letter of a word blink.', 'Change size gives three choices, and each size keeps its own grid.']],
  yum: ['Roll the dice and score more than Ginette.', ['Press Roll. Press the dice you want to keep, then roll the others. You have three rolls a turn.', 'Then write your points on a line. Each line is used once. The points it would give are shown pale.', 'Press the line, then press it again to write it.', 'From Ones to Sixes, count only the dice of that number. At 63 points you get 35 more.', 'Three or four of a kind count all the dice. Full house 25, small straight 30, large straight 40, Yum 50, chance counts all the dice.', 'Help me shows what to keep or where to write.']],
  cribbage: ['Reach 121 points before Réjean.', ['You get 6 cards. Put 2 in the crib, which is yours every other hand.', 'Each plays a card in turn, counting up to 31. King, queen and jack count 10.', 'In the play, 15 gives 2, 31 gives 2, a pair gives 2, a run gives one a card, the last card gives 1.', 'If you cannot play without passing 31, press Go.', 'Then the hands are counted with the starter card: each fifteen 2, each pair 2, a run one a card, four cards of one suit 4.', 'The game counts for you.', 'Help me raises the cards to play.']],
  bridge: ['You and Lise against Réjean and Ginette. Bid how many tricks you will take, then take them.', ['A game is 4 deals. Ace counts 4 points, king 3, queen 2, jack 1.', 'First the bidding. Press a number and a suit, then Bid. 1♠ promises 7 tricks with spades as trumps: 6 more than the number. NT is no trump.', 'Each bid must be higher than the last: clubs, diamonds, hearts, spades, NT. Three passes in a row end the bidding.', 'Press any bid to see what it means. The bids follow Standard American, five card majors, 15 to 17 no trump.', 'Then play: follow suit if you can. The highest card wins, unless somebody trumps.', 'If you or Lise won the bidding, you play both hands.', '3NT, 4♥, 4♠, 5♣ and 5♦ earn a big bonus. Together you need about 25 points.', 'Help me suggests a bid and says why, or a card. Undo takes back your last move.']],
  'dix-par-dix': ['Place the pieces to fill rows and columns.', ['You have three pieces. Tap a piece, then its place on the board. It shows there, paler.', 'Tap the same place again to put it down. Tap elsewhere to move it. You can also drag it.', 'Pieces do not turn. Place them in any order, then you get three more.', 'A full row or column disappears. Nothing else moves.', 'Each square gives 1 point. One line gives 10, two at once 30, three 60.', 'There is no clock. The game ends when none of your pieces fits. A faded piece fits nowhere for now.', 'Undo takes back your last move. Change level: Easy has fewer big pieces.']],
  'chacun-son-coin': ['Find the place of each {bete}.', ['There is one {bete} in each row, one in each column and one in each colour.', 'Two of them never touch, not even at the corner.', 'Tap a square once: an X, meaning not here. Tap again: a {bete}. A third time empties the square.', 'When you place one, small dots show the squares it rules out.', 'Look at the small colours first. There is only one answer, and you never have to guess.', 'Help me shows where to look and why. Press again and it is done for you. Use it as often as you like.', 'Change size: 6, 8 or 10 rows.']],
  'cinq-lettres': ['Guess the French word of five letters in six tries.', ['Press five letters to write a real word, then press Try it.', 'To write somewhere else in the row, press that square first.', 'Green: right letter, right place. Yellow: the letter is in the word, elsewhere. Grey: not in the word.', 'Accents do not count.', 'Help me gives a letter.', 'In Easy the first letter is given and green ones stay.']],
  'mots-croises': ['Find the French words from their clues.', ['The clue is beside the grid. Press the letters to write the word.', 'Press a square to change word. Where two words cross, press it again for the other one.', 'A right word turns green and the game moves on.', 'Next word takes you to an unfinished word. Help me gives a letter.', 'Accents do not count.', 'Easy offers only the letters of the word.']],
  'mot-a-mot': ['Make words with your letters and score more than Lise. The words are French.', ['Press one of your letters, then a square. Press a letter you have just placed to take it back.', 'To reorder your letters, press a letter, then the place where you want it. Mix shuffles them.', 'The first word crosses the star in the middle. The others must touch a word already there.', 'Your letters all go in one row or one column, and every word they make must be good.', 'The game tells you the points. When you are happy, press Play.', 'Using all 7 letters at once gives 40 points more.', 'The letter with a star stands for any letter, but is worth nothing.', 'If the game does not know your word, you can tell it that it is a real one.', 'Help me places a word for you. Undo takes back your last letter. Change letters gives you new ones, but you miss your turn.']]
});
if (fr) { for (const k in P) { RULES[k][0] = P[k][0]; RULES[k][1] = P[k][1]; } EASY.jigsaw = PJ; delete EASY.nonograms; delete EASY.minesweeper; delete EASY.blockfall; }
for (const k in RULES) { RULES[k][0] = KIT.f(RULES[k][0]); RULES[k][1] = RULES[k][1].map(KIT.f); }
return { RULES, EASY };
}

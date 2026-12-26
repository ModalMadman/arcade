/* Whose arcade this is. Everything personal is here and in the files named here; the icons and the two manifests are the only other files that differ.
   Do not change store or cache: her saved games are kept under those names. */
self.WHO = {
  id: "pat",
  call: "Pat",
  title: "Arcade",
  sign: "Arcade",
  hand: "right",
  lang: "en",
  frGames: ["crapette"],
  m: true,
  touch: "doigt",
  easy: false,
  walk: false,
  pro: true,
  by: "",
  store: "pat:",
  cache: "pat-",
  mot: true,
  shelf: ["Tes casse-têtes", "Your puzzles"],
  news: ["Choisis ton jeu.", "Choose your game."],
  icon: ["Willi", "Willi"],
  iconv: 3,
  files: ["nord.css", "willi.webp", "willi-cligne.webp"],
  // his own colours, Nord, dark and light: every game but crapette reads this sheet
  sheet: "nord.css",
  // the same for the little pictures of the front page. Hearts and diamonds stay red
  paint: { "#ffcc00": "#ebcb8b", "#d0021b": "#bf4d58", "#c4001a": "#bf4d58", "#fffdf6": "#eceff4", "#9c2f2a": "#81a1c1", "#1d5fa8": "#5e81ac", "#6fa8e8": "#81a1c1", "#0f7a45": "#7f9f66", "#2f8478": "#4c566a", "#7dbdb2": "#8fbcbb", "#ff8a7a": "#88c0d0", "#2fa35b": "#8aab70", "#6b7a78": "#6b768a", "#c08a4a": "#b9997a", "#5a3816": "#4c4038", "#2f9185": "#6fa3a2", "#2c5fa3": "#5e81ac", "#c98f12": "#a99a78", "#a3302f": "#8a7a9c", "#2c4f94": "#5a7796", "#8e1530": "#66738c" },
  // Willi is there every day
  pet: { img: ["willi.webp", "willi-cligne.webp"], shape: 1.27, always: true }
};

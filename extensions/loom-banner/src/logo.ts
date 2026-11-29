const ART_COLUMNS = 24;
const GAP_BEFORE_LABELS = 4;

export const LOGO = [
  "          ⢠⣴⣦⡀",
  "        ⢀⣴⣿⣿⣿⣿⣦⡀",
  "       ⢶⣿⣿⣿⠋⠙⣿⣿⣿⡦",
  "    ⢀⣤⡀ ⠙⢿⡿⣢⣾⣿⡿⠋ ⢀⣤⡀",
  "  ⢀⣴⣿⣿⣿⣦⡀⢠⣾⣿⡿⢋⣄⢀⣴⣿⣿⣿⣦⡀",
  "⢀⣴⣿⣿⡿⠛⢿⣿⣿⣎⠻⠋⠐⢿⣿⣷⣝⠟⠙⢿⣿⣿⣦⡀",
  "⠙⢿⣿⣿⣷⣄⣴⣝⢿⣿⣷⠄⣠⣦⡙⢿⣿⣷⣤⣾⣿⣿⡿⠋",
  "  ⠙⢿⣿⣿⡿⠋ ⠉⣡⣾⣿⡿⠁ ⠙⢿⣿⣿⡿⠋",
  "    ⠙⠋  ⣠⣾⣿⡿⢫⣾⣷⣄  ⠙⠋",
  "       ⠺⣿⣿⣿⣄⣠⣿⣿⣿⠗",
  "        ⠈⠻⣿⣿⣿⣿⠟⠁",
  "          ⠘⢿⠟⠁",
].map((line) => line.padEnd(ART_COLUMNS + GAP_BEFORE_LABELS));

export const PURPLE = "#8038E9";

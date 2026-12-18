import {
  altoMain,
  anakiwa,
  bittersweet,
  celadon,
  chardonnay,
  halfBaked,
  lightOrchid,
  lightWisteria,
  nomad,
  saharaSand,
  white,
} from "../colors";

const level = {
  path: "/community-level/778",
  size: 11,
  colorRegions: [
    ["C", "C", "C", "C", "F", "F", "F", "F", "F", "F", "F"],
    ["B", "C", "B", "G", "G", "G", "G", "F", "F", "J", "F"],
    ["B", "C", "B", "G", "E", "E", "E", "E", "J", "J", "J"],
    ["B", "C", "B", "G", "E", "G", "G", "E", "E", "J", "E"],
    ["B", "B", "B", "G", "E", "E", "G", "E", "E", "E", "E"],
    ["B", "B", "B", "G", "G", "G", "G", "E", "I", "I", "I"],
    ["B", "A", "A", "B", "E", "E", "E", "E", "I", "K", "I"],
    ["B", "A", "B", "B", "E", "E", "E", "E", "I", "I", "I"],
    ["B", "A", "A", "B", "H", "E", "H", "E", "I", "E", "E"],
    ["B", "B", "B", "B", "H", "H", "H", "E", "I", "E", "E"],
    ["B", "B", "B", "B", "H", "D", "H", "E", "E", "E", "E"],
  ],
  regionColors: {
    A: lightWisteria,
    B: chardonnay,
    C: white,
    D: celadon,
    E: altoMain,
    F: bittersweet,
    G: saharaSand,
    H: nomad,
    I: lightOrchid,
    J: halfBaked,
    K: anakiwa,
  },
  solutionsCount: 1,
  createdBy: "tylerg",
  creatorLink: "https://github.com/tylerg",
};

export default level;

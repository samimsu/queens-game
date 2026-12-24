import {
  altoMain,
  anakiwa,
  bittersweet,
  celadon,
  chardonnay,
  lightOrchid,
  lightWisteria,
  nomad,
  saharaSand,
} from "../colors";

const level = {
  path: "/community-level/782",
  size: 9,
  colorRegions: [
    ["H", "H", "E", "H", "H", "H", "H", "H", "D"],
    ["B", "H", "D", "H", "H", "I", "H", "B", "D"],
    ["E", "E", "E", "H", "B", "I", "I", "B", "B"],
    ["B", "H", "H", "B", "B", "I", "H", "B", "B"],
    ["B", "B", "B", "B", "B", "B", "B", "B", "D"],
    ["B", "B", "A", "A", "A", "G", "D", "D", "D"],
    ["B", "B", "A", "B", "C", "G", "B", "C", "C"],
    ["B", "C", "A", "C", "C", "G", "C", "C", "F"],
    ["C", "C", "C", "G", "G", "G", "C", "F", "F"],
  ],
  regionColors: {
    A: lightWisteria,
    B: chardonnay,
    C: anakiwa,
    D: celadon,
    E: altoMain,
    F: bittersweet,
    G: saharaSand,
    H: nomad,
    I: lightOrchid,
  },
  solutionsCount: 1,
  createdBy: "Ja-Nice",
  creatorLink: "https://www.linkedin.com/in/jan-hollmann-215a85315",
};

export default level;
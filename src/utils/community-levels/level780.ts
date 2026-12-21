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
} from "../colors";

const level = {
  path: "/community-level/780",
  size: 10,
  colorRegions: [
    ["H", "H", "H", "H", "H", "H", "I", "I", "I", "I"],
    ["H", "H", "H", "H", "H", "H", "I", "I", "I", "I"],
    ["H", "H", "E", "J", "J", "J", "I", "I", "I", "I"],
    ["E", "E", "E", "J", "J", "J", "J", "J", "I", "I"],
    ["E", "E", "E", "E", "A", "A", "J", "J", "J", "J"],
    ["E", "E", "A", "A", "A", "A", "J", "J", "J", "F"],
    ["D", "D", "G", "G", "G", "B", "F", "F", "F", "F"],
    ["D", "D", "G", "G", "G", "B", "F", "F", "F", "F"],
    ["D", "C", "C", "G", "G", "G", "F", "F", "F", "F"],
    ["C", "C", "C", "C", "G", "G", "G", "F", "F", "F"],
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
    J: halfBaked,
  },
  solutionsCount: 1,
  createdBy: "nathanj",
  creatorLink: "",
};

export default level;

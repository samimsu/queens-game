import {
  altoMain,
  anakiwa,
  bittersweet,
  celadon,
  chardonnay,
  lightWisteria,
  saharaSand,
} from "../colors";

const level = {
  path: "/community-level/779",
  size: 7,
  colorRegions: [
    ["A", "A", "A", "A", "E", "B", "A"],
    ["F", "F", "D", "D", "E", "A", "B"],
    ["F", "G", "D", "C", "E", "D", "B"],
    ["F", "F", "D", "D", "E", "D", "A"],
    ["G", "F", "G", "G", "E", "A", "A"],
    ["F", "F", "G", "C", "E", "F", "F"],
    ["E", "E", "E", "E", "E", "E", "E"],
  ],
  regionColors: {
    A: lightWisteria,
    B: chardonnay,
    C: anakiwa,
    D: celadon,
    E: altoMain,
    F: bittersweet,
    G: saharaSand,
  },
  solutionsCount: 1,
  createdBy: "LimonierMarchand",
  creatorLink: "",
};

export default level;

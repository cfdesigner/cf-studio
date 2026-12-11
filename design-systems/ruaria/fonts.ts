// Fontes da Ruaria. A fonte "Ruaria Skateparks" do site é um subconjunto de 1,3 KB (só a logo): não serve para títulos.
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadLexend } from "@remotion/google-fonts/Lexend";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadArchivoBlack } from "@remotion/google-fonts/ArchivoBlack";

loadOutfit("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });
loadLexend("normal", { weights: ["400", "500", "600"], subsets: ["latin"] });
loadAnton("normal", { weights: ["400"], subsets: ["latin"] });
loadArchivoBlack("normal", { weights: ["400"], subsets: ["latin"] });

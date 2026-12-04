/** Configuração para render em ProRes (sem CRF/preset do x264). Uso: npx remotion render <id> out/x.mov --config=remotion.prores.config.ts --codec=prores --prores-profile=hq --scale=2 */
import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("png");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

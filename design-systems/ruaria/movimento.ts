// Movimento Ruaria (proposta, etapa 2): seco e rápido, entrada forte e freada curta. Sem elástico, sem quique.
import { Easing } from "remotion";

export const FPS = 30;
export const curvas = {
  entrada: Easing.bezier(0.16, 1, 0.3, 1), // sai rápido e freia (expo out)
  saida: Easing.bezier(0.7, 0, 0.84, 0), // acelera para sair
  pincel: Easing.bezier(0.5, 0, 0.1, 1), // varredura vermelha
} as const;

export const duracoes = {
  letras: 14, // quadros para as letras abrirem
  pincelada: 12, // pincelada vermelha desenha
  varredura: 20, // varredura de transição (cobre e libera)
  cena: 90, // 3 s por cena no teste
} as const;

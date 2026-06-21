import { Ghost, Sparkles, Sword, Wind, Snowflake, Zap, Shield, Flame, Eye, Skull, Link } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import yukiCharUrl from '@/assets/yoki-no-kage-nbg-ezgif.com-png-to-webp-converter.webp';
import yukiBgUrl from '@/assets/background-yoki-no-kage-ezgif.com-png-to-webp-converter.webp';
import yukiPortraitUrl from '@/assets/YukinoKageClose-ezgif.com-png-to-webp-converter.webp';

import shiroganeCharUrl from '@/assets/Shirogane.webp';
import shiroganeBgUrl from '@/assets/background-shirogane.webp';
import shiroganePortraitUrl from '@/assets/ShiroganeClose.webp';

import akumaCharUrl from '@/assets/AkumaTori.webp';
import akumaBgUrl from '@/assets/BackgroundAkuma.webp';
import akumaPortraitUrl from '@/assets/AkumaToriClose.webp';

import yomiCharUrl from '@/assets/Yomi.webp';
import yomiBgUrl from '@/assets/Background-Yomi.webp';
import yomiPortraitUrl from '@/assets/YomiClose.webp';

import yukiSongUrl from '@/assets/songs/song-yuki.mp3';
import shiroganeSongUrl from '@/assets/songs/song-shirogane.mp3';
import akumaSongUrl from '@/assets/songs/song-akuma.mp3';
import yomiSongUrl from '@/assets/songs/song-yomi.mp3';

import yukiVideoUrl from '@/assets/videos/yuki.mp4';
import shiroganeVideoUrl from '@/assets/videos/shirogane.mp4';
import akumaVideoUrl from '@/assets/videos/akuma.mp4';
import yomiVideoUrl from '@/assets/videos/yomi.mp4';

export interface Skill {
  icon: LucideIcon;
  title: string;
  desc: string;
  type: string;
  key: string;
}

export interface Attribute {
  label: string;
  current: number;
  max: number;
}

export interface CharacterDef {
  id: string;
  name: string;
  nameSub: string;
  classTitle: string;
  lore: string;
  badge: string;
  charImg: string;
  bgImg: string;
  portraitImg: string;
  bgMusic?: string;
  
  // Custom theme properties for styling
  themeColor: string; // hex color for inline style shadows/borders
  themeGlowLight: string; // translucent hex color for subtle inline background glows
  accentTextColorClass: string; // Tailwind class for text colors
  accentBgClass: string; // Tailwind class for background colors
  accentBorderClass: string; // Tailwind class for borders
  accentGlowShadowClass: string; // Tailwind shadow class
  
  skills: Skill[];
  attributes: Attribute[];
  quote: string;
  videoWebM?: string;
  videoMp4?: string;
}

export const characters: CharacterDef[] = [
  {
    id: 'yuki',
    name: 'YUKI',
    nameSub: 'NO KAGE',
    classTitle: 'Ilusionista das Sombras',
    lore: 'Uma assassina treinada para ocultar sua verdadeira natureza. Sob os movimentos serenos de uma espadachim andarilha reside uma predadora temida até mesmo pelas sombras.',
    badge: 'ASSASSINA',
    charImg: yukiCharUrl,
    bgImg: yukiBgUrl,
    portraitImg: yukiPortraitUrl,
    bgMusic: yukiSongUrl,
    
    themeColor: '#C1121F',
    themeGlowLight: 'rgba(193, 18, 31, 0.04)',
    accentTextColorClass: 'text-lantern-red',
    accentBgClass: 'bg-lantern-red',
    accentBorderClass: 'border-lantern-red',
    accentGlowShadowClass: 'shadow-[0_0_15px_rgba(193,18,31,0.5)]',
    
    skills: [
      { icon: Wind, title: "Passo Fantasma", desc: "Desaparece brevemente e reaparece instantaneamente atrás do seu alvo.", type: "Habilidade 01", key: "Q" },
      { icon: Sword, title: "Lótus Carmesim", desc: "Um corte amplo e devastador que sangra inimigos atingidos por seu trajeto.", type: "Habilidade 02", key: "E" },
      { icon: Ghost, title: "Véu de Sombra", desc: "Move-se de forma invisível e indetectável ao evitar a luz direta.", type: "Passiva", key: "C" },
      { icon: Sparkles, title: "Dança do Eclipse", desc: "Dispara uma sequência veloz de golpes rápidos das sombras, eliminando alvos com pouca vida.", type: "Suprema", key: "X" }
    ],
    attributes: [
      { label: "Mobilidade", current: 8, max: 10 },
      { label: "Dano", current: 9, max: 10 },
      { label: "Defesa", current: 3, max: 10 },
      { label: "Controle", current: 6, max: 10 },
      { label: "Furtividade", current: 10, max: 10 }
    ],
    quote: "As sombras sabem quem deve cair.",
    videoMp4: yukiVideoUrl
  },
  {
    id: 'shirogane',
    name: 'SHIROGANE',
    nameSub: '',
    classTitle: 'Ronin Amaldiçoado',
    lore: 'Único sobrevivente da queda de um templo de guerra — falhou em proteger seu senhor, e a neve que cobriu as ruínas nunca mais derreteu. A maldição congelou seu corpo, mas sua alma carrega o peso de décadas vagando sozinho.',
    badge: 'RONIN',
    charImg: shiroganeCharUrl,
    bgImg: shiroganeBgUrl,
    portraitImg: shiroganePortraitUrl,
    bgMusic: shiroganeSongUrl,
    
    themeColor: '#8fd1ff',
    themeGlowLight: 'rgba(143, 209, 255, 0.03)',
    accentTextColorClass: 'text-sky-400',
    accentBgClass: 'bg-sky-400',
    accentBorderClass: 'border-sky-400',
    accentGlowShadowClass: 'shadow-[0_0_15px_rgba(143,209,255,0.5)]',
    
    skills: [
      { icon: Zap, title: "Investida do Aço Partido", desc: "Shirogane avança sobre o inimigo e crava o fragmento da lâmina, liberando uma explosão de gelo stala-chão ao redor. Acompanhado pelo eco metálico dolorido da queda do templo.", type: "Habilidade 01", key: "Q" },
      { icon: Snowflake, title: "Lâminas Esquecidas", desc: "Convoca fragmentos de espadas enterradas na neve em linha do solo, perfurando e retardando inimigos atingidos. Pune grupos de inimigos agrupados.", type: "Habilidade 02", key: "E" },
      { icon: Shield, title: "Eco da Lâmina Partida", desc: "Cada golpe acumula rachaduras prateadas brilhantes de gelo no inimigo. No 3º acúmulo, o inimigo estilhaça sofrendo dano bônus curto, atordoando-o e curando Shirogane.", type: "Passiva", key: "C" },
      { icon: Sword, title: "Hyōren (Lótus de Gelo)", desc: "O fragmento em seu peito desperta. Por 12s-15s, funde as metades da lâmina num Nodachi gigante de gelo prateado, reinicia recargas de Investida e duplica os espinhos.", type: "Suprema", key: "X" }
    ],
    attributes: [
      { label: "Mobilidade", current: 3, max: 10 },
      { label: "Dano", current: 8, max: 10 },
      { label: "Defesa", current: 9, max: 10 },
      { label: "Controle", current: 9, max: 10 },
      { label: "Furtividade", current: 2, max: 10 }
    ],
    quote: "Toda lâmina quebrada ainda corta.",
    videoMp4: shiroganeVideoUrl
  },
  {
    id: 'akuma',
    name: 'AKUMA',
    nameSub: 'TORI',
    classTitle: 'Caçador Ancestral',
    lore: 'Último guardião de uma tribo apagada por uma guerra espiritual. Ele não sobreviveu por sorte — sobreviveu porque os espíritos da tribo escolheram habitá-lo. Alterna dinamicamente entre o arco espiritual Kawarake e a machadinha de obsidiana Tsurugi-Ha conforme o combate exige.',
    badge: 'CAÇADOR',
    charImg: akumaCharUrl,
    bgImg: akumaBgUrl,
    portraitImg: akumaPortraitUrl,
    bgMusic: akumaSongUrl,
    
    themeColor: '#00cc44',
    themeGlowLight: 'rgba(0, 204, 68, 0.04)',
    accentTextColorClass: 'text-emerald-400',
    accentBgClass: 'bg-emerald-500',
    accentBorderClass: 'border-emerald-500',
    accentGlowShadowClass: 'shadow-[0_0_15px_rgba(0,204,68,0.5)]',
    
    skills: [
      { icon: Flame, title: "Voo do Corvo", desc: "Modo Caçador: dispara uma flecha espiritual verde que explode em chamas ancestrais. Modo Espírito: avança em um dash rápido realizando um corte horizontal de energia verde de sangramento por 3s.", type: "Habilidade 01", key: "Q" },
      { icon: Sparkles, title: "Cinzas dos Ancestrais", desc: "Lança poeira do além em cone que cega e desacelera oponentes. Flechas do arco disparadas através dela causam +40% de dano; cortes corporais atordoam com as cinzas.", type: "Habilidade 02", key: "E" },
      { icon: Eye, title: "Dois Mundos", desc: "Passiva espiritual: de longe, empunha o Arco Kawarake (Modo Caçador) com bônus de rastreamento. Ao se aproximar, os espíritos sacam a Machadinha Tsurugi-Ha (Modo Espírito) para mais DPS.", type: "Passiva", key: "C" },
      { icon: Skull, title: "Despertar do Corvo Demônio", desc: "Ultimate selvagem (18s): assume asas gigantes de corvo translúcido. Mantém escudo de penas protetoras orbitando, altera suas armas livremente e aprimora todas as suas habilidades básicas.", type: "Suprema", key: "X" }
    ],
    attributes: [
      { label: "Mobilidade", current: 5, max: 10 },
      { label: "Dano", current: 9, max: 10 },
      { label: "Defesa", current: 4, max: 10 },
      { label: "Controle", current: 7, max: 10 },
      { label: "Furtividade", current: 3, max: 10 }
    ],
    quote: "Você não está lutando comigo. Está lutando com todos que vieram antes.",
    videoMp4: akumaVideoUrl
  },
  {
    id: 'yomi',
    name: 'YOMI',
    nameSub: '',
    classTitle: 'Necromante Ancestral',
    lore: 'Uma entidade antiga de era anterior às civilizações registrada, cuja mera existência ameaçava o equilíbrio do mundo. Aprisionada em um selo por milênios pelas nações unidas, Yomi hoje habita uma frágil boneca de porcelana e controla espectralmente o corpo do poderoso necromante que ousou tentar escravizá-la.',
    badge: 'ENTIDADE',
    charImg: yomiCharUrl,
    bgImg: yomiBgUrl,
    portraitImg: yomiPortraitUrl,
    bgMusic: yomiSongUrl,
    
    themeColor: '#9d4edd',
    themeGlowLight: 'rgba(157, 78, 221, 0.05)',
    accentTextColorClass: 'text-purple-400',
    accentBgClass: 'bg-purple-600',
    accentBorderClass: 'border-purple-600',
    accentGlowShadowClass: 'shadow-[0_0_15px_rgba(157,78,221,0.5)]',
    
    skills: [
      { icon: Link, title: "Marionete de Carne", desc: "O corpo do necromante avança brandindo seu próprio cajado ritualístico, desferindo um golpe pesado em arco. Ele absorve impactos enquanto Yomi controla tudo por fios espectrais.", type: "Habilidade 01", key: "Q" },
      { icon: Zap, title: "Fissura", desc: "Um denso feixe de energia espectral roxa vaza das rachaduras do corpo de porcelana de Yomi, perfurando o alvo à distância e ignorando a posição do fantoche.", type: "Habilidade 02", key: "E" },
      { icon: Ghost, title: "Boneco Largado", desc: "Ao receber dano crítico, seu fantoche desaba no chão. Yomi se desprende e passa a agir sozinha com alta mobilidade flutuante e fragilidade até remontá-lo.", type: "Passiva", key: "C" },
      { icon: Skull, title: "O Fim do Disfarce", desc: "As amarras se rompem e o controle se torna total. Cada ataque físico do necromante causa dano misto avassalador, enquanto as fissuras de sua boneca se expandem intensamente.", type: "Suprema", key: "X" }
    ],
    attributes: [
      { label: "Mobilidade", current: 3, max: 10 },
      { label: "Dano", current: 9, max: 10 },
      { label: "Defesa", current: 8, max: 10 },
      { label: "Controle", current: 6, max: 10 },
      { label: "Furtividade", current: 1, max: 10 }
    ],
    quote: "Vocês me prenderam uma vez. Não cometam o mesmo erro pensando que pode se repetir.",
    videoMp4: yomiVideoUrl
  }
];

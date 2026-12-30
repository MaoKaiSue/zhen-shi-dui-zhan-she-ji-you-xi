// Weapon catalogue shared by server (hit resolution) and client (picker UI).
// Three classes, five models each, modelled on classic Counter-Strike guns.
// damage: HP per body hit (100 HP total; a headshot is always lethal).
// intervalMs: minimum time between shots. rangeM: max effective distance.
// coneDeg: aim tolerance for a body hit; headConeDeg: precision needed for a headshot.

export type WeaponClass = "pistol" | "rifle" | "mg";

export interface Weapon {
  id: string;
  name: string;
  cls: WeaponClass;
  damage: number;
  intervalMs: number;
  rangeM: number;
  coneDeg: number;
  headConeDeg: number;
  desc: string;
}

export const WEAPON_CLASSES: { id: WeaponClass; label: string; hint: string }[] = [
  { id: "pistol", label: "短槍", hint: "輕快靈活，近距離連射" },
  { id: "rifle", label: "步槍", hint: "傷害與射程均衡" },
  { id: "mg", label: "機槍", hint: "壓制火力，射速最快" },
];

export const WEAPONS: Weapon[] = [
  // 短槍 Pistols
  { id: "glock18", name: "Glock-18", cls: "pistol", damage: 16, intervalMs: 180, rangeM: 35, coneDeg: 7, headConeDeg: 1.6, desc: "射速快、好上手" },
  { id: "usps", name: "USP-S", cls: "pistol", damage: 22, intervalMs: 260, rangeM: 40, coneDeg: 6, headConeDeg: 1.5, desc: "精準穩定" },
  { id: "p250", name: "P250", cls: "pistol", damage: 26, intervalMs: 300, rangeM: 38, coneDeg: 6, headConeDeg: 1.5, desc: "便宜又夠力" },
  { id: "fiveseven", name: "Five-SeveN", cls: "pistol", damage: 24, intervalMs: 220, rangeM: 42, coneDeg: 5.5, headConeDeg: 1.4, desc: "穿透力強" },
  { id: "deagle", name: "Desert Eagle", cls: "pistol", damage: 53, intervalMs: 550, rangeM: 50, coneDeg: 4.5, headConeDeg: 1.2, desc: "沙鷹一發入魂" },
  // 步槍 Rifles
  { id: "galil", name: "Galil AR", cls: "rifle", damage: 24, intervalMs: 150, rangeM: 60, coneDeg: 5.5, headConeDeg: 1.3, desc: "連射穩健" },
  { id: "famas", name: "FAMAS", cls: "rifle", damage: 26, intervalMs: 140, rangeM: 62, coneDeg: 5.5, headConeDeg: 1.3, desc: "三連發節奏" },
  { id: "ak47", name: "AK-47", cls: "rifle", damage: 36, intervalMs: 160, rangeM: 70, coneDeg: 5, headConeDeg: 1.2, desc: "經典高傷害" },
  { id: "m4a1", name: "M4A1-S", cls: "rifle", damage: 33, intervalMs: 145, rangeM: 70, coneDeg: 4.5, headConeDeg: 1.1, desc: "精準低後座" },
  { id: "awp", name: "AWP", cls: "rifle", damage: 90, intervalMs: 1500, rangeM: 120, coneDeg: 2.5, headConeDeg: 0.8, desc: "狙擊重砲，一擊瀕死" },
  // 機槍 Machine guns
  { id: "m249", name: "M249", cls: "mg", damage: 18, intervalMs: 110, rangeM: 55, coneDeg: 7, headConeDeg: 1.8, desc: "CS 經典機槍" },
  { id: "negev", name: "Negev", cls: "mg", damage: 16, intervalMs: 90, rangeM: 50, coneDeg: 8, headConeDeg: 2.0, desc: "射速之王，火力壓制" },
  { id: "rpk", name: "RPK-74", cls: "mg", damage: 21, intervalMs: 130, rangeM: 65, coneDeg: 6, headConeDeg: 1.5, desc: "輕機槍，機動性佳" },
  { id: "pkm", name: "PKM", cls: "mg", damage: 26, intervalMs: 150, rangeM: 75, coneDeg: 5.5, headConeDeg: 1.4, desc: "通用機槍，火力兇猛" },
  { id: "mg42", name: "MG42", cls: "mg", damage: 20, intervalMs: 80, rangeM: 60, coneDeg: 8.5, headConeDeg: 2.0, desc: "電鋸之聲，彈雨傾瀉" },
];

export function weaponById(id: string): Weapon {
  return WEAPONS.find((w) => w.id === id) ?? WEAPONS[0]!;
}

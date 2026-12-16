import { getImage } from "astro:assets";

// My Genshin Impact profile, read from Enka.Network at build time.
// Enka sends no CORS headers, so the browser can't call it; the page shows the data as of the last build.
const UID = "850564357";
const ENKA = "https://enka.network";
const STORE = "https://raw.githubusercontent.com/EnkaNetwork/API-docs/master/store/gi";
// Enka's store lags new releases by weeks; Yatta lists a character on release day.
const YATTA = "https://gi.yatta.moe/api/v2/en/avatar";
export const ENKA_PROFILE_URL = `${ENKA}/u/${UID}`;

// I collect Archons, by their playable names (the Tsaritsa plays as Anastasya). One who isn't in my showcase gets an empty seat.
const ARCHONS = ["Venti", "Zhongli", "Raiden Shogun", "Nahida", "Furina", "Mavuika", "Anastasya"];

const ELEMENTS: Record<string, string> = {
  Wind: "Anemo",
  Rock: "Geo",
  Electric: "Electro",
  Grass: "Dendro",
  Water: "Hydro",
  Fire: "Pyro",
  Ice: "Cryo",
};

export type GenshinCharacter = { name: string; level: number; element: string; icon: string };
export type ArchonSeat = { name: string; character?: GenshinCharacter };

export type GenshinProfile = {
  uid: string;
  nickname: string;
  signature: string;
  adventureRank: number;
  worldLevel: number;
  achievements: number;
  abyss?: string;
  abyssStars?: number;
  theaterAct?: number;
  namecard?: string;
  archons: ArchonSeat[];
  /** Showcased characters who aren't Archons. */
  others: GenshinCharacter[];
};

type EnkaPlayer = {
  nickname: string;
  signature?: string;
  level: number;
  worldLevel: number;
  finishAchievementNum: number;
  towerFloorIndex?: number;
  towerLevelIndex?: number;
  towerStarIndex?: number;
  theaterActIndex?: number;
  nameCardId: number;
  showAvatarInfoList?: { avatarId: number; level: number }[];
};
type StoreAvatar = { Element: string; NameTextMapHash: number; SideIconName: string };
type Avatar = { name: string; element: string; iconPath: string };

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { headers: { "User-Agent": "deve.sh-build" } });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.json() as Promise<T>;
}

// Enka's portraits are 256px PNGs of up to 100 KB; the site draws them at 64px or less.
async function portrait(iconPath: string) {
  const image = await getImage({ src: ENKA + iconPath, width: 128, height: 128, format: "webp", quality: 80 });
  return image.src;
}

/** A character Enka's store doesn't list yet, or undefined if Yatta doesn't know them either. */
async function newcomer(avatarId: number): Promise<Avatar | undefined> {
  try {
    const { data } = await getJson<{ data: { name: string; element: string; icon: string } }>(`${YATTA}/${avatarId}`);
    // Enka already hosts new portraits under the same name Yatta uses.
    return { name: data.name, element: data.element, iconPath: `/ui/${data.icon}.png` };
  } catch {
    return undefined;
  }
}

async function load(): Promise<GenshinProfile> {
  const [{ playerInfo: p }, avatars, locs, namecards] = await Promise.all([
    getJson<{ playerInfo: EnkaPlayer }>(`${ENKA}/api/uid/${UID}/?info`),
    getJson<Record<string, StoreAvatar>>(`${STORE}/avatars.json`),
    getJson<{ en: Record<string, string> }>(`${STORE}/locs.json`),
    getJson<Record<string, { Icon: string }>>(`${STORE}/namecards.json`),
  ]);

  const showcase = (
    await Promise.all(
      (p.showAvatarInfoList ?? []).map(async ({ avatarId, level }): Promise<GenshinCharacter[]> => {
        const stored = avatars[String(avatarId)];
        const avatar =
          stored === undefined
            ? await newcomer(avatarId)
            : {
                name: locs.en[String(stored.NameTextMapHash)] ?? "Unknown",
                element: stored.Element,
                // The front-facing portrait sits beside the side icon: UI_AvatarIcon_Side_X → UI_AvatarIcon_X.
                iconPath: stored.SideIconName.replace("_Side_", "_"),
              };
        if (avatar === undefined) return [];
        const icon = await portrait(avatar.iconPath);
        return [{ name: avatar.name, level, element: ELEMENTS[avatar.element] ?? avatar.element, icon }];
      })
    )
  ).flat();
  const namecard = namecards[String(p.nameCardId)];

  return {
    uid: UID,
    nickname: p.nickname,
    signature: p.signature ?? "",
    adventureRank: p.level,
    worldLevel: p.worldLevel,
    achievements: p.finishAchievementNum,
    abyss: p.towerFloorIndex === undefined ? undefined : `${p.towerFloorIndex}-${p.towerLevelIndex}`,
    abyssStars: p.towerStarIndex,
    theaterAct: p.theaterActIndex,
    namecard: namecard === undefined ? undefined : ENKA + namecard.Icon,
    archons: ARCHONS.map(name => ({ name, character: showcase.find(c => c.name === name) })),
    others: showcase.filter(c => !ARCHONS.includes(c.name)),
  };
}

let profile: Promise<GenshinProfile | undefined> | undefined;

/** Fetched once per build. Resolves to undefined when Enka is unreachable, so a deploy never fails on it. */
export function getGenshinProfile(): Promise<GenshinProfile | undefined> {
  profile ??= load().catch((err: Error) => {
    console.warn(`Genshin profile unavailable: ${err.message}`);
    return undefined;
  });
  return profile;
}

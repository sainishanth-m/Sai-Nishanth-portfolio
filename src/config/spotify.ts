export type FavoriteTrack = {
  title: string;
  artist: string;
  album: string;
  albumArt: string;
  songUrl: string;
  audioSrc: string;
};

export const favoriteTracks: FavoriteTrack[] = [
  {
    title: "Apocalypse",
    artist: "Cigarettes After Sex",
    album: "Cigarettes After Sex",
    albumArt: "/assets/apocalypse-cover.jpg",
    songUrl: "https://open.spotify.com/track/1oAwsWBovWRIp7qLMGPIet",
    audioSrc: "/assets/apocalypse.mp3",
  },
  {
    title: "Paper Planes",
    artist: "M.I.A.",
    album: "Kala",
    albumArt: "/assets/apocalypse-cover.jpg",
    songUrl: "https://open.spotify.com/track/1ixbwbeBi5tyNeW753rE2H",
    audioSrc:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/50/04/57/50045746-8a47-7f5f-d0a0-e786775098a5/mzaf_10689481083803122370.plus.aac.p.m4a",
  },
  {
    title: "Stayin' Alive",
    artist: "Bee Gees",
    album: "Saturday Night Fever",
    albumArt: "/assets/apocalypse-cover.jpg",
    songUrl: "https://open.spotify.com/track/5ubvP9oKmxLUVq506fgLhk",
    audioSrc:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3f/26/77/3f2677d0-8077-c16a-7eea-7795fa614e0f/mzaf_14501202821130740263.plus.aac.p.m4a",
  },
];

export const lastPlayedTrack = favoriteTracks[0];

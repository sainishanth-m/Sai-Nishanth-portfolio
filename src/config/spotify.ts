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
    title: "End of Beginning",
    artist: "Djo",
    album: "DECIDE",
    albumArt: "/assets/apocalypse-cover.jpg",
    songUrl: "https://open.spotify.com/track/3qhlB30KknSejmIvZZLjOD",
    audioSrc: "/assets/End%20of%20Beginning.mp3",
  },
  {
    title: "Paper Planes",
    artist: "M.I.A.",
    album: "Kala",
    albumArt: "/assets/apocalypse-cover.jpg",
    songUrl: "https://open.spotify.com/track/1ixbwbeBi5tyNeW753rE2H",
    audioSrc: "/assets/Paper%20Planes.mp3",
  },
];

export const lastPlayedTrack = favoriteTracks[0];

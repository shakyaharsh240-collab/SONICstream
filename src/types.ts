export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  duration: string;
  audioUrl: string;
  color: string;
}

export interface Playlist {
  id: string;
  name: string;
  tracks: Track[];
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

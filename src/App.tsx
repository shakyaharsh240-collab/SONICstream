import React, { useState, useRef, useEffect } from 'react';
import { 
  Home, 
  Search, 
  Library, 
  PlusSquare, 
  Heart, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Repeat, 
  Shuffle, 
  Volume2, 
  Maximize2,
  ListMusic,
  MoreHorizontal,
  Clock3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_TRACKS, PLAYLISTS } from './data';
import { Track } from './types';

export default function App() {
  const [currentTrack, setCurrentTrack] = useState<Track>(MOCK_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [searchQuery, setSearchQuery] = useState('');
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrack]);

  const handleTrackSelect = (track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const filteredTracks = MOCK_TRACKS.filter(track => 
    track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-black text-zinc-400 overflow-hidden font-sans">
      <audio 
        ref={audioRef} 
        src={currentTrack.audioUrl} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Sidebar */}
      <aside className="w-64 bg-black flex flex-col border-r border-white/5">
        <div className="p-6">
          <div className="flex items-center gap-2 text-white mb-8">
            <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
              <Play className="w-4 h-4 text-black fill-current" />
            </div>
            <span className="font-bold text-xl tracking-tight">SonicStream</span>
          </div>

          <nav className="space-y-4">
            <NavItem icon={<Home className="w-5 h-5" />} label="Home" active />
            <NavItem icon={<Search className="w-5 h-5" />} label="Search" />
            <NavItem icon={<Library className="w-5 h-5" />} label="Your Library" />
          </nav>

          <div className="mt-10 space-y-4">
            <NavItem icon={<PlusSquare className="w-5 h-5" />} label="Create Playlist" />
            <NavItem icon={<Heart className="w-5 h-5" />} label="Liked Songs" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-24 scrollbar-hide">
          <div className="h-px bg-white/10 mb-4" />
          <ul className="space-y-2">
            {PLAYLISTS.map((playlist) => (
              <li key={playlist} className="text-sm hover:text-white cursor-pointer transition-colors truncate">
                {playlist}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Background Gradient */}
        <div 
          className="absolute inset-0 bg-gradient-to-b from-emerald-900/20 to-black pointer-events-none transition-colors duration-1000"
          style={{ backgroundImage: `linear-gradient(to bottom, ${currentTrack.color}22, #000)` }}
        />

        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input 
                type="text" 
                placeholder="Search for artists, songs, or podcasts"
                className="w-full bg-white/10 border-none rounded-full py-2 pl-10 pr-4 text-sm text-white focus:ring-2 focus:ring-emerald-500/50 transition-all outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-semibold text-white hover:scale-105 transition-transform">Upgrade</button>
            <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center">
              <span className="text-xs font-bold text-white">HS</span>
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto px-8 pb-32 z-10 scrollbar-hide">
          <section className="mt-4">
            <h2 className="text-2xl font-bold text-white mb-6">Good evening</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MOCK_TRACKS.slice(0, 6).map((track) => (
                <div 
                  key={track.id}
                  onClick={() => handleTrackSelect(track)}
                  className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 rounded-md overflow-hidden transition-all cursor-pointer relative"
                >
                  <img src={track.coverUrl} alt={track.title} className="w-20 h-20 object-cover" referrerPolicy="no-referrer" />
                  <span className="font-bold text-white truncate pr-12">{track.title}</span>
                  <button className="absolute right-4 w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    <Play className="w-6 h-6 text-black fill-current" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Made For You</h2>
              <button className="text-sm font-bold hover:underline">Show all</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {filteredTracks.map((track) => (
                <div 
                  key={track.id}
                  onClick={() => handleTrackSelect(track)}
                  className="group bg-zinc-900/40 hover:bg-zinc-800/60 p-4 rounded-xl transition-all cursor-pointer"
                >
                  <div className="relative aspect-square mb-4 shadow-2xl">
                    <img 
                      src={track.coverUrl} 
                      alt={track.title} 
                      className="w-full h-full object-cover rounded-lg"
                      referrerPolicy="no-referrer"
                    />
                    <button className="absolute right-2 bottom-2 w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                      <Play className="w-6 h-6 text-black fill-current" />
                    </button>
                  </div>
                  <h3 className="font-bold text-white truncate mb-1">{track.title}</h3>
                  <p className="text-sm text-zinc-400 truncate">{track.artist}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Player Bar */}
      <footer className="fixed bottom-0 left-0 right-0 h-24 bg-black border-t border-white/5 px-4 flex items-center justify-between z-50">
        {/* Current Track Info */}
        <div className="flex items-center gap-4 w-[30%]">
          <AnimatePresence mode="wait">
            <motion.img 
              key={currentTrack.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              src={currentTrack.coverUrl} 
              alt={currentTrack.title} 
              className="w-14 h-14 rounded shadow-lg"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className="overflow-hidden">
            <h4 className="text-sm font-semibold text-white truncate">{currentTrack.title}</h4>
            <p className="text-xs text-zinc-400 truncate">{currentTrack.artist}</p>
          </div>
          <button className="text-zinc-400 hover:text-white transition-colors ml-2">
            <Heart className="w-4 h-4" />
          </button>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center gap-2 flex-1 max-w-2xl">
          <div className="flex items-center gap-6">
            <button className="text-zinc-400 hover:text-emerald-500 transition-colors">
              <Shuffle className="w-4 h-4" />
            </button>
            <button className="text-zinc-400 hover:text-white transition-colors">
              <SkipBack className="w-5 h-5 fill-current" />
            </button>
            <button 
              onClick={togglePlay}
              className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-black fill-current" />
              ) : (
                <Play className="w-5 h-5 text-black fill-current ml-0.5" />
              )}
            </button>
            <button className="text-zinc-400 hover:text-white transition-colors">
              <SkipForward className="w-5 h-5 fill-current" />
            </button>
            <button className="text-zinc-400 hover:text-emerald-500 transition-colors">
              <Repeat className="w-4 h-4" />
            </button>
          </div>
          <div className="w-full flex items-center gap-2">
            <span className="text-[10px] text-zinc-500 w-8 text-right">0:00</span>
            <div className="flex-1 h-1 bg-zinc-800 rounded-full group cursor-pointer relative">
              <div 
                className="absolute top-0 left-0 h-full bg-white group-hover:bg-emerald-500 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[10px] text-zinc-500 w-8">{currentTrack.duration}</span>
          </div>
        </div>

        {/* Volume & Extra Controls */}
        <div className="flex items-center justify-end gap-3 w-[30%]">
          <button className="text-zinc-400 hover:text-white transition-colors">
            <ListMusic className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 w-32">
            <Volume2 className="w-4 h-4 text-zinc-400" />
            <div className="flex-1 h-1 bg-zinc-800 rounded-full group cursor-pointer relative">
              <div 
                className="absolute top-0 left-0 h-full bg-white group-hover:bg-emerald-500 rounded-full"
                style={{ width: `${volume * 100}%` }}
              />
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.01" 
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
          </div>
          <button className="text-zinc-400 hover:text-white transition-colors">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-4 cursor-pointer transition-colors group ${active ? 'text-white' : 'text-zinc-400 hover:text-white'}`}>
      {icon}
      <span className="font-bold text-sm">{label}</span>
    </div>
  );
}

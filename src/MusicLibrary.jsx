import React, { useMemo, useState } from "react";
import { SAMPLE_SONGS } from "./lib/sampleSongs";
import SongList from "./components/SongList";

export default function MusicLibrary({ role }) {
  const [songs, setSongs] = useState(SAMPLE_SONGS);
  const [q, setQ] = useState("");
  const [sortBy, setSortBy] = useState("title");
  const [groupBy, setGroupBy] = useState("none");
  const [newSong, setNewSong] = useState({
    title: "",
    artist: "",
    album: "",
    duration: 180,
  });

  const filtered = useMemo(() => {
    const low = q.toLowerCase();
    return songs.filter(
      (s) =>
        s.title.toLowerCase().includes(low) ||
        s.artist.toLowerCase().includes(low) ||
        s.album.toLowerCase().includes(low)
    );
  }, [songs, q]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) =>
      a[sortBy].toString().localeCompare(b[sortBy].toString())
    );
  }, [filtered, sortBy]);

  const grouped = useMemo(() => {
    if (groupBy === "none") return { __ungrouped: sorted };
    return sorted.reduce((acc, s) => {
      const key = s[groupBy];
      if (!acc[key]) acc[key] = [];
      acc[key].push(s);
      return acc;
    }, {});
  }, [sorted, groupBy]);

  const handleAdd = () => {
    if (!newSong.title) return;
    const next = { ...newSong, id: Date.now() };
    setSongs((prev) => [next, ...prev]);
    setNewSong({ title: "", artist: "", album: "", duration: 180 });
  };

  const handleDelete = (id) =>
    setSongs((prev) => prev.filter((s) => s.id !== id));

  const isAdmin = role === "admin";

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-black">
      {/* Search & Controls */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:gap-4">
        <input
          placeholder="Search title, artist, album..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="flex-1 p-3 rounded-lg border border-gray-700 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="ml-0 md:ml-2 mt-2 md:mt-0 p-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
        >
          <option value="title">Title</option>
          <option value="artist">Artist</option>
          <option value="album">Album</option>
        </select>
        <select
          value={groupBy}
          onChange={(e) => setGroupBy(e.target.value)}
          className="ml-0 md:ml-2 mt-2 md:mt-0 p-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
        >
          <option value="none">No Group</option>
          <option value="album">Group by Album</option>
          <option value="artist">Group by Artist</option>
        </select>
      </div>

      {/* Admin Add Song Panel */}
      {isAdmin && (
        <div className="mb-6 p-5 rounded-xl bg-gray-800 border border-gray-700 shadow-md">
          <div className="font-semibold mb-4 text-green-400 text-lg">
            Add a Song (Admin)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <input
              placeholder="Title"
              value={newSong.title}
              onChange={(e) =>
                setNewSong((s) => ({ ...s, title: e.target.value }))
              }
              className="p-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-green-500"
            />
            <input
              placeholder="Artist"
              value={newSong.artist}
              onChange={(e) =>
                setNewSong((s) => ({ ...s, artist: e.target.value }))
              }
              className="p-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-green-500"
            />
            <input
              placeholder="Album"
              value={newSong.album}
              onChange={(e) =>
                setNewSong((s) => ({ ...s, album: e.target.value }))
              }
              className="p-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-green-500"
            />
            <div className="flex gap-2">
              <input
                type="number"
                min="30"
                value={newSong.duration}
                onChange={(e) =>
                  setNewSong((s) => ({
                    ...s,
                    duration: Number(e.target.value),
                  }))
                }
                className="p-2 rounded-lg bg-gray-700 border border-gray-600 text-white flex-1 focus:ring-2 focus:ring-green-500"
              />
              <button
                onClick={handleAdd}
                className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg font-semibold transition-colors shadow-md"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Song List */}
      <div>
        {groupBy === "none" ? (
          <SongList
            songs={grouped.__ungrouped}
            onDelete={isAdmin ? handleDelete : null}
          />
        ) : (
          Object.keys(grouped).map((g) => (
            <div key={g} className="mb-8">
              <h3 className="text-xl font-semibold text-green-400 mb-4">{g}</h3>
              <SongList
                songs={grouped[g]}
                onDelete={isAdmin ? handleDelete : null}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

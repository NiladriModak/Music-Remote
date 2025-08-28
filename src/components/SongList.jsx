import React from "react";

export default function SongList({ songs, onDelete }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {songs.map((s) => (
        <div
          key={s.id}
          className="bg-gray-800 text-white rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden"
        >
          <div className="h-48 w-full bg-gray-700 flex items-center justify-center text-gray-400 text-4xl">
            🎵
          </div>

          <div className="p-4 flex flex-col gap-1">
            <h3 className="text-lg font-bold truncate">{s.title}</h3>
            <p className="text-sm text-gray-300 truncate">{s.artist}</p>
            <p className="text-sm text-gray-400 truncate">{s.album}</p>
          </div>

          <div className="px-4 pb-4 flex justify-between items-center">
            <span className="text-sm text-gray-300 font-medium">
              {Math.floor(s.duration / 60)}:
              {String(s.duration % 60).padStart(2, "0")}
            </span>
            {onDelete && (
              <button
                onClick={() => onDelete(s.id)}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-full font-semibold text-sm transition-colors"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

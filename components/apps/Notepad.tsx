import React, { useState } from 'react';

export const Notepad: React.FC = () => {
  const [content, setContent] = useState('');

  return (
    <div className="flex flex-col h-full w-full bg-white">
      <div className="flex items-center gap-4 px-2 py-1 border-b border-slate-100 text-xs text-slate-600">
        <span className="hover:bg-slate-100 px-2 py-1 rounded cursor-pointer">File</span>
        <span className="hover:bg-slate-100 px-2 py-1 rounded cursor-pointer">Edit</span>
        <span className="hover:bg-slate-100 px-2 py-1 rounded cursor-pointer">View</span>
      </div>
      <textarea
        className="flex-1 w-full h-full p-4 resize-none focus:outline-none font-mono text-sm text-slate-800"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type something..."
      />
      <div className="h-6 bg-slate-50 border-t border-slate-200 flex items-center px-4 text-[10px] text-slate-500 justify-end">
         UTF-8
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Globe } from 'lucide-react';

export const EdgeBrowser: React.FC = () => {
  const [url, setUrl] = useState('https://www.google.com/webhp?igu=1');
  const [inputUrl, setInputUrl] = useState('google.com');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let target = inputUrl;
    if (!target.startsWith('http')) {
        target = 'https://' + target;
    }
    // Allow embedding for demo purposes by using some permissible URLs or just reflect the state.
    // Note: many sites block iframes.
    if(target.includes('google')) {
        setUrl('https://www.google.com/webhp?igu=1'); 
    } else if (target.includes('bing')) {
        setUrl('https://www.bing.com');
    } else {
        setUrl(target);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Browser Toolbar */}
      <div className="h-10 flex items-center gap-2 px-2 bg-white border-b border-slate-200">
        <button className="p-1 hover:bg-slate-100 rounded-full text-slate-600"><ArrowLeft size={16} /></button>
        <button className="p-1 hover:bg-slate-100 rounded-full text-slate-600"><ArrowRight size={16} /></button>
        <button className="p-1 hover:bg-slate-100 rounded-full text-slate-600"><RotateCw size={16} /></button>
        
        <form onSubmit={handleSubmit} className="flex-1 ml-2">
            <div className="relative w-full">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Globe size={14} />
                </div>
                <input 
                    type="text" 
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                    className="w-full bg-slate-100 rounded-full py-1.5 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 hover:bg-slate-200/50 transition-colors"
                />
            </div>
        </form>
      </div>
      
      {/* Content */}
      <div className="flex-1 relative">
         <iframe 
            src={url} 
            className="w-full h-full border-none bg-white" 
            title="Browser"
            sandbox="allow-scripts allow-same-origin allow-forms"
         />
      </div>
    </div>
  );
};

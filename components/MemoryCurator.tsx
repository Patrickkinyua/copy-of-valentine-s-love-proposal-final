
import React, { useState, useRef } from 'react';
/* Added Copy to imports from lucide-react */
import { Camera, Upload, Sparkles, ArrowLeft, Loader2, Image as ImageIcon, Heart, Copy } from 'lucide-react';
import { curateMemory } from '../services/geminiService';

interface MemoryCuratorProps {
  onBack: () => void;
}

const MemoryCurator: React.FC<MemoryCuratorProps> = ({ onBack }) => {
  const [image, setImage] = useState<string | null>(null);
  const [context, setContext] = useState('');
  const [curation, setCuration] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setCuration('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCurate = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const result = await curateMemory(image, context);
      setCuration(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 animate-fadeIn">
      <button onClick={onBack} className="flex items-center text-rose-400 mb-8 hover:text-rose-300">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Love Hub
      </button>

      <div className="text-center mb-12">
        <h2 className="text-5xl font-elegant font-bold text-white mb-4">Memory Curator</h2>
        <p className="text-slate-400 text-lg">Upload a photo of a special moment, and let AI weave poetry into the pixels.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`group relative h-[400px] rounded-[2.5rem] border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden ${
              image ? 'border-transparent' : 'border-white/10 hover:border-rose-500/50 bg-white/5 hover:bg-white/10'
            }`}
          >
            {image ? (
              <>
                <img src={image} className="w-full h-full object-cover rounded-[2.5rem]" alt="Memory" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white flex items-center gap-2">
                    <Upload className="w-4 h-4" /> Change Photo
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-rose-500/10 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <ImageIcon className="w-8 h-8 text-rose-500" />
                </div>
                <div>
                  <p className="text-white font-bold text-xl">Click to Upload</p>
                  <p className="text-slate-500 text-sm">JPEG, PNG up to 5MB</p>
                </div>
              </div>
            )}
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef} 
              accept="image/*" 
              onChange={handleFileChange} 
            />
          </div>

          <div className="glass p-6 rounded-3xl space-y-4">
            <label className="text-slate-400 text-sm font-medium">Add Context (Optional)</label>
            <input 
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="e.g. This was our anniversary dinner..."
              className="w-full bg-white/5 px-4 py-3 rounded-xl border border-white/10 text-white focus:ring-2 focus:ring-rose-500 outline-none placeholder:text-slate-600"
            />
            <button
              onClick={handleCurate}
              disabled={loading || !image}
              className="w-full py-4 bg-rose-600 hover:bg-rose-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-rose-950/20"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              <span>{loading ? "Analyzing the Moment..." : "Curate with Magic"}</span>
            </button>
          </div>
        </div>

        <div className="h-full">
          <div className="glass h-full min-h-[500px] p-12 rounded-[3rem] flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-12 text-rose-500/5 group-hover:rotate-12 transition-transform duration-700">
              <Heart className="w-64 h-64 fill-current" />
            </div>
            
            {curation ? (
              <div className="animate-fadeIn relative z-10 text-center">
                <div className="w-12 h-1 bg-rose-500 mx-auto mb-8 rounded-full" />
                <p className="font-romantic text-4xl text-slate-200 leading-relaxed italic">
                  "{curation}"
                </p>
                <div className="mt-12 flex justify-center gap-4">
                  <button 
                    onClick={() => navigator.clipboard.writeText(curation)}
                    className="p-4 bg-white/5 rounded-full border border-white/10 text-slate-400 hover:text-white transition-all"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-6 opacity-30 relative z-10">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10">
                  <Sparkles className="w-8 h-8" />
                </div>
                <p className="text-2xl font-romantic">Waiting to witness your story...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemoryCurator;

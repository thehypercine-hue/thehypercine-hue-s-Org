
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Save } from 'lucide-react';

const Preferences: React.FC = () => {
  const navigate = useNavigate();
  const [style, setStyle] = useState('Technical');
  const [notifs, setNotifs] = useState(true);

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm">
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Preferences</h1>
      </header>

      <div className="space-y-6">
        <div className="space-y-3">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Trading Style</label>
          <div className="grid grid-cols-2 gap-3">
            {['Technical', 'Fundamental'].map((s) => (
              <button
                key={s}
                onClick={() => setStyle(s)}
                className={`py-4 rounded-2xl font-bold border transition-all ${style === s ? 'bg-purple-600 text-white border-purple-600 shadow-md' : 'bg-white text-gray-500 border-gray-100'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="font-bold text-gray-900 text-sm">Push Notifications</p>
            <p className="text-xs text-gray-400">Get alerts for new analyses</p>
          </div>
          <button 
            onClick={() => setNotifs(!notifs)}
            className={`w-12 h-6 rounded-full transition-colors relative ${notifs ? 'bg-purple-600' : 'bg-gray-200'}`}
          >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifs ? 'right-1' : 'left-1'}`} />
          </button>
        </div>
      </div>

      <button className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold shadow-xl shadow-gray-200 flex items-center justify-center gap-2 active:scale-95 transition-all">
        <Save className="w-5 h-5" />
        Save Settings
      </button>
    </div>
  );
};

export default Preferences;

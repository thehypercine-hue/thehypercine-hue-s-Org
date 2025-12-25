
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Camera, User as UserIcon, CheckCircle2, Save, X, ZoomIn, ZoomOut } from 'lucide-react';

const EditProfile: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('Alex Thompson');
  const [email] = useState('alex.t@example.com'); // Read-only
  const [avatar, setAvatar] = useState<string | null>(null);
  const [showCropModal, setShowCropModal] = useState(false);
  const [tempImage, setTempImage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("File size exceeds 2MB limit.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempImage(reader.result as string);
        setShowCropModal(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveCrop = () => {
    // In a real implementation with a crop library, we'd get the result here.
    // For this demonstration, we'll just set the temp image as the avatar.
    setAvatar(tempImage);
    setShowCropModal(false);
  };

  const handleSaveChanges = () => {
    if (!name.trim()) {
      alert("Name is required.");
      return;
    }
    setIsSaving(true);
    // Simulate Supabase Update
    setTimeout(() => {
      setIsSaving(false);
      alert("Profile updated successfully!");
      navigate('/profile');
    }, 1500);
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-20">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-all active:scale-90">
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Edit Profile</h1>
      </header>

      {/* Avatar Section */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
          <div className="w-32 h-32 bg-purple-100 rounded-full flex items-center justify-center border-4 border-white shadow-md overflow-hidden relative">
            {avatar ? (
              <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <UserIcon className="w-16 h-16 text-purple-600" />
            )}
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <Camera className="w-8 h-8 text-white" />
            </div>
          </div>
          <div className="absolute bottom-0 right-0 bg-purple-600 p-2.5 rounded-full shadow-lg border-2 border-white">
            <Camera className="w-4 h-4 text-white" />
          </div>
        </div>
        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Tap to change photo</p>
        <input 
          ref={fileInputRef} 
          type="file" 
          accept="image/jpeg,image/png" 
          className="hidden" 
          onChange={handleFileSelect} 
        />
      </div>

      {/* Form Fields */}
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider px-1">Full Name</label>
          <input 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-white border border-gray-100 rounded-2xl px-5 py-4 font-bold text-gray-900 focus:ring-2 focus:ring-purple-600 outline-none shadow-sm"
            placeholder="Your Name"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider px-1">Email Address</label>
          <div className="relative">
            <input 
              type="email" 
              value={email}
              disabled
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 font-bold text-gray-400 outline-none cursor-not-allowed"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5 bg-blue-50 px-2 py-1 rounded-lg">
              <CheckCircle2 className="w-3 h-3 text-blue-500" />
              <span className="text-[10px] font-black text-blue-600 uppercase">Verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 pt-4">
        <button 
          onClick={() => navigate(-1)}
          className="flex-1 bg-white border border-gray-200 text-gray-500 py-4 rounded-2xl font-bold active:scale-95 transition-all"
        >
          Cancel
        </button>
        <button 
          onClick={handleSaveChanges}
          disabled={isSaving}
          className="flex-1 bg-purple-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-purple-100 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          {isSaving ? 'Saving...' : <><Save className="w-5 h-5" /> Save Changes</>}
        </button>
      </div>

      {/* Simple Crop Modal */}
      {showCropModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setShowCropModal(false)} />
          <div className="relative bg-white w-full max-w-sm rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-gray-900">Crop Profile Photo</h3>
              <button onClick={() => setShowCropModal(false)} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            
            <div className="p-8 space-y-8 flex flex-col items-center">
              <div className="w-56 h-56 rounded-full overflow-hidden border-4 border-purple-500 bg-gray-100 shadow-xl relative">
                {tempImage && (
                  <img 
                    src={tempImage} 
                    alt="To Crop" 
                    className="w-full h-full object-cover scale-110" 
                  />
                )}
                <div className="absolute inset-0 border-[20px] border-black/10 pointer-events-none" />
              </div>
              
              <div className="flex items-center gap-6 w-full px-4">
                <button className="p-3 bg-gray-100 rounded-2xl text-gray-500 active:scale-90"><ZoomOut className="w-5 h-5" /></button>
                <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="w-1/2 h-full bg-purple-600" />
                </div>
                <button className="p-3 bg-gray-100 rounded-2xl text-gray-500 active:scale-90"><ZoomIn className="w-5 h-5" /></button>
              </div>

              <div className="flex gap-3 w-full">
                <button 
                  onClick={() => setShowCropModal(false)}
                  className="flex-1 py-4 text-gray-500 font-bold bg-gray-50 rounded-2xl hover:bg-gray-100 active:scale-95 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSaveCrop}
                  className="flex-1 py-4 bg-purple-600 text-white font-bold rounded-2xl shadow-lg shadow-purple-100 active:scale-95 transition-all"
                >
                  Save Photo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditProfile;

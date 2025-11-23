import React, { useState } from 'react';
import { InspirationPost, User } from '../types';
import { Heart, Star, Scissors, User as UserIcon, Camera, X, Check } from 'lucide-react';
import { TEAM_MEMBERS } from '../constants';

interface InspirationWallProps {
  posts: InspirationPost[];
  onAddPost: (post: InspirationPost) => void;
  currentUser: User | null;
}

const InspirationWall: React.FC<InspirationWallProps> = ({ posts, onAddPost, currentUser }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPost, setNewPost] = useState<Partial<InspirationPost>>({
    rating: 5,
    barberName: TEAM_MEMBERS[0]
  });
  const [localLikes, setLocalLikes] = useState<Record<string, boolean>>({});

  const handleLike = (id: string) => {
    setLocalLikes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getRandomImage = () => {
    // Helper to generate a random barber-related image from Unsplash for demo purposes
    const images = [
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1998&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1974&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1635273051937-c828d57d7685?q=80&w=2070&auto=format&fit=crop"
    ];
    const random = images[Math.floor(Math.random() * images.length)];
    setNewPost({...newPost, imageUrl: random});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.imageUrl || !newPost.description) return;

    const post: InspirationPost = {
      id: crypto.randomUUID(),
      imageUrl: newPost.imageUrl,
      customerName: currentUser?.name || 'Guest User',
      barberName: newPost.barberName || 'Unknown Barber',
      rating: newPost.rating || 5,
      description: newPost.description,
      likes: 0,
      date: new Date().toISOString().split('T')[0]
    };

    onAddPost(post);
    setIsModalOpen(false);
    setNewPost({ rating: 5, barberName: TEAM_MEMBERS[0], imageUrl: '', description: '' });
  };

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row justify-between items-end gap-4 border-b border-zinc-800 pb-8">
        <div>
          <h2 className="text-4xl font-bold text-white font-display uppercase tracking-wide mb-2">Inspiration <span className="text-amber-500">Wall</span></h2>
          <p className="text-zinc-400 max-w-xl">Real cuts from our chairs. See the style, meet the barber, get inspired.</p>
        </div>
        {currentUser && currentUser.role === 'CUSTOMER' && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-amber-500 hover:bg-amber-600 text-black font-bold uppercase tracking-wider px-6 py-3 rounded-full flex items-center gap-2 transition-all hover:scale-105"
          >
            <Camera size={18} />
            Share Your Cut
          </button>
        )}
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {posts.map((post) => {
           const isLiked = localLikes[post.id];
           return (
            <div key={post.id} className="break-inside-avoid bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 group hover:border-zinc-700 transition-all">
              <div className="relative">
                <img src={post.imageUrl} alt="Haircut result" className="w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex justify-between items-end">
                    <div>
                       <div className="flex items-center gap-1 text-amber-500 mb-1">
                          {[...Array(post.rating)].map((_, i) => (
                             <Star key={i} size={12} fill="currentColor" />
                          ))}
                       </div>
                       <p className="text-white font-display text-lg leading-tight">{post.description}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                   <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
                        <UserIcon size={14} className="text-zinc-400" />
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Client</p>
                        <p className="text-sm text-white font-medium">{post.customerName}</p>
                      </div>
                   </div>
                   <div className="text-right">
                        <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Barber</p>
                        <p className="text-sm text-amber-500 font-medium flex items-center justify-end gap-1">
                           <Scissors size={12} /> {post.barberName}
                        </p>
                   </div>
                </div>
                
                <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
                   <span className="text-xs text-zinc-600 font-mono">{post.date}</span>
                   <button 
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${isLiked ? 'text-red-500' : 'text-zinc-400 hover:text-white'}`}
                   >
                     <Heart size={16} fill={isLiked ? "currentColor" : "none"} />
                     {post.likes + (isLiked ? 1 : 0)}
                   </button>
                </div>
              </div>
            </div>
           );
        })}
      </div>

      {/* Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
           <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-lg shadow-2xl animate-in fade-in zoom-in duration-200">
              <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
                 <h3 className="text-2xl font-bold text-white font-display">Showcase Your Style</h3>
                 <button onClick={() => setIsModalOpen(false)} className="text-zinc-500 hover:text-white">
                   <X size={24} />
                 </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Image URL</label>
                    <div className="flex gap-2">
                       <input 
                         type="text" 
                         value={newPost.imageUrl || ''}
                         onChange={(e) => setNewPost({...newPost, imageUrl: e.target.value})}
                         placeholder="https://..."
                         className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-white text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                       />
                       <button 
                        type="button"
                        onClick={getRandomImage}
                        className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-3 rounded-lg text-xs font-bold uppercase tracking-wide border border-zinc-700"
                       >
                         Random
                       </button>
                    </div>
                    {newPost.imageUrl && (
                      <div className="h-32 w-full rounded-lg overflow-hidden border border-zinc-800 mt-2 relative group">
                        <img src={newPost.imageUrl} className="w-full h-full object-cover" alt="Preview" />
                      </div>
                    )}
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Who Cut It?</label>
                       <select 
                         value={newPost.barberName}
                         onChange={(e) => setNewPost({...newPost, barberName: e.target.value})}
                         className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-white text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                       >
                         {TEAM_MEMBERS.map(member => (
                           <option key={member} value={member}>{member}</option>
                         ))}
                       </select>
                    </div>
                    
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Rate Your Look</label>
                       <div className="flex items-center gap-1 h-[46px]">
                          {[1, 2, 3, 4, 5].map((star) => (
                             <button
                               key={star}
                               type="button"
                               onClick={() => setNewPost({...newPost, rating: star})}
                               className="p-1 hover:scale-110 transition-transform"
                             >
                               <Star 
                                 size={24} 
                                 className={star <= (newPost.rating || 0) ? "text-amber-500 fill-amber-500" : "text-zinc-700"} 
                               />
                             </button>
                          ))}
                       </div>
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Description</label>
                    <textarea 
                      value={newPost.description || ''}
                      onChange={(e) => setNewPost({...newPost, description: e.target.value})}
                      placeholder="Feeling fresh! Best fade in town..."
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-white text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none h-24 resize-none"
                    />
                 </div>

                 <button 
                   type="submit"
                   className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold uppercase tracking-widest py-3 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all mt-4"
                 >
                   <Check size={18} /> Post to Wall
                 </button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default InspirationWall;
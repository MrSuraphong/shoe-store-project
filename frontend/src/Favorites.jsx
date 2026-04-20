import { useFavoriteStore } from './store/useFavoriteStore';
import { Link } from 'react-router-dom';
import { Heart, ChevronLeft, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavoriteStore();

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#1a1a1a] font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 p-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-black italic uppercase tracking-tighter flex items-center gap-2">
            <Heart className="text-red-500 fill-red-500" size={24} /> สินค้าที่สนใจ
          </h1>
          <Link to="/" className="text-sm font-bold text-gray-400 hover:text-black flex items-center gap-2 transition-all">
            <ChevronLeft size={16} /> กลับหน้าหลัก
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {favorites.length === 0 ? (
          // หน้าว่างเปล่า (ตามรูปที่พี่ออกแบบ)
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <Heart size={80} strokeWidth={1} className="text-gray-300 mb-6" />
            <p className="text-sm font-bold text-gray-500 mb-6">มาเพิ่มหน้านี้ด้วยสินค้าที่คุณสนใจ!</p>
            <Link to="/">
              <button className="bg-black text-white px-8 py-3 rounded-lg font-bold text-sm hover:bg-gray-800 transition-all shadow-lg">
                คุณอาจจะชอบสิ่งนี้
              </button>
            </Link>
          </div>
        ) : (
          // หน้าแสดงสินค้าที่กดหัวใจไว้
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            <AnimatePresence>
              {favorites.map((item) => (
                <motion.div layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} key={item._id} className="bg-white rounded-[2rem] p-5 shadow-sm border border-gray-50 flex flex-col relative text-left group">
                  
                  {/* ปุ่มลบออกจากรายการโปรด */}
                  <button onClick={() => toggleFavorite(item)} className="absolute top-4 right-4 z-10 bg-white p-2 rounded-full shadow-md text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100">
                    <Trash2 size={18} />
                  </button>

                  <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-4 flex items-center justify-center p-4">
                    <img src={item.image} className="w-full h-full object-contain" alt={item.name} />
                  </div>
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{item.brand}</p>
                  <h3 className="font-bold text-gray-900 leading-snug mb-2 line-clamp-2">{item.name}</h3>
                  <div className="mt-auto pt-4 border-t border-gray-50">
                    <span className="text-xl font-black italic tracking-tighter">฿{item.price.toLocaleString()}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
}
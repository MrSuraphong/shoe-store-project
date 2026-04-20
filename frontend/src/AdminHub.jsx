import { useState, useEffect } from 'react';
import { Settings, X, PlusCircle, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { io } from 'socket.io-client';
import axios from 'axios';

// เชื่อมต่อ Socket
const socket = io('http://localhost:5000');

export default function AdminHub() {
  const [isOpen, setIsOpen] = useState(false);
  const [newOrderCount, setNewOrderCount] = useState(0);

  useEffect(() => {
    // 1. ฟังก์ชันดึงจำนวนออเดอร์ Pending (ที่ยังไม่ถูกลบ/ซ่อน)
    const fetchPendingCount = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/orders');
        const count = res.data.filter(o => o.status === 'Pending' && !o.adminDeleted).length;
        setNewOrderCount(count);
      } catch (err) { console.error("Fetch Count Error:", err); }
    };

    fetchPendingCount(); // ดึงครั้งแรกตอนโหลดเว็บ

    // 2. ฟังเสียงตะโกนจากหลังบ้าน: เวลามีคนสั่งของเข้ามาใหม่!
    socket.on('new_order_received', () => {
      setNewOrderCount(prev => prev + 1); // เพิ่มตัวเลขแจ้งเตือน +1
    });

    // 3. ฟังเสียงตะโกนจากหลังบ้าน: เวลาแอดมินกดเปลี่ยนสถานะเป็น Shipped แล้ว
    socket.on('order_status_updated', fetchPendingCount); // อัปเดตตัวเลขใหม่ให้ตรง

    return () => {
      socket.off('new_order_received');
      socket.off('order_status_updated');
    };
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-black text-white p-6 md:p-8 rounded-[2rem] shadow-2xl mb-4 w-72 text-left border border-white/10"
          >
            <p className="text-blue-500 font-black text-[10px] tracking-widest uppercase mb-1">Admin Control</p>
            <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-6 pb-4 border-b border-white/10">Management</h3>

            <div className="space-y-6">
              <Link to="/admin/products" onClick={() => setIsOpen(false)} className="flex items-center gap-4 hover:text-blue-400 transition-colors font-bold text-sm uppercase tracking-wider">
                <PlusCircle size={20} className="text-blue-500" /> Add New Shoe
              </Link>

              <Link to="/admin/orders" onClick={() => setIsOpen(false)} className="flex items-center justify-between hover:text-green-400 transition-colors font-bold text-sm uppercase tracking-wider group">
                <div className="flex items-center gap-4">
                    <Package size={20} className="text-green-500" /> Manage Orders
                </div>
                {/* 🔴 ตัวเลขแจ้งเตือนในเมนู (ถ้ามีออเดอร์ใหม่) */}
                {newOrderCount > 0 && (
                    <span className="bg-red-500 text-white text-[10px] px-2.5 py-1 rounded-full animate-pulse">{newOrderCount} NEW</span>
                )}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-all relative border-4 border-white"
      >
        {isOpen ? <X size={24} /> : <Settings size={24} />}

        {/* 🔴 จุดแดงแจ้งเตือนบนปุ่มฟันเฟือง (จะเด้งดึ๋งๆ เวลามีออเดอร์) */}
        {!isOpen && newOrderCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full border-2 border-white shadow-lg animate-bounce">
            {newOrderCount}
          </span>
        )}
      </button>
    </div>
  );
}
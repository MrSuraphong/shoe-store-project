import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, X, ShoppingBag } from 'lucide-react';

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // ใช้ sessionStorage เพื่อให้โชว์แค่ครั้งเดียวต่อการเปิดเว็บ 1 ครั้ง (รีเฟรชหน้าต่างใหม่ถึงจะขึ้นอีกรอบ)
    const hasSeenWelcome = sessionStorage.getItem('mzr_welcome_seen');
    if (!hasSeenWelcome) {
      // หน่วงเวลาเล็กน้อยให้เว็บโหลดเสร็จก่อนค่อยเด้งขึ้นมา
      const timer = setTimeout(() => setIsOpen(true), 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('mzr_welcome_seen', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* พื้นหลังเบลอๆ */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          {/* ตัวกล่องข้อความ */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            exit={{ opacity: 0, scale: 0.8, y: 20 }} 
            className="bg-white w-full max-w-lg rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative z-10 text-center"
          >
            {/* ปุ่มกากบาทมุมขวา */}
            <button onClick={handleClose} className="absolute top-6 right-6 p-2 text-gray-400 hover:bg-gray-100 hover:text-black rounded-full transition-all">
              <X size={20} />
            </button>

            <div className="mx-auto bg-blue-50 w-16 h-16 flex items-center justify-center rounded-2xl mb-6 text-blue-600">
              <AlertCircle size={32} />
            </div>

            <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-2">
              Welcome to <span className="text-blue-600">MZR SHOE STORE</span>
            </h2>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6">
              แจ้งให้ทราบก่อนเริ่มช้อปปิ้ง
            </p>

            <div className="text-sm text-gray-600 leading-relaxed space-y-4 mb-8 text-left bg-gray-50 p-6 rounded-3xl border border-gray-100">
              <p>
                ยินดีต้อนรับสู่ร้านของเรา! ทาง <strong>MZR SHOE STORE</strong> ขอแจ้งให้ลูกค้าทุกท่านทราบว่า สินค้าทุกชิ้นภายในร้านเป็น <span className="text-black font-bold">"สินค้ามือ 2 (Second-hand) ของแท้ 100%"</span>
              </p>
              <p>
                รองเท้าทุกคู่ผ่านการคัดสรร ตรวจเช็คสภาพอย่างละเอียด และทำความสะอาดอย่างพิถีพิถันจากทางร้าน เราตั้งใจส่งมอบรองเท้าแบรนด์เนมคุณภาพดีในราคาที่จับต้องได้ เพื่อให้ทุกคนได้ใส่รองเท้าคู่โปรดในสไตล์ของตัวเอง
              </p>
            </div>

            <button 
              onClick={handleClose} 
              className="w-full bg-black text-white py-5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-blue-600 transition-all active:scale-95 flex items-center justify-center gap-2 shadow-xl"
            >
              <ShoppingBag size={18} />
              รับทราบ & เข้าสู่ร้านค้า
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
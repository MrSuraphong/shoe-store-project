import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useFavoriteStore = create(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (product) => set((state) => {
        // เช็คว่ามีสินค้านี้ในรายการโปรดหรือยัง
        const exists = state.favorites.find((p) => p._id === product._id);
        if (exists) {
          // ถ้ามีแล้ว ให้เอาออก (กดหัวใจซ้ำ = เลิกถูกใจ)
          return { favorites: state.favorites.filter((p) => p._id !== product._id) };
        } else {
          // ถ้ายังไม่มี ให้เพิ่มเข้าไป
          return { favorites: [...state.favorites, product] };
        }
      }),
    }),
    { name: 'mzr-favorites' } // ชื่อ key ใน LocalStorage
  )
);
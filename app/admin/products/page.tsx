"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import Image from "next/image";
import { menuItems } from "@/lib/data";

export default function ProductsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Products</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#00AEEF] text-black font-semibold rounded-lg hover:scale-105 transition-transform"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="glass rounded-xl overflow-hidden border border-white/5 group"
          >
            <div className="aspect-video relative">
              <Image src={item.image} alt={item.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button className="p-2 bg-white/20 rounded-full hover:bg-[#00AEEF] hover:text-black transition-colors">
                  <Pencil className="w-5 h-5" />
                </button>
                <button className="p-2 bg-white/20 rounded-full hover:bg-red-500 transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold">{item.name}</h3>
                <span className="text-[#00AEEF] font-bold">₹{item.price}</span>
              </div>
              <p className="text-gray-400 text-sm line-clamp-2">{item.description}</p>
              <div className="mt-3 flex gap-2">
                <span className="px-2 py-1 bg-white/5 rounded text-xs text-gray-400 capitalize">
                  {item.category}
                </span>
                <span className="px-2 py-1 bg-white/5 rounded text-xs text-gray-400">
                  {item.calories} kcal
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass p-6 rounded-2xl w-full max-w-lg border border-[#00AEEF]/20"
          >
            <h2 className="text-2xl font-bold mb-6">Add New Product</h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Product Name"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-[#00AEEF] outline-none"
              />
              <textarea
                placeholder="Description"
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-[#00AEEF] outline-none"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="number"
                  placeholder="Price (₹)"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-[#00AEEF] outline-none"
                />
                <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-[#00AEEF] outline-none">
                  <option value="">Category</option>
                  <option value="smoothies">Smoothies</option>
                  <option value="milkshakes">Milkshakes</option>
                  <option value="bowls">Bowls</option>
                </select>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 border border-white/20 rounded-lg hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[#00AEEF] text-black font-bold rounded-lg hover:scale-105 transition-transform"
                >
                  Save Product
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
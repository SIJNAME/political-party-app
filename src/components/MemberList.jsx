// src/components/MemberList.jsx
import React from 'react';
import { MemberCard } from './MemberCard';
import { Plus, Search, ListFilter } from 'lucide-react';

export const MemberList = ({ 
  members, 
  onAddMemberClick, 
  onEditClick, 
  onDeleteClick,
  searchTerm,
  onSearchChange,
  sortOrder,
  onSortChange
}) => {
  return (
    <div className="bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* --- ส่วนหัว Title และปุ่มเพิ่ม --- */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            ทำเนียบรายชื่อสมาชิกสภาผู้แทนราษฎร
          </h2>
          <button 
            onClick={onAddMemberClick}
            className="mt-4 sm:mt-0 w-full sm:w-auto flex items-center justify-center px-5 py-3 text-base font-medium text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700"
          >
            <Plus size={20} className="mr-2" />
            เพิ่มสมาชิก
          </button>
        </div>

        {/* --- UI ใหม่: ช่องค้นหาและเมนูจัดเรียง --- */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-8 flex flex-col md:flex-row gap-4 items-center">
          {/* Search Input */}
          <div className="relative w-full md:w-2/3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="ค้นหาตามชื่อ-นามสกุล..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          {/* Sort Select */}
          <div className="relative w-full md:w-1/3">
            <ListFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={sortOrder}
              onChange={(e) => onSortChange(e.target.value)}
              className="w-full appearance-none pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="default">จัดเรียง: ค่าเริ่มต้น</option>
              <option value="asc">ชื่อ: ก → ฮ (A-Z)</option>
              <option value="desc">ชื่อ: ฮ → ก (Z-A)</option>
            </select>
          </div>
        </div>

        {/* --- Grid แสดงผลรายชื่อ --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {members.map((mp) => (
            <MemberCard 
              key={mp.id} 
              member={mp} 
              onEditClick={() => onEditClick(mp)}
              onDeleteClick={() => onDeleteClick(mp.id)}
            />
          ))}
        </div>
        {/* --- แสดงข้อความหากไม่พบผลลัพธ์ --- */}
        {members.length === 0 && (
          <div className="text-center col-span-full py-12">
            <h3 className="text-xl text-gray-500">ไม่พบรายชื่อสมาชิกที่ตรงกับการค้นหา</h3>
          </div>
        )}
      </div>
    </div>
  );
};
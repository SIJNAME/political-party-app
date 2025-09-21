// src/components/MemberFormModal.jsx
import React, { useEffect, useState } from 'react'; // เพิ่ม useState
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, UploadCloud } from 'lucide-react';

const memberSchema = z.object({
  prefix: z.string().min(1, 'กรุณาเลือกคำนำหน้า'),
  firstName: z.string().min(2, 'ชื่อต้องมีอย่างน้อย 2 ตัวอักษร'),
  lastName: z.string().min(2, 'นามสกุลต้องมีอย่างน้อย 2 ตัวอักษร'),
  party: z.string().min(1, 'กรุณากรอกชื่อพรรค'),
  position: z.string().optional(),
  workHistory: z.string().optional(),
  achievements: z.string().optional(),
});

export const MemberFormModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [imagePreview, setImagePreview] = useState(null); // State ใหม่สำหรับเก็บ URL ภาพตัวอย่าง

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(memberSchema)
  });

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        reset(initialData);
        setImagePreview(initialData.photoUrl); // ถ้าเป็นโหมดแก้ไข ให้แสดงรูปเดิม
      } else {
        reset({
          prefix: '',
          firstName: '',
          lastName: '',
          party: 'พรรคพัฒนาชาติ',
          position: '',
          workHistory: '',
          achievements: '',
        });
        setImagePreview(null); // ถ้าเป็นโหมดเพิ่ม ให้เคลียร์รูป
      }
    }
  }, [initialData, reset, isOpen]);

  // ฟังก์ชันเมื่อผู้ใช้เลือกไฟล์รูป
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // ฟังก์ชันที่ครอบ handleSubmit เพื่อรวมข้อมูลรูปภาพเข้าไปด้วย
  const handleFormSubmit = (data) => {
    const finalData = {
      ...data,
      photoUrl: imagePreview // ใช้ URL จากภาพตัวอย่าง
    };
    onSubmit(finalData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* ใช้ handleSubmit ของ React Hook Form กับฟังก์ชันครอบของเรา */}
        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6"> 
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-2xl font-bold">
              {initialData ? 'แก้ไขข้อมูลสมาชิก' : 'เพิ่มข้อมูลสมาชิกใหม่'}
            </h3>
            <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-800">
              <X size={24} />
            </button>
          </div>
          
          <div className="space-y-4">
            {/* ... input อื่นๆ เหมือนเดิม ... */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">คำนำหน้า</label>
                <select {...register('prefix')} className="mt-1 block w-full border border-gray-300 rounded-md p-2">
                  <option value="">เลือก...</option>
                  <option value="นาย">นาย</option>
                  <option value="นาง">นาง</option>
                  <option value="นางสาว">นางสาว</option>
                </select>
                {errors.prefix && <p className="text-red-500 text-xs mt-1">{errors.prefix.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">ชื่อ</label>
                <input type="text" {...register('firstName')} className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
                {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">นามสกุล</label>
                <input type="text" {...register('lastName')} className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
                {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
              </div>
            </div>
            
            {/* === ส่วนอัปโหลดรูปภาพที่แก้ไขใหม่ === */}
            <div>
              <label className="block text-sm font-medium text-gray-700">รูปถ่าย</label>
              <div className="mt-2 flex items-center gap-4">
                {/* แสดงภาพตัวอย่าง */}
                <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <UploadCloud className="w-10 h-10 text-gray-400" />
                  )}
                </div>
                {/* ปุ่มเลือกไฟล์ */}
                <input
                  id="file-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>
            </div>
            {/* ================================ */}
            
            {/* ... input อื่นๆ ที่เหลือ ... */}
            <div>
              <label className="block text-sm font-medium text-gray-700">ประวัติการทำงาน</label>
              <textarea {...register('workHistory')} rows="3" className="mt-1 block w-full border border-gray-300 rounded-md p-2"></textarea>
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700">ผลงานที่ผ่านมา</label>
              <textarea {...register('achievements')} rows="3" className="mt-1 block w-full border border-gray-300 rounded-md p-2"></textarea>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t mt-6">
              <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">ยกเลิก</button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">บันทึกข้อมูล</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
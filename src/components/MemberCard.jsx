// src/components/MemberCard.jsx
import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';

export const MemberCard = ({ member, onEditClick, onDeleteClick }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-all hover:scale-105 hover:shadow-2xl">
      <img className="w-full h-56 object-cover object-center" src={member.photoUrl} alt={`${member.firstName} ${member.lastName}`} />
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-900">{`${member.prefix}${member.firstName} ${member.lastName}`}</h2>
        <p className="text-sm text-blue-600 mt-1">{member.party}</p>
        <p className="text-gray-600 mt-2 text-sm h-10 overflow-hidden">{member.position || 'สมาชิกสภาผู้แทนราษฎร'}</p>
        <div className="mt-4 flex justify-end space-x-2">
          <button 
            onClick={onEditClick}
            className="p-2 text-sm font-medium text-white bg-yellow-500 rounded-full hover:bg-yellow-600">
            <Pencil size={16} />
          </button>
          <button 
            onClick={onDeleteClick}
            className="p-2 text-sm font-medium text-white bg-red-600 rounded-full hover:bg-red-700">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
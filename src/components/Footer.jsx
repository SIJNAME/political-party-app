// src/components/Footer.jsx
import React from 'react';
import { Logo } from './Logo';
import { Phone, Mail, MessageSquare, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Logo and Contact */}
          <div className="space-y-4">
            <div className="flex items-center">
              <Logo className="h-10 w-auto" />
              <span className="ml-3 text-xl font-bold text-white">พรรคพัฒนาชาติ</span>
            </div>
            <h3 className="text-lg font-semibold text-white">ติดต่อเรา</h3>
            <ul className="space-y-2">
              <li className="flex items-center"><Phone size={16} className="mr-3" /> 02-123-4567</li>
              <li className="flex items-center"><Mail size={16} className="mr-3" /> contact@pattana-chart.th</li>
              <li className="flex items-center"><MessageSquare size={16} className="mr-3" /> @pattanachart</li>
              <li className="flex items-center"><Facebook size={16} className="mr-3" /> /PattanaChartParty</li>
            </ul>
          </div>

          {/* Column 2: Address */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">สำนักงานใหญ่</h3>
            <p>
              เลขที่ 123 อาคารพัฒนาชาติ <br />
              ถนนประชาธิปไตย แขวงดุสิต <br />
              เขตดุสิต กรุงเทพมหานคร 10300
            </p>
          </div>
          
          {/* Column 3: Actions */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">ร่วมเป็นส่วนหนึ่งกับเรา</h3>
            <div className="flex flex-col space-y-3">
              <a href="#" className="text-center bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg">สมัครสมาชิกพรรค</a>
              <a href="#" className="text-center bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg">บริจาคให้พรรค</a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center text-sm">
          <p>&copy; 2025 พรรคพัฒนาชาติ. สงวนลิขสิทธิ์.</p>
        </div>
      </div>
    </footer>
  );
};
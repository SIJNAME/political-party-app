// src/App.jsx
import { useState, useMemo } from 'react'; // เพิ่ม useMemo
import { Navbar } from './components/Navbar';
import { Banner } from './components/Banner';
import { MemberList } from './components/MemberList';
import { Footer } from './components/Footer';
import { MemberFormModal } from './components/MemberFormModal';

const initialMPs = [
  { id: 1, prefix: 'นาย', firstName: 'สมศักดิ์', lastName: 'พัฒนา', photoUrl: 'https://wotpack.ru/wp-content/uploads/2022/06/teuchi-800x450.jpeg', party: 'พรรคพัฒนาชาติ', position: 'รัฐมนตรีว่าการกระทรวงคมนาคม', workHistory: 'ทำงานด้านวิศวกรรมโยธา 20 ปี', achievements: 'ผลักดันโครงการรถไฟความเร็วสูง' },
  { id: 2, prefix: 'นางสาว', firstName: 'อารียา', lastName: 'ก้าวหน้า', photoUrl: 'https://wotpack.ru/wp-content/uploads/2022/06/haku-800x450.jpeg', party: 'พรรคพัฒนาชาติ', position: 'ประธานคณะกรรมาธิการการศึกษา', workHistory: 'เป็นอาจารย์มหาวิทยาลัย 15 ปี', achievements: 'ปฏิรูปหลักสูตรการศึกษาขั้นพื้นฐาน' },
  { id: 3, prefix: 'นาย', firstName: 'เกียรติชัย', lastName: 'รุ่งเรือง', photoUrl: 'https://wotpack.ru/wp-content/uploads/2022/06/nedzhi-hyuga-800x450.jpeg', party: 'พรรคพัฒนาชาติ', position: '', workHistory: 'นักธุรกิจด้านอสังหาริมทรัพย์', achievements: 'ส่งเสริม SME ในชุมชน' },
  { id: 4, prefix: 'นาง', firstName: 'วิภาวี', lastName: 'ศรีเจริญ', photoUrl: 'https://wotpack.ru/wp-content/uploads/2022/06/mej-terumi-800x450.jpeg', party: 'พรรคพัฒนาชาติ', position: 'โฆษกพรรค', workHistory: 'นักข่าวสายการเมือง', achievements: 'ปรับปรุงการสื่อสารของพรรค' },
  { id: 5, prefix: 'นาย', firstName: 'ชูชาติ', lastName: 'มีชัย', photoUrl: 'https://wotpack.ru/wp-content/uploads/2022/06/asuma-sarutobi-800x450.jpeg', party: 'พรรคพัฒนาชาติ', position: 'รองหัวหน้าพรรค', workHistory: 'ทนายความด้านสิทธิมนุษยชน', achievements: 'ผลักดันกฎหมายคุ้มครองผู้บริโภค' },
  { id: 6, prefix: 'นาย', firstName: 'พีรพล', lastName: 'จันทรวงศ์', photoUrl: 'https://wotpack.ru/wp-content/uploads/2022/06/konohamaru-sarutobi-800x450.jpeg', party: 'พรรคพัฒนาชาติ', position: '', workHistory: 'เกษตรกรยุคใหม่', achievements: 'ส่งเสริมเกษตรอินทรีย์' },
  { id: 7, prefix: 'นางสาว', firstName: 'ศิริพร', lastName: 'แสงอรุณ', photoUrl: 'https://wotpack.ru/wp-content/uploads/2022/06/hinata-hyuga-800x450.jpeg', party: 'พรรคพัฒนาชาติ', position: 'เลขานุการพรรค', workHistory: 'นักกิจกรรมทางสังคม', achievements: 'โครงการเพื่อความเท่าเทียมทางเพศ' },
  { id: 8, prefix: 'นาย', firstName: 'ธนากร', lastName: 'กิจไพศาล', photoUrl: 'https://wotpack.ru/wp-content/uploads/2022/06/rok-li-800x450.jpeg', party: 'พรรคพัฒนาชาติ', position: '', workHistory: 'ผู้ประกอบการ Startup', achievements: 'สนับสนุน Tech Startup ไทย' },
  { id: 9, prefix: 'นาง', firstName: 'กัญญาภัค', lastName: 'วงศ์สุวรรณ', photoUrl: 'https://wotpack.ru/wp-content/uploads/2022/06/konan-800x450.jpeg', party: 'พรรคพัฒนาชาติ', position: '', workHistory: 'แพทย์โรงพยาบาลรัฐ', achievements: 'พัฒนาระบบสาธารณสุขชุมชน' },
  { id: 10, prefix: 'นาย', firstName: 'อภิวัฒน์', lastName: 'คุณากร', photoUrl: 'https://wotpack.ru/wp-content/uploads/2022/06/izuna-uchiha-800x450.jpeg', party: 'พรรคพัฒนาชาติ', position: '', workHistory: 'สถาปนิกผังเมือง', achievements: 'ออกแบบพื้นที่สีเขียวในเมือง' },
  { id: 11, prefix: 'นางสาว', firstName: 'ปรียานุช', lastName: 'วิเศษศิลป์', photoUrl: 'https://wotpack.ru/wp-content/uploads/2022/06/kaguya-800x450.jpeg', party: 'พรรคพัฒนาชาติ', position: '', workHistory: 'นักวิจัยด้านสิ่งแวดล้อม', achievements: 'รณรงค์ลดปัญหาฝุ่น PM2.5' },
  { id: 12, prefix: 'นาย', firstName: 'วรวุฒิ', lastName: 'มหาชน', photoUrl: 'https://wotpack.ru/wp-content/uploads/2022/06/yamato-800x450.jpeg', party: 'พรรคพัฒนาชาติ', position: '', workHistory: 'ผู้นำสหภาพแรงงาน', achievements: 'ปรับปรุงสวัสดิการแรงงาน' },
];

function App() {
  const [members, setMembers] = useState(initialMPs);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);

  // --- State ใหม่สำหรับค้นหาและจัดเรียง ---
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('default'); // 'default', 'asc', 'desc'

  // ... (ฟังก์ชัน handle ต่างๆ เหมือนเดิม) ...
  const handleCloseModal = () => { setIsModalOpen(false); setEditingMember(null); };
  const handleAddMemberClick = () => { setEditingMember(null); setIsModalOpen(true); };
  const handleEditMemberClick = (member) => { setEditingMember(member); setIsModalOpen(true); };
  const handleDeleteMember = (memberId) => { if (window.confirm('คุณแน่ใจหรือไม่ว่าต้องการลบสมาชิกคนนี้?')) { setMembers(members.filter(m => m.id !== memberId)); } };
  const handleFormSubmit = (data) => { if (editingMember) { setMembers(members.map(m => m.id === editingMember.id ? { ...editingMember, ...data } : m)); } else { const newMember = { id: Date.now(), ...data, photoUrl: data.photoUrl || `https://i.pravatar.cc/400?img=${Math.floor(Math.random() * 70)}` }; setMembers([newMember, ...members]); } handleCloseModal(); };
  
  // --- Logic การกรองและจัดเรียงข้อมูล ---
  const filteredAndSortedMembers = useMemo(() => {
    return members
      .filter(member => {
        const fullName = `${member.firstName} ${member.lastName}`.toLowerCase();
        return fullName.includes(searchTerm.toLowerCase());
      })
      .sort((a, b) => {
        if (sortOrder === 'asc') {
          return a.firstName.localeCompare(b.firstName, 'th');
        }
        if (sortOrder === 'desc') {
          return b.firstName.localeCompare(a.firstName, 'th');
        }
        return 0; // default order
      });
  }, [members, searchTerm, sortOrder]); // คำนวณใหม่เมื่อค่าเหล่านี้เปลี่ยน

  return (
    <div className="App">
      <Navbar />
      <Banner />
      <main>
        <MemberList 
          members={filteredAndSortedMembers} // ส่งข้อมูลที่ผ่านการกรองและจัดเรียงแล้วไปแสดง
          onAddMemberClick={handleAddMemberClick}
          onEditClick={handleEditMemberClick}
          onDeleteClick={handleDeleteMember}
          // --- ส่งค่าและฟังก์ชันสำหรับ Search/Sort ---
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />
      </main>
      <Footer />
      
      <MemberFormModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
        onSubmit={handleFormSubmit}
        initialData={editingMember}
      />
    </div>
  )
}

export default App;
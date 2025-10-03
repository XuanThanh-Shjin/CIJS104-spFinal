import React from 'react'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom' // Import NavLink để xử lý kiểu dáng cho liên kết active.

const Sidebar = () => {

    // Dữ liệu cho các liên kết sidebar, giúp dễ dàng quản lý và mở rộng.
    const sidebarLinks = [
        { name: 'Dashboard', path: '/owner', icon: assets.dashboardIcon },
        { name: 'Add Room', path: '/owner/add-room', icon: assets.addIcon },
        { name: 'List Room', path: '/owner/list-room', icon: assets.listIcon},
    ]

  return (
    // Main Sidebar Container: Một container có chiều rộng đáp ứng, thu gọn trên di động và mở rộng trên desktop.
    <div className='flex flex-col w-16 h-full pt-4 text-base transition-all duration-300 border-r border-gray-300 md:w-64'>
        
        {/* Lặp qua mảng sidebarLinks để tạo mỗi liên kết điều hướng. */}
        {sidebarLinks.map((item, index) => (
            // NavLink: Một loại Link đặc biệt có thể xác định khi nào nó "active".
            <NavLink 
                to={item.path} 
                key={index} 
                // `end` prop đảm bảo liên kết "Dashboard" chỉ active khi URL chính xác là '/owner'.
                end={item.path === '/owner'} 
                // className là một hàm nhận `isActive` và trả về các lớp CSS tương ứng.
                className={({isActive}) => `flex items-center py-3 px-4 md:px-8 gap-3 ${isActive 
                    ? 'border-r-4 md:border-r-[6px] bg-blue-600/10 border-blue-600 text-blue-600' // Kiểu dáng khi active.
                    : 'hover:bg-gray-100/90 border-white text-gray-700'}` // Kiểu dáng mặc định.
                }
            >
                <img src={item.icon} alt={item.name} className='min-h-6 min-w-6' />
                {/* Tên liên kết chỉ hiển thị trên màn hình lớn (desktop). */}
                <p className='hidden text-center md:block'>{item.name}</p>
            </NavLink>
        ))}
    </div>
  )
}

export default Sidebar

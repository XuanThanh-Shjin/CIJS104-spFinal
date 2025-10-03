import React from 'react'
// Import các thành phần giao diện chung cho khu vực quản trị.
import Navbar from '../../components/HotelOwner/Navbar'
import Sidebar from '../../components/HotelOwner/Sidebar'
// Import Outlet từ react-router-dom để xử lý định tuyến lồng nhau.
import { Outlet } from 'react-router-dom'

// Layout Component: Thành phần này đóng vai trò là bộ khung (wrapper) cho tất cả các trang trong khu vực của chủ khách sạn.
// Nó cung cấp một giao diện người dùng nhất quán với Navbar và Sidebar.
const Layout = () => {
  return (
    // Main Container: Một container toàn màn hình được sắp xếp theo cột.
    <div className='flex flex-col h-screen'>
        {/* Navbar được hiển thị ở trên cùng của tất cả các trang trong layout này. */}
        <Navbar />
        {/* Container chính cho nội dung bên dưới navbar, được sắp xếp theo hàng. */}
        <div className='flex h-full'>
          {/* Sidebar được hiển thị ở bên trái. */}
          <Sidebar />
          {/* Vùng nội dung chính:
              - `flex-1`: Đảm bảo nó chiếm hết không gian còn lại.
              - `p-4 ...`: Thêm đệm cho nội dung trang. */}
          <div className='flex-1 h-full p-4 pt-10 md:px-10'>
            {/* Outlet: Đây là nơi các thành phần con của route sẽ được hiển thị.
                Ví dụ: Khi ở '/owner', Dashboard.jsx sẽ được hiển thị ở đây.
                Khi ở '/owner/add-room', AddRoom.jsx sẽ được hiển thị ở đây. */}
            <Outlet />
          </div>
        </div>
    </div>
  )
}

export default Layout

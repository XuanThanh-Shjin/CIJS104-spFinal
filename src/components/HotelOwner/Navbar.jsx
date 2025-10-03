import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'
import { UserButton } from '@clerk/clerk-react' // Import thành phần UserButton của Clerk.

// Navbar Component: Một thanh điều hướng đơn giản dành riêng cho khu vực của chủ khách sạn.
const Navbar = () => {
  return (
    // Main Container: Một thanh ngang với nền trắng và đường viền dưới.
    <div className='flex items-center justify-between px-4 py-3 transition-all bg-white border-gray-300 border- b md:px-8'>
        
        {/* Logo/Brand Name: Một liên kết đưa người dùng trở lại trang chủ công cộng. */}
        <Link to='/'>
            <p className='text-3xl text-black h-9'>StayykHome</p>
        </Link>
        
        {/* Clerk User Button: Hiển thị biểu tượng hồ sơ người dùng đã đăng nhập.
            Cung cấp các chức năng như "Quản lý tài khoản" và "Đăng xuất" dựng sẵn. */}
        <UserButton />
    </div>
  )
}

export default Navbar

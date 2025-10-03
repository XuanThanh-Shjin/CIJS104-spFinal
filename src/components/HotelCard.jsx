import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useClerk } from '@clerk/clerk-react';

// HotelCard Component: Một thành phần có thể tái sử dụng để hiển thị thông tin tóm tắt về một phòng khách sạn.
// Props:
// - room: Một đối tượng chứa chi tiết về phòng (ví dụ: hình ảnh, giá, thông tin khách sạn).
// - index: Chỉ số của thẻ trong danh sách, được sử dụng để hiển thị huy hiệu có điều kiện.
const HotelCard = ({room, index}) => {
    const {openSignIn} = useClerk();

    // handleNavigate: Một hàm được gọi khi nút 'Book Now' được nhấp.
    // Hiện tại, nó luôn luôn đúng (`if (true)`) và sẽ kích hoạt modal đăng nhập của Clerk.
    // Điều này buộc người dùng phải đăng nhập trước khi có thể tiến hành đặt phòng.
    const handleNavigate = (e) => {
        e.preventDefault(); // Ngăn chặn hành vi mặc định của sự kiện.
        
        if (true) openSignIn(e)
            
    }
  return (
    // Main Link Wrapper: Toàn bộ thẻ là một liên kết có thể nhấp để điều hướng đến trang chi tiết phòng.
    // - `to={'/rooms/' + room._id}`: Tạo URL động dựa trên ID của phòng.
    // - `onClick={() => scrollTo(0,0)}`: Cuộn lên đầu trang khi điều hướng.
    <Link to={'/rooms/' + room._id} onClick={() => scrollTo(0,0)} key={room._id} className='relative w-full max-w-70 rounded-xl overflow-hidden bg-white text-gray-500/90 shadow-[0px_4px_4px_rgba(0,0,0,0.05)]'>
        
        {/* Room Image */}
        <img src={room.images[0]} alt="" />
        
        {/* Best Seller Badge: Hiển thị huy hiệu một cách có điều kiện.
            LƯU Ý: Logic `index % 1 === 0` sẽ luôn là true đối với bất kỳ số nguyên nào,
            vì vậy huy hiệu này sẽ xuất hiện trên mọi thẻ. Điều này có thể là một lỗi hoặc logic giữ chỗ. */}
        {index % 1 === 0 && <p className='absolute px-3 py-1 text-xs font-medium text-gray-800 bg-white rounded-full top-3 left-3'>Best Seller</p>}
        
        {/* Card Content */}
        <div className='p-4 pt-5'>
            <div className='flex items-center justify-between'>
                {/* Hotel Name */}
                <p className='font-[playfair] text-xl font-medium text-gray-800'>{room.hotel.name}</p>
                {/* Rating (Hardcoded) */}
                <div className='flex items-center gap-1'>
                    <img src={assets.starIconFilled} alt="star-icon" /> 4.5
                </div>
            </div>
            <div className='flex items-center gap-1 text-sm'>
                <img src={assets.locationIcon} alt="location-icon" />
                {/* Hotel Address */}
                <span>{room.hotel.address}</span>
            </div>
            <div className='flex items-center justify-between mt-4'>
                {/* Price per Night */}
                <p><span className='text-xl text-gray-800'>${room.pricePerNight}</span> /night</p>
                
                {/* Book Now Button
                    LƯU Ý: Cú pháp `onClick={handleNavigate && <Link ... />}` không hợp lệ để xử lý sự kiện.
                    Nó nên được sửa thành `onClick={handleNavigate}` để gọi hàm một cách chính xác.
                    Hành vi hiện tại có thể không đoán trước được. */}
                <button onClick={handleNavigate && <Link to={'/rooms/' + room._id} />} className='px-4 py-2 text-sm font-medium transition-all border border-gray-300 rounded cursor-pointer hover:bg-gray-50'>Book Now</button>
            </div>
        </div>
    </Link>
  )
}

export default HotelCard

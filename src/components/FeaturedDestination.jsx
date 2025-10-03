import React from 'react'
import { useNavigate } from 'react-router-dom'
import Title from './Title' // Import thành phần Title có thể tái sử dụng.
import { roomsDummyData } from '../assets/assets' // Import dữ liệu khách sạn giả lập.
import HotelCard from './HotelCard' // Import thành phần HotelCard có thể tái sử dụng.

const FeaturedDestination = () => {

  // Hook useNavigate để điều hướng chương trình.
  const navigate = useNavigate()

  return (
    // Main Container: Container chính cho phần điểm đến nổi bật, với màu nền xám nhạt.
    <div className='flex flex-col items-center px-6 py-20 md:px-16 lg:px-24 bg-slate-50'>
      
      {/* Section Title: Sử dụng thành phần Title để hiển thị tiêu đề và phụ đề được căn giữa. */}
      <Title title='Featured Hotels' subTitle='Discover our handpicked selection of exceptional properties around the world, offering unparalleled luxury and unforgettable experiences.' />

        {/* Featured Hotels Grid: Một container flex để hiển thị các thẻ khách sạn. */}
        <div className='flex items-center justify-center gap-6 mt-20 '>
            
            {/* Mapping Data: Lặp qua 4 mục đầu tiên của `roomsDummyData`.
                - `slice(0, 4)`: Chỉ chọn 4 khách sạn đầu tiên để làm nổi bật.
                - `map(...)`: Hiển thị một thành phần `HotelCard` cho mỗi khách sạn. */}
            {roomsDummyData.slice(0, 4).map((room, index) => (
              <HotelCard key={room._id} room={room} index={index} />
            ))}
        </div>

        {/* View All Button: Nút để điều hướng đến trang danh sách tất cả các phòng/khách sạn.
            - `onClick`: Khi nhấp vào, nó gọi `navigate('/rooms')` để thay đổi trang và `scrollTo(0,0)` để cuộn lên đầu. */}
        <button onClick={() => {navigate('/rooms'); scrollTo(0,0)}} className='px-4 py-2 my-16 text-sm font-medium text-gray-800 transition-all bg-white border border-gray-300 rounded cursor-pointer hover:bg-gray-50'>
          View All Destinations
        </button>
    </div>
  )
}

export default FeaturedDestination

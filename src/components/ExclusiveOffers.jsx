import React from 'react'
import Title from './Title' // Import thành phần Title có thể tái sử dụng.
import { assets, exclusiveOffers } from '../assets/assets' // Import tài sản và dữ liệu ưu đãi.


const ExclusiveOffers = () => {
  return (
    // Main Container: Container chính cho phần ưu đãi độc quyền.
    <div className='flex flex-col items-center px-6 pt-20 md:px-16 lg:px-24 xl:px-32 pb-30'>
        
        {/* Section Header: Chứa tiêu đề và nút "View All". */}
        <div className='flex flex-col items-center justify-between w-full md:flex-row'>
            {/* Reusable Title Component: Sử dụng thành phần Title để hiển thị tiêu đề và phụ đề của phần. */}
            <Title align='left' title='Exclusive Offers' subTitle='Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories.' />
            
            {/* View All Button: Một liên kết để xem tất cả các ưu đãi. */}
            <button className='flex items-center gap-2 font-medium cursor-pointer group max-md:mt-12'>
                View All Offers
                <img src={assets.arrowIcon} alt="arrow-icon" className='transition-all group-hover:translate-x-1' />
            </button>
        </div>

        {/* Offers Grid: Một lưới đáp ứng để hiển thị các thẻ ưu đãi.
            - `grid-cols-1`: 1 cột trên màn hình nhỏ.
            - `md:grid-cols-2`: 2 cột trên màn hình vừa.
            - `lg:grid-cols-3`: 3 cột trên màn hình lớn. */}
        <div className='grid grid-cols-1 gap-6 mt-12 mb-10 md:grid-cols-2 lg:grid-cols-3'>
            
            {/* Mapping Offers: Lặp qua mảng `exclusiveOffers` và hiển thị một thẻ cho mỗi ưu đãi. */}
            {exclusiveOffers.map((item) => (
                // Offer Card
                <div key={item._id} className='relative flex flex-col items-start justify-between gap-1 px-4 pt-12 text-white bg-center bg-no-repeat bg-cover group md:pt-18 rounded-xl' style={{backgroundImage: `url(${item.image})`}}>
                    
                    {/* Discount Badge: Huy hiệu được định vị tuyệt đối hiển thị phần trăm giảm giá. */}
                    <p className='absolute px-3 py-1 text-xs font-medium text-gray-800 bg-white rounded-full top-4 left-4'>{item.priceOff}% OFF</p>
                    
                    {/* Offer Details */}
                    <div>
                        <p className='text-2xl font-medium font-[playfair]'>{item.title}</p>
                        <p>{item.description}</p>
                        <p className='mt-3 text-xs text-white/70'>Expires {item.expiryDate}</p>
                    </div>

                    {/* View Offer Button */}
                    <button className='flex items-center gap-2 mt-4 mb-5 font-medium cursor-pointer'>
                        View Offers
                        <img className='transition-all invert group-hover:translate-x-1' src={assets.arrowIcon} alt="arrow-icon" />
                    </button>
                </div>
            ))}
        </div>
    </div>
  )
}

export default ExclusiveOffers

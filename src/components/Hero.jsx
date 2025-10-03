import React from 'react'

const Hero = () => {

  return (
    // Main Hero Container: Một div toàn màn hình (`h-screen`) hoạt động như một biểu ngữ anh hùng.
    // - `flex ...`: Sử dụng flexbox để căn giữa nội dung theo chiều dọc và chiều ngang.
    // - `bg-[url(...)]`: Đặt hình ảnh nền.
    // - `bg-no-repeat bg-cover bg-center`: Đảm bảo hình ảnh nền bao phủ toàn bộ khu vực, không lặp lại và được căn giữa.
    <div className='flex flex-col items-center justify-center px-6 text-white md:px-16 lg:px-24 xl:px-32 bg-[url("/src/assets/heroImage.png")] bg-no-repeat bg-cover bg-center h-screen'>
        
        {/* Tagline/Badge: Một huy hiệu nhỏ, được tạo kiểu để làm nổi bật một khẩu hiệu ngắn. */}
        <p className='bg-[#49b9ff]/50 px-3.5 py-1 rounded-full mt-14'>The Ultimate Hoetl Experience</p>
        
        {/* Main Heading: Tiêu đề chính, lớn và đậm để thu hút sự chú ý.
            - `font-[playfair]`: Sử dụng một phông chữ tùy chỉnh để tạo kiểu.
            - `text-2xl md:text-5xl`: Kích thước phông chữ đáp ứng cho các màn hình khác nhau. */}
        <h1 className='font-[playfair] text-2xl md:text-5xl md:text-[43px] md:leading-[49px] font-bold md:font-extrabold max-w-5xl mt-4'>Discover Perfect Gateway Destination</h1>
        
        {/* Description: Một đoạn văn bản mô tả cung cấp thêm bối cảnh.
            - `max-w-4xl`: Giới hạn chiều rộng của văn bản để dễ đọc.
            - `text-zinc-200`: Sử dụng màu xám nhạt để tạo độ tương phản nhẹ với tiêu đề. */}
        <p className='max-w-4xl mt-2 text-sm md:text-base text-zinc-200'>Offering elegance, comfort, and top-tier service, this hotel provides a refined experience for discerning travelers. With upscale rooms, fine dining, spa facilities, and personalized attention, every stay is designed to be exceptional and memorable.</p>     
    
    </div>
  )
}

export default Hero

import React from 'react'

// Title Component: Một thành phần có thể tái sử dụng cao để hiển thị tiêu đề và phụ đề của một phần.
// Props:
// - title: Văn bản cho tiêu đề chính (h1).
// - subTitle: Văn bản cho đoạn mô tả bên dưới tiêu đề.
// - align: Tùy chọn. Nếu là 'left', văn bản sẽ được căn trái trên màn hình lớn hơn. Mặc định là căn giữa.
// - font: Tùy chọn. Cho phép ghi đè lớp phông chữ mặc định cho tiêu đề.
const Title = ({title, subTitle, align, font}) => {
  return (
    // Main Container: Một container flex để sắp xếp tiêu đề và phụ đề.
    // - Căn lề có điều kiện: Áp dụng các lớp căn trái nếu prop `align` là "left".
    <div className={`flex flex-col justify-center items-center text-center ${align === "left" && "md:items-start md:text-left"}`}>
        
        {/* Main Title (h1): Hiển thị tiêu đề chính.
            - Phông chữ có điều kiện: Sử dụng phông chữ được cung cấp qua prop `font` hoặc mặc định là "font-[playfair]". */}
        <h1 className={`text-4xl md:text-[40px] ${font || "font-[playfair]"}`}>{title}</h1>
        
        {/* Subtitle (p): Hiển thị văn bản phụ đề với chiều rộng tối đa để dễ đọc. */}
        <p className='max-w-2xl mt-2 text-sm md:text-base text-gray-500/90'>{subTitle}</p>
    </div>
  )
}

export default Title

import React from 'react'
import { assets } from '../assets/assets'


// StarRating Component: Một thành phần có thể tái sử dụng để hiển thị xếp hạng bằng sao.
// Props:
// - rating: Một số từ 1 đến 5 để xác định số sao sẽ được tô đầy. Mặc định là 4.
const StarRating = ({rating = 4}) => {
  return (
    // Sử dụng React Fragment vì chúng ta đang trả về một danh sách các phần tử liền kề.
    <>
      {/* Logic để hiển thị 5 ngôi sao.
          - `Array(5).fill('')`: Tạo một mảng trống với 5 vị trí để lặp qua.
          - `.map((_, index) => ...)`: Lặp 5 lần, với `index` từ 0 đến 4. */}
      {Array(5).fill('').map((_, index) => (
          // Đối với mỗi lần lặp, hiển thị một hình ảnh ngôi sao.
          // - `key={index}`: Cung cấp một khóa duy nhất cho mỗi phần tử trong danh sách.
          // - `src`: Logic có điều kiện để chọn hình ảnh ngôi sao.
          //   - Nếu `rating` (ví dụ: 4) lớn hơn `index` (ví dụ: 0, 1, 2, 3), hiển thị ngôi sao được tô đầy.
          //   - Nếu `rating` không lớn hơn `index` (ví dụ: 4 > 4 là false), hiển thị ngôi sao chỉ có viền.
          <img key={index} src={rating > index ? assets.starIconFilled : assets.starIconOutlined} alt="star-icon" className='w-4 h-4' />
      ))}
    </>
  )
}

export default StarRating

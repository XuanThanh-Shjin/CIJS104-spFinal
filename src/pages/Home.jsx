import React from 'react'
// Import các thành phần section chính sẽ được sử dụng để xây dựng trang chủ.
import Hero from '../components/Hero'
import FeaturedDestination from '../components/FeaturedDestination'
import ExclusiveOffers from '../components/ExclusiveOffers'
import Testimonial from '../components/Testimonial'
import NewLetter from '../components/NewLetter'

// Home Page Component: Thành phần này đóng vai trò là container cho trang chủ.
// Chức năng chính của nó là lắp ráp các thành phần section khác nhau theo một thứ tự cụ thể.
const Home = () => {
  return (
    // Sử dụng React Fragment để nhóm các thành phần lại với nhau mà không cần thêm một nút DOM thừa.
    <>
        {/* 1. Hero Section: Phần giới thiệu chính ở đầu trang. */}
        <Hero />

        {/* 2. Featured Destination Section: Hiển thị các khách sạn nổi bật. */}
        <FeaturedDestination />

        {/* 3. Exclusive Offers Section: Hiển thị các ưu đãi đặc biệt. */}
        <ExclusiveOffers />

        {/* 4. Testimonial Section: Hiển thị đánh giá của khách hàng. */}
        <Testimonial />

        {/* 5. Newsletter Section: Phần đăng ký nhận bản tin. */}
        <NewLetter />
    </>
  )
}

export default Home

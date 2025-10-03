// React & Router Imports: Import React và các thành phần cần thiết từ react-router-dom để quản lý định tuyến.
import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

// Page Imports: Import tất cả các thành phần trang chính.
import Home from './pages/Home';
import AllRooms from './pages/AllRooms';
import RoomDetails from './pages/RoomDetails';
import MyBookings from './pages/MyBookings';
import Experience from './pages/Experience';
import About from './pages/About';

// Component Imports: Import các thành phần tái sử dụng như Navbar và Footer.
import Footer from './components/Footer';
import Nav from './components/Navbar';
import HotelRegister from './components/HotelRegister';

// Hotel Owner Imports: Import các thành phần và trang dành riêng cho khu vực của chủ khách sạn.
import Layout from './pages/HotelOwner/Layout';
import AddRoom from './pages/HotelOwner/AddRoom';
import Dashboard from './pages/HotelOwner/Dashboard';
import ListRoom from './pages/HotelOwner/ListRoom';


const App = () => {

  // Location Hook: Sử dụng hook useLocation để lấy đối tượng vị trí hiện tại.
  // isOwnerPath: Một biến boolean kiểm tra xem URL hiện tại có chứa 'owner' hay không.
  // Điều này được sử dụng để hiển thị có điều kiện các thành phần giao diện người dùng.
  const isOwnerPath = useLocation().pathname.includes('owner');

  // (Commented Out) State for Hotel Registration Modal:
  // Trạng thái và hàm này có thể được sử dụng để bật/tắt một modal đăng ký khách sạn.
  // const [isHotelRegisterOpen, setIsHotelRegisterOpen] = useState(false);
  // const toggleHotelRegister = () => {
  //   setIsHotelRegisterOpen(!isHotelRegisterOpen);
  // }

  return (
    <div>
      {/* Conditional Navbar: Chỉ hiển thị thanh điều hướng chính nếu không phải là đường dẫn của chủ khách sạn.
          Khu vực của chủ khách sạn có thể có thanh điều hướng riêng trong thành phần Layout của nó. */}
      {!isOwnerPath && <Nav />}

      {/* (Disabled) Hotel Register Component: Thành phần này hiện đang bị vô hiệu hóa.
          Nó có thể được kích hoạt trong tương lai để hiển thị một biểu mẫu đăng ký. */}
      {false && <HotelRegister />}

      {/* Main Content Area: Một div bao bọc nội dung chính của trang,
          đảm bảo chiều cao tối thiểu để duy trì bố cục nhất quán. */}
      <div className='min-h-[70vh]'>
        <Routes>
          {/* Public Routes: Các tuyến đường có thể truy cập bởi tất cả người dùng. */}
          <Route path='/' element={<Home />} />
          <Route path='/rooms' element={<AllRooms />} />
          <Route path='/rooms/:id' element={<RoomDetails />} />
          <Route path='/my-bookings' element={<MyBookings />} />
          <Route path='/experience' element={<Experience />} />
          <Route path='/about' element={<About />} />

          {/* Nested Owner Routes: Các tuyến đường dành riêng cho chủ khách sạn, được nhóm dưới một Layout chung. */}
          <Route path='/owner' element={<Layout />}>
            {/* Index Route: Tuyến đường mặc định cho /owner, hiển thị Dashboard. */}
            <Route index element={<Dashboard />} />
            {/* Sub-routes: Các tuyến đường con cho việc thêm và liệt kê phòng. */}
            <Route path='add-room' element={<AddRoom />} />
            <Route path='list-room' element={<ListRoom />} />
          </Route>
        </Routes>
      </div>

      {/* Footer: Chân trang được hiển thị trên tất cả các trang. */}
      <Footer />
    </div>
  )
}

export default App

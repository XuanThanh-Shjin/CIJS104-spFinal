// React Imports: Import các thư viện cần thiết từ React.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Styling: Import tệp CSS chính cho toàn bộ ứng dụng.
import './index.css'

// App Component: Import thành phần gốc của ứng dụng.
import App from './App.jsx'

// Routing: Import BrowserRouter để quản lý định tuyến phía máy khách.
import { BrowserRouter } from 'react-router-dom'

// Authentication: Import ClerkProvider để quản lý xác thực người dùng.
import { ClerkProvider } from '@clerk/clerk-react'


// Clerk Publishable Key: Lấy khóa có thể xuất bản của Clerk từ các biến môi trường.
// Khóa này rất quan trọng để kết nối frontend với dịch vụ Clerk của bạn.
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

// Environment Variable Check: Đảm bảo rằng khóa Clerk đã được đặt trong tệp .env.
// Nếu không, một lỗi sẽ được ném ra để ngăn ứng dụng chạy mà không có cấu hình xác thực phù hợp.
if (!PUBLISHABLE_KEY) {
  throw new Error('Add your Clerk Publishable Key to the .env file')
}

// Render App: Hiển thị ứng dụng React vào DOM.
// - `ClerkProvider`: Bao bọc ứng dụng để cung cấp bối cảnh xác thực và các hook.
//   - `publishableKey`: Cung cấp khóa API Clerk.
//   - `afterSignOutUrl`: Chuyển hướng người dùng đến trang chủ sau khi đăng xuất.
// - `BrowserRouter`: Cho phép định tuyến phía máy khách trong ứng dụng.
// - `App`: Thành phần gốc nơi tất cả các thành phần khác được hiển thị.
createRoot(document.getElementById('root')).render(
  <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  </ClerkProvider>
)

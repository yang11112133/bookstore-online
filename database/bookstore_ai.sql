-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th6 01, 2026 lúc 01:32 PM
-- Phiên bản máy phục vụ: 9.3.0
-- Phiên bản PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `bookstore`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `books`
--

CREATE TABLE `books` (
  `id` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `author` varchar(150) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `price` decimal(12,2) NOT NULL,
  `description` text,
  `image_url` varchar(500) DEFAULT NULL,
  `stock` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `sale_price` decimal(12,2) DEFAULT NULL,
  `sold_quantity` int DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Đang đổ dữ liệu cho bảng `books`
--

INSERT INTO `books` (`id`, `title`, `author`, `category`, `price`, `description`, `image_url`, `stock`, `created_at`, `sale_price`, `sold_quantity`) VALUES
(1, 'Đắc Nhân Tâm', 'Dale Carnegie', 'Kỹ năng sống', 86000.00, 'Cuốn sách kinh điển về nghệ thuật giao tiếp và ứng xử.', 'https://picsum.photos/300/420?random=1', 50, '2026-04-27 01:25:23', NULL, 7),
(2, 'Nhà Giả Kim', 'Paulo Coelho', 'Tiểu thuyết', 79000.00, 'Câu chuyện truyền cảm hứng về hành trình theo đuổi ước mơ.', '/images/books/book-1780017685449.jpg', 26, '2026-04-27 01:25:23', NULL, 8),
(3, 'Tư Duy Nhanh Và Chậm', 'Daniel Kahneman', 'Kinh tế - Tư duy', 159000.00, 'Phân tích cách con người ra quyết định trong đời sống.', 'https://picsum.photos/300/420?random=3', 20, '2026-04-27 01:25:23', NULL, 5),
(4, 'Tuổi Trẻ Đáng Giá Bao Nhiêu', 'Rosie Nguyễn', 'Kỹ năng sống', 92000.00, 'Gợi mở cách học tập, trải nghiệm và phát triển bản thân.', 'https://picsum.photos/300/420?random=4', 40, '2026-04-27 01:25:23', NULL, 14),
(5, 'Dám Bị Ghét', 'Kishimi Ichiro', 'Tâm lý học', 99000.00, 'Góc nhìn tâm lý học ứng dụng giúp người đọc sống tự do hơn.', 'https://picsum.photos/300/420?random=5', 29, '2026-04-27 01:25:23', NULL, 11),
(6, 'Tắt Đèn', 'Ngô Tất Tố', 'Văn học', 65000.00, 'Tác phẩm văn học hiện thực Việt Nam phản ánh đời sống nông dân trước Cách mạng.', 'https://picsum.photos/seed/sach6/500/700', 35, '2026-04-27 02:43:14', NULL, 3),
(7, 'Lão Hạc', 'Nam Cao', 'Văn học', 55000.00, 'Tập truyện ngắn tiêu biểu của Nam Cao về số phận người nông dân nghèo.', 'https://picsum.photos/seed/sach7/500/700', 35, '2026-04-27 02:43:14', NULL, 3),
(8, 'Dế Mèn Phiêu Lưu Ký', 'Tô Hoài', 'Sách thiếu nhi', 75000.00, 'Tác phẩm thiếu nhi nổi tiếng kể về hành trình trưởng thành của Dế Mèn.', 'https://picsum.photos/seed/sach8/500/700', 35, '2026-04-27 02:43:14', NULL, 3),
(9, 'Cho Tôi Xin Một Vé Đi Tuổi Thơ', 'Nguyễn Nhật Ánh', 'Sách thiếu nhi', 90000.00, 'Tác phẩm nhẹ nhàng, gần gũi về ký ức tuổi thơ.', 'https://picsum.photos/seed/sach9/500/700', 35, '2026-04-27 02:43:14', NULL, 6),
(10, 'Đắc Nhân Tâm', 'Dale Carnegie', 'Tâm lý - Kỹ năng sống', 98000.00, 'Cuốn sách kinh điển về nghệ thuật giao tiếp và ứng xử.', 'https://picsum.photos/seed/sach10/500/700', 35, '2026-04-27 02:43:14', NULL, 3),
(12, 'Cha Mẹ Thay Đổi, Con Cái Thành Công', 'Nhiều tác giả', 'Nuôi dạy con', 95000.00, 'Sách chia sẻ phương pháp nuôi dạy con tích cực trong gia đình hiện đại.', 'https://picsum.photos/seed/sach12/500/700', 35, '2026-04-27 02:43:14', NULL, 4),
(13, 'Vô Cùng Tàn Nhẫn Vô Cùng Yêu Thương', 'Sara Imas', 'Nuôi dạy con', 120000.00, 'Góc nhìn thực tế về cách giáo dục con tự lập và có trách nhiệm.', 'https://picsum.photos/seed/sach13/500/700', 35, '2026-04-27 02:43:14', NULL, 1),
(14, 'Việt Nam Sử Lược', 'Trần Trọng Kim', 'Lịch sử', 135000.00, 'Tác phẩm khái quát lịch sử Việt Nam từ thời dựng nước đến cận đại.', 'https://picsum.photos/seed/sach14/500/700', 35, '2026-04-27 02:43:14', NULL, 2),
(15, 'Sử Việt - 12 Khúc Tráng Ca', 'Dũng Phan', 'Lịch sử', 145000.00, 'Sách kể lại các giai đoạn lịch sử Việt Nam bằng lối viết dễ tiếp cận.', 'https://picsum.photos/seed/sach15/500/700', 35, '2026-04-27 02:43:14', NULL, 5),
(16, 'Lược Sử Thế Giới', 'Nhiều tác giả', 'Tiểu sử - Hồi ký', 150000.00, 'Sách trình bày các sự kiện và nhân vật quan trọng trong lịch sử thế giới.', 'https://picsum.photos/seed/sach16/500/700', 28, '2026-04-27 02:43:14', NULL, 6),
(17, 'Steve Jobs', 'Walter Isaacson', 'Tiểu sử - Hồi ký', 220000.00, 'Cuốn tiểu sử nổi tiếng về nhà sáng lập Apple.', 'https://picsum.photos/seed/sach17/500/700', 28, '2026-04-27 02:43:14', NULL, 3),
(18, 'Sherlock Holmes Toàn Tập', 'Arthur Conan Doyle', 'Trinh thám', 250000.00, 'Tuyển tập truyện trinh thám kinh điển về thám tử Sherlock Holmes.', 'https://picsum.photos/seed/sach18/500/700', 28, '2026-04-27 02:43:14', 150000.00, 3),
(19, 'Án Mạng Trên Chuyến Tàu Tốc Hành Phương Đông', 'Agatha Christie', 'Trinh thám', 115000.00, 'Tiểu thuyết trinh thám nổi tiếng với thám tử Hercule Poirot.', 'https://picsum.photos/seed/sach19/500/700', 28, '2026-04-27 02:43:14', NULL, 4),
(20, 'Vũ Trụ Trong Vỏ Hạt Dẻ', 'Stephen Hawking', 'Khoa học', 160000.00, 'Sách phổ biến kiến thức khoa học về vũ trụ và vật lý hiện đại.', 'https://picsum.photos/seed/sach20/500/700', 28, '2026-04-27 02:43:14', NULL, 1),
(21, 'Lược Sử Thời Gian', 'Stephen Hawking', 'Khoa học', 155000.00, 'Tác phẩm khoa học nổi tiếng giải thích các vấn đề về vũ trụ học.', 'https://picsum.photos/seed/sach21/500/700', 28, '2026-04-27 02:43:14', NULL, 0),
(22, 'Toán 12 - Tập 1', 'Bộ Giáo dục và Đào tạo', 'Sách giáo khoa', 25000.00, 'Sách giáo khoa Toán lớp 12 phục vụ chương trình giáo dục phổ thông.', 'https://picsum.photos/seed/sach22/500/700', 28, '2026-04-27 02:43:14', NULL, 4),
(23, 'Toán 12 - Tập 2', 'Bộ Giáo dục và Đào tạo', 'Sách giáo khoa', 25000.00, 'Sách giáo khoa Toán lớp 12 tập 2.', 'https://picsum.photos/seed/sach23/500/700', 28, '2026-04-27 02:43:14', NULL, 3),
(24, 'Ngữ Văn 12 - Tập 1', 'Bộ Giáo dục và Đào tạo', 'Sách giáo khoa', 24000.00, 'Sách giáo khoa Ngữ Văn lớp 12 tập 1.', 'https://picsum.photos/seed/sach24/500/700', 28, '2026-04-27 02:43:14', NULL, 3),
(25, 'Ngữ Văn 12 - Tập 2', 'Bộ Giáo dục và Đào tạo', 'Sách giáo khoa', 24000.00, 'Sách giáo khoa Ngữ Văn lớp 12 tập 2.', 'https://picsum.photos/seed/sach25/500/700', 28, '2026-04-27 02:43:14', NULL, 2),
(26, 'Tiếng Anh 12', 'Bộ Giáo dục và Đào tạo', 'Sách giáo khoa', 32000.00, 'Sách giáo khoa Tiếng Anh lớp 12.', 'https://picsum.photos/seed/sach26/500/700', 40, '2026-04-27 02:43:14', NULL, 2),
(27, 'Vật Lí 12', 'Bộ Giáo dục và Đào tạo', 'Sách giáo khoa', 27000.00, 'Sách giáo khoa Vật Lí lớp 12.', 'https://picsum.photos/seed/sach27/500/700', 40, '2026-04-27 02:43:14', NULL, 3),
(28, 'Hóa Học 12', 'Bộ Giáo dục và Đào tạo', 'Sách giáo khoa', 27000.00, 'Sách giáo khoa Hóa Học lớp 12.', 'https://picsum.photos/seed/sach28/500/700', 40, '2026-04-27 02:43:14', NULL, 0),
(29, 'Sinh Học 12', 'Bộ Giáo dục và Đào tạo', 'Sách giáo khoa', 27000.00, 'Sách giáo khoa Sinh Học lớp 12.', 'https://picsum.photos/seed/sach29/500/700', 40, '2026-04-27 02:43:14', NULL, 0),
(30, 'Lịch Sử 12', 'Bộ Giáo dục và Đào tạo', 'Sách giáo khoa', 23000.00, 'Sách giáo khoa Lịch Sử lớp 12.', 'https://picsum.photos/seed/sach30/500/700', 40, '2026-04-27 02:43:14', NULL, 4),
(31, 'Địa Lí 12', 'Bộ Giáo dục và Đào tạo', 'Sách giáo khoa', 23000.00, 'Sách giáo khoa Địa Lí lớp 12.', 'https://picsum.photos/seed/sach31/500/700', 40, '2026-04-27 02:43:14', NULL, 2),
(32, 'Giáo Dục Kinh Tế Và Pháp Luật 12', 'Bộ Giáo dục và Đào tạo', 'Sách giáo khoa', 26000.00, 'Sách giáo khoa Giáo dục Kinh tế và Pháp luật lớp 12.', 'https://picsum.photos/seed/sach32/500/700', 40, '2026-04-27 02:43:14', NULL, 1),
(33, 'Tin Học 12', 'Bộ Giáo dục và Đào tạo', 'Sách giáo khoa', 28000.00, 'Sách giáo khoa Tin Học lớp 12.', 'https://picsum.photos/seed/sach33/500/700', 40, '2026-04-27 02:43:14', NULL, 3),
(34, 'Bài Tập Toán 12', 'Nhiều tác giả', 'Sách tham khảo', 45000.00, 'Sách bài tập hỗ trợ ôn luyện kiến thức Toán lớp 12.', 'https://picsum.photos/seed/sach34/500/700', 40, '2026-04-27 02:43:14', NULL, 0),
(35, 'Bài Tập Ngữ Văn 12', 'Nhiều tác giả', 'Sách tham khảo', 42000.00, 'Sách tham khảo hỗ trợ học tốt Ngữ Văn lớp 12.', 'https://picsum.photos/seed/sach35/500/700', 40, '2026-04-27 02:43:14', NULL, 3),
(36, 'Chinh Phục Đề Thi THPT Quốc Gia Môn Toán', 'Nhiều tác giả', 'Luyện thi THPT Quốc Gia', 120000.00, 'Sách luyện thi THPT Quốc gia môn Toán theo chuyên đề.', 'https://picsum.photos/seed/sach36/500/700', 40, '2026-04-27 02:43:14', NULL, 4),
(37, 'Chinh Phục Đề Thi THPT Quốc Gia Môn Ngữ Văn', 'Nhiều tác giả', 'Luyện thi THPT Quốc Gia', 110000.00, 'Sách ôn thi THPT Quốc gia môn Ngữ Văn.', 'https://picsum.photos/seed/sach37/500/700', 40, '2026-04-27 02:43:14', NULL, 0),
(38, 'Chinh Phục Đề Thi THPT Quốc Gia Môn Tiếng Anh', 'Nhiều tác giả', 'Luyện thi THPT Quốc Gia', 125000.00, 'Sách luyện thi THPT Quốc gia môn Tiếng Anh.', 'https://picsum.photos/seed/sach38/500/700', 40, '2026-04-27 02:43:14', NULL, 3),
(39, 'Mega 2025 - Luyện Thi THPT Quốc Gia Môn Toán', 'Nhiều tác giả', 'Luyện thi THPT Quốc Gia', 159000.00, 'Sách tổng ôn kiến thức và luyện đề môn Toán.', 'https://picsum.photos/seed/sach39/500/700', 40, '2026-04-27 02:43:14', NULL, 0),
(40, 'Doraemon Tập 1', 'Fujiko F. Fujio', 'Doraemon', 25000.00, 'Truyện tranh thiếu nhi nổi tiếng về chú mèo máy Doraemon.', 'https://picsum.photos/seed/sach40/500/700', 60, '2026-04-27 02:43:14', NULL, 6),
(41, 'Doraemon Tập 2', 'Fujiko F. Fujio', 'Doraemon', 25000.00, 'Những câu chuyện vui nhộn giữa Doraemon và Nobita.', 'https://picsum.photos/seed/sach41/500/700', 60, '2026-04-27 02:43:14', NULL, 6),
(42, 'Thám Tử Lừng Danh Conan Tập 1', 'Gosho Aoyama', 'Conan', 25000.00, 'Truyện tranh trinh thám nổi tiếng về thám tử Conan.', 'https://picsum.photos/seed/sach42/500/700', 60, '2026-04-27 02:43:14', NULL, 3),
(43, 'Thám Tử Lừng Danh Conan Tập 2', 'Gosho Aoyama', 'Conan', 25000.00, 'Các vụ án ly kỳ được phá giải bởi Conan.', 'https://picsum.photos/seed/sach43/500/700', 60, '2026-04-27 02:43:14', NULL, 4),
(44, 'One Piece Tập 1', 'Eiichiro Oda', 'One Piece', 25000.00, 'Hành trình trở thành Vua Hải Tặc của Luffy và đồng đội.', 'https://picsum.photos/seed/sach44/500/700', 60, '2026-04-27 02:43:14', NULL, 2),
(45, 'One Piece Tập 2', 'Eiichiro Oda', 'One Piece', 25000.00, 'Cuộc phiêu lưu trên biển của băng Mũ Rơm.', 'https://picsum.photos/seed/sach45/500/700', 60, '2026-04-27 02:43:14', NULL, 5),
(46, 'Naruto Tập 1', 'Masashi Kishimoto', 'Naruto', 25000.00, 'Câu chuyện về cậu bé ninja Naruto với ước mơ trở thành Hokage.', 'https://picsum.photos/seed/sach46/500/700', 60, '2026-04-27 02:43:14', NULL, 7),
(47, 'Naruto Tập 2', 'Masashi Kishimoto', 'Naruto', 25000.00, 'Hành trình rèn luyện và trưởng thành của Naruto.', 'https://picsum.photos/seed/sach47/500/700', 60, '2026-04-27 02:43:14', NULL, 4),
(48, 'Dragon Ball Tập 1', 'Akira Toriyama', 'Dragon Ball', 25000.00, 'Truyện tranh hành động, phiêu lưu nổi tiếng về Songoku.', 'https://picsum.photos/seed/sach48/500/700', 60, '2026-04-27 02:43:14', NULL, 4),
(49, 'Dragon Ball Tập 2', 'Akira Toriyama', 'Dragon Ball', 25000.00, 'Những cuộc phiêu lưu tìm ngọc rồng của Songoku.', 'https://picsum.photos/seed/sach49/500/700', 60, '2026-04-27 02:43:14', NULL, 8),
(50, 'Jujutsu Kaisen Tập 1', 'Gege Akutami', 'Manga - Comic', 30000.00, 'Truyện tranh hành động giả tưởng về chú thuật sư.', 'https://picsum.photos/seed/sach50/500/700', 60, '2026-04-27 02:43:14', NULL, 9),
(51, 'Thanh Gươm Diệt Quỷ Tập 1', 'Koyoharu Gotouge', 'Manga - Comic', 30000.00, 'Câu chuyện về Tanjiro trên hành trình diệt quỷ.', 'https://picsum.photos/seed/sach51/500/700', 60, '2026-04-27 02:43:14', NULL, 2),
(52, 'Marketing Căn Bản', 'Trần Minh Đạo', 'Marketing', 120000.00, 'Giáo trình trình bày các kiến thức nền tảng về marketing.', 'https://picsum.photos/seed/sach52/500/700', 25, '2026-04-27 02:43:14', NULL, 6),
(53, 'Quản Trị Marketing', 'Philip Kotler', 'Marketing', 180000.00, 'Sách kinh điển về quản trị marketing trong doanh nghiệp.', '/images/books/book-1780019362705.jpg', 25, '2026-04-27 02:43:14', NULL, 5),
(54, 'Nguyên Lý Marketing', 'Philip Kotler, Gary Armstrong', 'Marketing', 200000.00, 'Tài liệu nền tảng về nguyên lý và hoạt động marketing.', '/images/books/book-1780019351138.jpg', 25, '2026-04-27 02:43:14', NULL, 5),
(55, 'Quản Trị Học', 'Nhiều tác giả', 'Quản trị', 135000.00, 'Sách cung cấp kiến thức cơ bản về quản trị tổ chức và doanh nghiệp.', '/images/books/book-1780019342839.jpg', 25, '2026-04-27 02:43:14', NULL, 2),
(56, 'Quản Trị Chiến Lược', 'Nhiều tác giả', 'Quản trị', 150000.00, 'Sách trình bày cách xây dựng và triển khai chiến lược kinh doanh.', '/images/books/book-1780019332231.jpg', 25, '2026-04-27 02:43:14', NULL, 3),
(57, 'Tài Chính Cá Nhân Dành Cho Người Việt Nam', 'Lâm Minh Chánh', 'Tài chính cá nhân', 120000.00, 'Sách hướng dẫn quản lý tiền bạc và lập kế hoạch tài chính cá nhân.', '/images/books/book-1780019321587.jpg', 24, '2026-04-27 02:43:14', NULL, 3),
(58, 'Người Giàu Có Nhất Thành Babylon', 'George S. Clason', 'Tài chính cá nhân', 89000.00, 'Cuốn sách kinh điển về tư duy tài chính cá nhân.', '/images/books/book-1780019291893.jpg', 25, '2026-04-27 02:43:14', NULL, 6),
(59, 'Cha Giàu Cha Nghèo', 'Robert T. Kiyosaki', 'Tài chính cá nhân', 120000.00, 'Sách về tư duy tài chính, đầu tư và quản lý tiền bạc.', '/images/books/book-1780019279211.jpg', 25, '2026-04-27 02:43:14', 110000.00, 4),
(60, 'Khởi Nghiệp Tinh Gọn', 'Eric Ries', 'Khởi nghiệp', 145000.00, 'Sách hướng dẫn phương pháp xây dựng startup hiệu quả.', '/images/books/book-1780019010269.jpg', 24, '2026-04-27 02:43:14', NULL, 4);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `book_reviews`
--

CREATE TABLE `book_reviews` (
  `id` int NOT NULL,
  `book_id` int NOT NULL,
  `user_id` int DEFAULT NULL,
  `full_name` varchar(100) NOT NULL,
  `rating` int NOT NULL,
  `comment` text NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cart_items`
--

CREATE TABLE `cart_items` (
  `id` int NOT NULL,
  `user_id` int NOT NULL,
  `book_id` int NOT NULL,
  `quantity` int NOT NULL DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `id` int NOT NULL,
  `user_id` int NOT NULL,
  `customer_name` varchar(100) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `address` varchar(255) NOT NULL,
  `city` varchar(100) DEFAULT NULL,
  `district` varchar(255) DEFAULT NULL,
  `note` text,
  `cart_items` json DEFAULT NULL,
  `voucher_code` varchar(50) DEFAULT NULL,
  `shipping_fee` int DEFAULT NULL,
  `total_amount` decimal(12,2) NOT NULL,
  `status` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `payment_method` varchar(50) DEFAULT 'cod',
  `payment_status` varchar(50) DEFAULT 'unpaid',
  `discount_amount` decimal(10,2) DEFAULT '0.00',
  `shipping_discount` decimal(10,2) DEFAULT '0.00'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Đang đổ dữ liệu cho bảng `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `customer_name`, `phone`, `email`, `address`, `city`, `district`, `note`, `cart_items`, `voucher_code`, `shipping_fee`, `total_amount`, `status`, `created_at`, `payment_method`, `payment_status`, `discount_amount`, `shipping_discount`) VALUES
(1, 1, 'hà yang', '0508448', NULL, 'abc', NULL, NULL, NULL, NULL, NULL, NULL, 79000.00, 'paid', '2026-04-27 01:39:44', 'cod', 'paid', 0.00, 0.00),
(2, 1, 'yang', '23', NULL, '22', NULL, NULL, NULL, NULL, NULL, NULL, 198000.00, 'paid', '2026-04-27 01:53:18', 'cod', 'paid', 0.00, 0.00),
(3, 3, 'yang', '012344567', NULL, 'abc', NULL, NULL, NULL, NULL, NULL, NULL, 150000.00, 'paid', '2026-04-28 01:54:14', 'cod', 'paid', 0.00, 0.00),
(4, 3, 'hà giang', '06477388', NULL, 'abc', NULL, NULL, NULL, NULL, NULL, NULL, 265000.00, 'paid', '2026-05-04 02:48:47', 'cod', 'paid', 0.00, 0.00),
(5, 3, 'yang', '0222544', NULL, 'tịnh khê', NULL, NULL, NULL, NULL, NULL, NULL, 3201400.00, 'paid', '2026-05-04 02:54:43', 'cod', 'paid', 0.00, 0.00),
(6, 4, 'yang', '076644', NULL, 'tịnh hòa', NULL, NULL, NULL, NULL, NULL, NULL, 360000.00, 'paid', '2026-05-04 03:05:13', 'cod', 'paid', 0.00, 0.00),
(7, 3, 'hg', '0000', NULL, 'abcc', NULL, NULL, NULL, NULL, NULL, NULL, 120000.00, 'cancelled', '2026-05-05 02:51:12', 'cod', 'cancelled', 0.00, 0.00),
(8, 3, 'hy', '88988', NULL, 'nguyễn nhạc', NULL, NULL, NULL, NULL, NULL, NULL, 280070.00, 'paid', '2026-05-05 03:38:27', 'cod', 'paid', 0.00, 0.00),
(9, 3, 'y', '23', NULL, 'fff', NULL, NULL, NULL, NULL, NULL, NULL, 1289000.00, 'paid', '2026-05-17 13:45:00', 'cod', 'paid', 0.00, 0.00),
(10, 3, 'yang', '03488835', 'yang@gmail.com', '49', 'Hanoi', 'nguyễn nhạc', 'none', '[{\"id\": 18, \"price\": \"145000.00\", \"title\": \"Khởi Nghiệp Tinh Gọn\", \"author\": \"Eric Ries\", \"book_id\": 60, \"category\": \"Khởi nghiệp\", \"quantity\": 2, \"image_url\": \"/images/khoi_nghiep_tinh_gon.jpg\"}, {\"id\": 19, \"price\": \"120000.00\", \"title\": \"Cha Giàu Cha Nghèo\", \"author\": \"Robert T. Kiyosaki\", \"book_id\": 59, \"category\": \"Tài chính cá nhân\", \"quantity\": 1, \"image_url\": \"/images/cha_giau_cha_ngheo.jpg\"}, {\"id\": 20, \"price\": \"89000.00\", \"title\": \"Người Giàu Có Nhất Thành Babylon\", \"author\": \"George S. Clason\", \"book_id\": 58, \"category\": \"Tài chính cá nhân\", \"quantity\": 1, \"image_url\": \"/images/nguoi_giau_co.jpg\"}]', '', 20000, 519000.00, 'paid', '2026-05-18 02:45:13', 'cod', 'pending', 0.00, 0.00),
(11, 3, 'yang', '011111', 'yang@gmail.com', '49', 'Hanoi', 'nguyễn nhạc', 'none', '[{\"id\": 18, \"price\": \"145000.00\", \"title\": \"Khởi Nghiệp Tinh Gọn\", \"author\": \"Eric Ries\", \"book_id\": 60, \"category\": \"Khởi nghiệp\", \"quantity\": 2, \"image_url\": \"/images/khoi_nghiep_tinh_gon.jpg\"}, {\"id\": 19, \"price\": \"120000.00\", \"title\": \"Cha Giàu Cha Nghèo\", \"author\": \"Robert T. Kiyosaki\", \"book_id\": 59, \"category\": \"Tài chính cá nhân\", \"quantity\": 2, \"image_url\": \"/images/cha_giau_cha_ngheo.jpg\"}, {\"id\": 20, \"price\": \"89000.00\", \"title\": \"Người Giàu Có Nhất Thành Babylon\", \"author\": \"George S. Clason\", \"book_id\": 58, \"category\": \"Tài chính cá nhân\", \"quantity\": 1, \"image_url\": \"/images/nguoi_giau_co.jpg\"}]', '', 20000, 639000.00, 'waiting_payment', '2026-05-18 13:01:19', 'cod', 'pending', 0.00, 0.00),
(12, 3, 'yang', '0848394', 'yang@gmail.com', '49', 'Hanoi', 'nguyễn nhạc', 'ko', '[{\"id\": 21, \"price\": \"99000.00\", \"title\": \"Dám Bị Ghét\", \"author\": \"Kishimi Ichiro\", \"book_id\": 5, \"category\": \"Tâm lý học\", \"quantity\": 1, \"image_url\": \"https://picsum.photos/300/420?random=5\"}]', '', 20000, 119000.00, 'pending', '2026-05-28 15:17:11', 'cod', 'pending', 0.00, 0.00),
(13, 3, 'yang', '0384342', 'yang@gmail.com', '49', 'Hanoi', 'nguyễn nhạc', '', '[{\"id\": 23, \"price\": 79000, \"stock\": 35, \"title\": \"Nhà Giả Kim\", \"author\": \"Paulo Coelho\", \"book_id\": 2, \"category\": \"Tiểu thuyết\", \"quantity\": 1, \"image_url\": \"https://picsum.photos/300/420?random=2\", \"productId\": 2, \"sold_quantity\": 22, \"original_price\": \"79000.00\"}]', '', 20000, 99000.00, 'paid', '2026-05-29 01:16:58', 'cod', 'paid', 0.00, 0.00),
(14, 3, 'hyang', '083297424', 'yang@gmail.com', '49', 'Hanoi', 'nguyễn nhạc', '', '[{\"id\": 23, \"price\": 79000, \"stock\": 34, \"title\": \"Nhà Giả Kim\", \"author\": \"Paulo Coelho\", \"book_id\": 2, \"category\": \"Tiểu thuyết\", \"quantity\": 2, \"image_url\": \"https://picsum.photos/300/420?random=2\", \"productId\": 2, \"sold_quantity\": 22, \"original_price\": \"79000.00\"}]', '', 20000, 178000.00, 'paid', '2026-05-29 01:19:22', 'cod', 'paid', 0.00, 0.00),
(15, 3, 'yanngg', '0832273', 'yang@gmail.com', '49 ', 'Hanoi', 'quy nhơn', '', '[{\"id\": 24, \"price\": 79000, \"stock\": 32, \"title\": \"Nhà Giả Kim\", \"author\": \"Paulo Coelho\", \"book_id\": 2, \"category\": \"Tiểu thuyết\", \"quantity\": 1, \"image_url\": \"/images/books/book-1780017685449.jpg\", \"productId\": 2, \"sold_quantity\": 24, \"original_price\": \"79000.00\"}]', '', 20000, 99000.00, 'paid', '2026-05-29 02:15:39', 'cod', 'paid', 0.00, 0.00),
(16, 3, 'yang', '0239834', 'yang@gmail,com', '133', 'Hanoi', '23', '', '[{\"id\": 24, \"price\": 79000, \"stock\": 31, \"title\": \"Nhà Giả Kim\", \"author\": \"Paulo Coelho\", \"book_id\": 2, \"category\": \"Tiểu thuyết\", \"quantity\": 1, \"image_url\": \"/images/books/book-1780017685449.jpg\", \"productId\": 2, \"sold_quantity\": 24, \"original_price\": \"79000.00\"}]', '', 20000, 99000.00, 'paid', '2026-05-29 02:16:12', 'vnpay-demo', 'paid', 0.00, 0.00),
(17, 3, 'th', '028392', 'yang@gmail,com', '133', 'Hanoi', '23', '', '[{\"id\": 24, \"price\": 79000, \"stock\": 30, \"title\": \"Nhà Giả Kim\", \"author\": \"Paulo Coelho\", \"book_id\": 2, \"category\": \"Tiểu thuyết\", \"quantity\": 1, \"image_url\": \"/images/books/book-1780017685449.jpg\", \"productId\": 2, \"sold_quantity\": 25, \"original_price\": \"79000.00\"}]', '', 20000, 99000.00, 'paid', '2026-05-29 02:20:58', 'vnpay-demo', 'paid', 0.00, 0.00),
(18, 3, 'yang', '0239234', 'yang@gmail,com', '133', 'Hanoi', '23', '', '[{\"id\": 24, \"price\": 79000, \"stock\": 29, \"title\": \"Nhà Giả Kim\", \"author\": \"Paulo Coelho\", \"book_id\": 2, \"category\": \"Tiểu thuyết\", \"quantity\": 1, \"image_url\": \"/images/books/book-1780017685449.jpg\", \"productId\": 2, \"sold_quantity\": 26, \"original_price\": \"79000.00\"}]', '', 20000, 99000.00, 'paid', '2026-05-29 11:34:29', 'vnpay-demo', 'paid', 0.00, 0.00),
(19, 3, 'yang', '037487834', 'yang@gmail,com', '133', 'Hanoi', '23', '', '[{\"id\": 25, \"price\": 79000, \"stock\": 28, \"title\": \"Nhà Giả Kim\", \"author\": \"Paulo Coelho\", \"book_id\": 2, \"category\": \"Tiểu thuyết\", \"quantity\": 1, \"image_url\": \"/images/books/book-1780017685449.jpg\", \"productId\": 2, \"sold_quantity\": 27, \"original_price\": \"79000.00\"}]', '', 20000, 99000.00, 'paid', '2026-05-31 12:24:35', 'vnpay-demo', 'paid', 0.00, 0.00),
(20, 3, 'yang', '0282442', 'yang@gmail,com', '133', 'Hanoi', '23', '', '[{\"id\": 25, \"price\": 79000, \"stock\": 28, \"title\": \"Nhà Giả Kim\", \"author\": \"Paulo Coelho\", \"book_id\": 2, \"category\": \"Tiểu thuyết\", \"quantity\": 1, \"image_url\": \"/images/books/book-1780017685449.jpg\", \"productId\": 2, \"sold_quantity\": 27, \"original_price\": \"79000.00\"}]', '', 20000, 99000.00, 'paid', '2026-05-31 12:27:56', 'vnpay-demo', 'paid', 0.00, 0.00),
(24, 4, 'yang', '029478243', 'gha24344@gmail.com', '49-Nguyễn Nhạc', 'Danang', 'Quy Nhơn', '', '[{\"id\": 27, \"price\": 145000, \"stock\": 25, \"title\": \"Khởi Nghiệp Tinh Gọn\", \"author\": \"Eric Ries\", \"book_id\": 60, \"category\": \"Khởi nghiệp\", \"quantity\": 1, \"image_url\": \"/images/books/book-1780019010269.jpg\", \"productId\": 60, \"sold_quantity\": 5, \"original_price\": \"145000.00\"}, {\"id\": 28, \"price\": 120000, \"stock\": 25, \"title\": \"Tài Chính Cá Nhân Dành Cho Người Việt Nam\", \"author\": \"Lâm Minh Chánh\", \"book_id\": 57, \"category\": \"Tài chính cá nhân\", \"quantity\": 1, \"image_url\": \"/images/books/book-1780019321587.jpg\", \"productId\": 57, \"sold_quantity\": 2, \"original_price\": \"120000.00\"}]', '  ', 15000, 280000.00, 'waiting_payment_confirm', '2026-06-01 10:05:25', 'online-demo', 'pending_confirm', 0.00, 0.00);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `order_details`
--

CREATE TABLE `order_details` (
  `id` int NOT NULL,
  `order_id` int NOT NULL,
  `book_id` int NOT NULL,
  `quantity` int NOT NULL,
  `price` decimal(12,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `order_items`
--

CREATE TABLE `order_items` (
  `id` int NOT NULL,
  `order_id` int NOT NULL,
  `book_id` int NOT NULL,
  `quantity` int NOT NULL,
  `price` decimal(12,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Đang đổ dữ liệu cho bảng `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `book_id`, `quantity`, `price`) VALUES
(1, 1, 2, 1, 79000.00),
(2, 2, 5, 2, 99000.00),
(3, 3, 56, 1, 150000.00),
(4, 4, 60, 1, 145000.00),
(5, 4, 52, 1, 120000.00),
(7, 6, 59, 3, 120000.00),
(8, 7, 57, 1, 120000.00),
(10, 8, 57, 1, 120000.00),
(11, 9, 60, 5, 145000.00),
(13, 9, 35, 2, 42000.00),
(14, 12, 5, 1, 99000.00),
(15, 13, 2, 1, 79000.00),
(16, 14, 2, 2, 79000.00),
(17, 15, 2, 1, 79000.00),
(18, 16, 2, 1, 79000.00),
(19, 17, 2, 1, 79000.00),
(20, 18, 2, 1, 79000.00),
(21, 19, 2, 1, 79000.00),
(22, 20, 2, 1, 79000.00),
(26, 24, 60, 1, 145000.00),
(27, 24, 57, 1, 120000.00);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `id` int NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','admin') DEFAULT 'user',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `full_name`, `email`, `password`, `role`, `created_at`) VALUES
(1, 'yang', 'yang@gmail.com', '$2a$10$mV1L1FYY6.JE3Cv.77Ec4uzBiH.uQNTvL2Gqxf80pCXV4Jw/PnfE.', 'user', '2026-04-27 01:38:57'),
(3, 'Admin', 'admin@gmail.com', '$2a$10$D25bHe4ZNbD6KmepKg2vkujy5.8ZlrHPDt5rwmk7mVt/AjLdypUCa', 'admin', '2026-04-27 02:05:08'),
(4, 'Phùng Hà Giang', 'gha24344@gmail.com', '', 'user', '2026-04-27 03:27:13');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `vouchers`
--

CREATE TABLE `vouchers` (
  `id` int NOT NULL,
  `code` varchar(50) NOT NULL,
  `name` varchar(255) NOT NULL,
  `type` enum('discount','shipping') DEFAULT 'discount',
  `discount_amount` decimal(12,2) DEFAULT '0.00',
  `min_order_amount` decimal(12,2) DEFAULT '0.00',
  `expires_at` date DEFAULT NULL,
  `is_active` tinyint DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `discount_type` enum('fixed','percent','free_shipping') DEFAULT 'fixed',
  `discount_percent` int DEFAULT '0',
  `max_discount_amount` decimal(10,2) DEFAULT '0.00',
  `start_date` datetime DEFAULT NULL,
  `usage_limit` int DEFAULT '100',
  `used_count` int DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Đang đổ dữ liệu cho bảng `vouchers`
--

INSERT INTO `vouchers` (`id`, `code`, `name`, `type`, `discount_amount`, `min_order_amount`, `expires_at`, `is_active`, `created_at`, `discount_type`, `discount_percent`, `max_discount_amount`, `start_date`, `usage_limit`, `used_count`) VALUES
(1, 'SALE70K', 'Mã Giảm 70K - Toàn Sàn', 'discount', 70000.00, 999000.00, '2026-05-31', 1, '2026-05-04 03:20:53', 'fixed', 0, 0.00, NULL, 100, 0),
(2, 'SALE30K', 'Mã Giảm 30K - Toàn Sàn', 'discount', 30000.00, 499000.00, '2026-05-31', 1, '2026-05-04 03:20:53', 'fixed', 0, 0.00, NULL, 100, 0),
(3, 'FREESHIP15K', 'Mã Freeship 15K', 'shipping', 15000.00, 200000.00, '2026-05-31', 1, '2026-05-04 03:20:53', 'fixed', 0, 0.00, NULL, 100, 0),
(4, 'BOOK20K', 'Giảm 20K cho đơn từ 150K', 'discount', 20000.00, 150000.00, '2026-12-31', 1, '2026-05-31 13:22:13', 'fixed', 0, 0.00, '2026-05-31 20:22:13', 100, 0),
(5, 'SALE10', 'Giảm 10% tối đa 50K', 'discount', 0.00, 200000.00, '2026-12-31', 1, '2026-05-31 13:22:13', 'percent', 10, 50000.00, '2026-05-31 20:22:13', 100, 0),
(6, 'FREESHIP', 'Miễn phí vận chuyển', 'discount', 0.00, 100000.00, '2026-12-31', 1, '2026-05-31 13:22:13', 'free_shipping', 0, 30000.00, '2026-05-31 20:22:13', 200, 0),
(7, 'VIP50K', 'Giảm 50K cho đơn từ 500K', 'discount', 50000.00, 500000.00, '2026-12-31', 1, '2026-05-31 13:22:13', 'fixed', 0, 0.00, '2026-05-31 20:22:13', 50, 0),
(8, 'G17', 'Giảm giá 17%', 'discount', 0.00, 100000.00, '2026-06-26', 1, '2026-06-01 06:11:14', 'percent', 17, 0.00, NULL, 100, 0);

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `books`
--
ALTER TABLE `books`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `book_reviews`
--
ALTER TABLE `book_reviews`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `book_id` (`book_id`);

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Chỉ mục cho bảng `order_details`
--
ALTER TABLE `order_details`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `book_id` (`book_id`);

--
-- Chỉ mục cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `book_id` (`book_id`);

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Chỉ mục cho bảng `vouchers`
--
ALTER TABLE `vouchers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `code` (`code`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `books`
--
ALTER TABLE `books`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=62;

--
-- AUTO_INCREMENT cho bảng `book_reviews`
--
ALTER TABLE `book_reviews`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT cho bảng `order_details`
--
ALTER TABLE `order_details`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT cho bảng `vouchers`
--
ALTER TABLE `vouchers`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  ADD CONSTRAINT `cart_items_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `cart_items_ibfk_2` FOREIGN KEY (`book_id`) REFERENCES `books` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `order_details`
--
ALTER TABLE `order_details`
  ADD CONSTRAINT `order_details_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_details_ibfk_2` FOREIGN KEY (`book_id`) REFERENCES `books` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`book_id`) REFERENCES `books` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

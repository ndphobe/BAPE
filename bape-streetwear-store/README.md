# APE DISTRICT — Men's T-Shirts Demo

Website thương mại điện tử streetwear gồm 8 sản phẩm, viết bằng HTML5, CSS3 và Vanilla JavaScript.

## Chạy website

Mở thư mục bằng VS Code, sau đó mở `index.html` bằng Live Server. Bạn cũng có thể nhấp đúp `index.html` để chạy trực tiếp.

## Cách thay ảnh sản phẩm

1. Tạo thư mục `assets/products` trong project.
2. Chép ảnh sản phẩm vào thư mục đó.
3. Mở `script.js`.
4. Tìm dòng `THAY ẢNH SẢN PHẨM ... Ở ĐÂY`.
5. Thay hai đường dẫn trong `images`:

```js
images: [
  "assets/products/tee-01-front.jpg", // ảnh chính
  "assets/products/tee-01-back.jpg"   // ảnh hover
]
```

Nên dùng ảnh cùng tỷ lệ, khuyến nghị 1200 × 1440 px.

## Chức năng

- 8 sản phẩm T-shirt.
- Hover đổi ảnh trước/sau.
- Lọc theo style, size và giá.
- Tìm kiếm, sắp xếp.
- Wishlist lưu bằng LocalStorage.
- Chọn size và thêm vào giỏ.
- Mini cart drawer, chỉnh số lượng, xóa sản phẩm.
- Quick View modal.
- Responsive cho máy tính và điện thoại.

Lưu ý: đây là bản demo độc lập lấy cảm hứng từ phong cách streetwear; không thuộc hoặc đại diện cho BAPE.

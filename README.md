# Sắc Hoa Tử Thần

## 1. Mô tả dự án

Website giới thiệu các loài hoa đẹp nhưng nguy hiểm, giúp người xem khám phá từng loài hoa và tra cứu thông tin an toàn.

Đây là website tĩnh bằng HTML/CSS/JavaScript, dữ liệu loài hoa nằm trong thư mục dự án, không có backend và không có database. Python hoặc XAMPP/Apache chỉ đóng vai trò máy chủ local để trình duyệt tải các file của website.

Các quy tắc chính của dự án được ghi trong `context.md`, gồm:

- Trang chủ và trang Hoa Linh Lan có thiết kế giống 100% với hình trong thư mục `reference-images`.
- Ở Trang chủ, bấm "Tìm hiểu thêm" dưới từng loài hoa sẽ load qua trang loài hoa tương ứng, giống với việc chọn loài hoa đó trong dropdown "Các loài hoa" trên navbar.
- Dự án được chia thành các folder đúng cấu trúc web chuyên nghiệp, dễ làm, dễ sửa và dễ bảo trì.
- Bấm vào một mục trên navbar sẽ load trang mới chồng lên tab hiện tại và trang mới có nút quay về.
- Hình ảnh, nguồn font, icon, thư viện và mọi source sử dụng cho website đều lưu trong thư mục dự án, không để source trên mạng và không nhúng link/CDN bên ngoài.
- Tên folder và tên file dùng tiếng Anh; comment trong code dùng tiếng Việt.
- Mỗi lần tạo mới hoặc sửa chữa dự án đều phải cập nhật cả `README.md` và `project-log.md` ngay trong lần tạo/sửa đó.

Trạng thái hiện tại: đã tạo `index.html` Trang chủ và `src/pages/species-detail.html` trang chi tiết loài hoa; nút "Tìm hiểu thêm" và dropdown "Các loài hoa" đã load trang loài tương ứng trên cùng tab, trang chi tiết có nút Quay lại. Trang Độc tính và Xử lý y tế đã được tạo; các trang Văn hóa và Tìm kiếm chưa được tạo.

## 2. Cấu trúc dự án

Cấu trúc hiện tại:

```text
001_Website_Sac-hoa-tu-than/
├── .gitignore
├── index.html
├── README.md
├── context.md
├── project-log.md
├── public/
│   └── favicon.svg
├── reference-images/
│   ├── Home page.webp
│   └── Lily of the valley page.webp
└── src/
    ├── components/
    │   ├── header.html
    │   └── footer.html
    ├── assets/
    │   ├── fonts/
    │   │   ├── noto-sans-regular.woff2
    │   │   ├── noto-sans-semibold.woff2
    │   │   ├── noto-serif-display-semibold.woff2
    │   │   ├── noto-serif-italic.woff2
    │   │   ├── noto-serif-regular.woff2
    │   │   └── noto-serif-semibold.woff2
    │   └── images/
    │       ├── image-sources.md
    │       ├── species-detail/
│       │   ├── anatomical-heart.webp
│       │   └── lily-of-the-valley-botanical.webp
│       ├── home/
    │       │   ├── botanical-branch-cream.webp
    │       │   ├── botanical-branch-left.webp
    │       │   ├── hero-lily-of-the-valley.webp
    │       │   └── why-dangerous-hydrangea.webp
    │       └── species/
    │           ├── angel-trumpet-card.webp
    │           ├── hydrangea-card.webp
    │           ├── lily-of-the-valley-card.webp
    │           └── wisteria-card.webp
    ├── components/
    │   ├── header.html
    │   └── footer.html
    ├── css/
    │   ├── base.css
    │   ├── culture.css
    │   ├── footer.css
    │   ├── home.css
    │   ├── medical-care.css
    │   ├── navbar.css
    │   ├── species-card.css
    │   ├── species-detail.css
    │   ├── tokens.css
    │   └── toxicity.css
    ├── data/
    │   ├── species.json
    │   ├── species-detail.json
    │   └── toxicity.json
    ├── js/
    │   ├── home.js
    │   ├── navbar.js
    │   ├── species-detail.js
    │   └── toxicity.js
    └── pages/
        ├── culture.html
        ├── medical-care.html
        ├── species-detail.html
        └── toxicity.html
```

Ý nghĩa từng phần:

- `.gitignore`: loại `reference-images/`, `context.md` và `project-log.md` khỏi Git/GitHub.
- `index.html`: Trang chủ; đồng thời chứa đoạn JavaScript tạo dropdown "Các loài hoa", thẻ loài hoa và menu mobile từ dữ liệu local.
- `README.md`: mô tả dự án, cấu trúc dự án, mục lục các lần tạo/sửa, cách thay thế nội dung/tài sản và cách khởi động website.
- `context.md`: các quy tắc và bối cảnh bắt buộc của dự án.
- `project-log.md`: nhật ký chi tiết quá trình tạo và sửa chữa dự án.
- `public/favicon.svg`: biểu tượng hiển thị trên tab trình duyệt.
- `reference-images/`: hình ảnh tham khảo chuẩn cho thiết kế Trang chủ và trang Hoa Linh Lan.
- `src/assets/fonts/`: font local của website.
- `src/assets/images/`: hình ảnh local của website; nguồn từng ảnh hoa được ghi trong `image-sources.md`.
- `src/pages/species-detail.html`: trang chi tiết loài hoa, đọc loài cần hiển thị từ tham số `?species=<mã-loài>`. Thư mục `src/pages/` chỉ chứa file HTML của các trang; Trang chủ là `index.html` ở thư mục gốc.
- `src/data/species.json`: dữ liệu 4 loài hoa hiển thị trên Trang chủ và dropdown.
- `src/data/species-detail.json`, `src/data/toxicity.json`: nội dung chi tiết từng loài cho trang loài hoa.
- `src/js/`: JavaScript tách riêng theo chức năng/trang (`navbar.js`, `home.js`, `species-detail.js`), HTML chỉ gọi file script, không chứa script inline.
- `src/css/`: toàn bộ CSS của website (biến màu/font, nền tảng, navbar, thẻ loài, footer, Trang chủ và trang loài hoa).

## 3. Tiêu đề các lần sửa chữa, tạo

Mỗi tiêu đề dưới đây tương ứng với một mục chi tiết trong `project-log.md`. Muốn xem chi tiết lần nào, mở `project-log.md` và tìm đúng tiêu đề đó.

- 2026-12-23 — Tạo thư mục ảnh tham khảo
- 2026-12-23 — Xóa các thư mục thừa
- 2026-12-23 — Tạo context.md
- 2026-12-23 — Bổ sung quy tắc lưu source trong dự án
- 2026-12-23 — Tạo README.md và project-log.md
- 2026-12-23 — Bổ sung cách khởi động/chạy website vào README.md
- 2026-12-23 — Bổ sung phần mềm cần cài trước khi chạy website
- 2026-12-23 — Bắt đầu thực hiện Trang chủ với index.html
- 2026-12-23 — Bước 1: ghi CSS và favicon cho Trang chủ
- 2026-12-23 — Bước 2: ghi hình ảnh cắt từ reference và font local
- 2026-12-23 — Bước 3: tạo dữ liệu loài hoa và JavaScript Trang chủ
- 2026-12-23 — Thay ảnh hoa cắt từ reference bằng ảnh thật trên mạng
- 2026-12-23 — Cập nhật bù README.md và project-log.md cho các bước đã làm
- 2026-12-23 — Bước 4: chạy thử, chụp màn hình và tinh chỉnh Trang chủ
- 2026-12-23 — Tạo trang chi tiết loài hoa và nối nút Tìm hiểu thêm
- 2026-12-23 — Tạo .gitignore cho reference-images, context và log
- 2026-12-23 — Tách script vào src/js và đổi src/styles thành src/css
- 2026-12-23 — Sửa chống giật khi load trang
- 2026-12-23 — Gom toàn bộ CSS về src/css và chuyển trang loài vào src/pages
- 2026-12-23 — Tạo trang Độc tính
- 2026-12-23 — Nút Quay lại load lại trang đích trên mọi trang
- 2026-12-23 — Nút Quay lại viền vàng dạng viên thuốc
- 2026-12-23 — Sửa Quay lại không load lại trên một số trang
- 2026-12-23 — Tạo trang Xử lý y tế
- 2026-12-23 — Header/navbar và footer dùng chung một chỗ
- 2026-12-23 — Sửa header/footer không hiện do bộ nhớ đệm trình duyệt
- 2026-12-23 — Tạo trang Văn hóa

Quy tắc cập nhật: mỗi lần tạo mới hoặc sửa chữa dự án đều phải cập nhật cả `README.md` và `project-log.md` ngay trong lần tạo/sửa đó, không để dồn sang lần sau. Trong `README.md` thêm tiêu đề của lần tạo/sửa vào mục 3 và cập nhật các mục bị ảnh hưởng; trong `project-log.md` ghi chi tiết đã làm gì, file/thư mục nào thay đổi và kết quả kiểm tra.

## 4. Cách thay thế nội dung, tài sản, sửa chữa dự án

### Thay thế nội dung

- Trước khi sửa, đọc `context.md` để giữ đúng các quy tắc của dự án.
- Chỉ sửa đúng phần nội dung cần thay đổi, không tự sửa thêm phần không được yêu cầu.
- Nội dung 4 loài hoa trên Trang chủ và dropdown sửa trong `src/data/species.json`; nội dung trang chi tiết từng loài sửa trong `src/data/species-detail.json`, `src/data/toxicity.json`.
- Nội dung dùng chung như navbar/footer sửa trong `index.html` và style tương ứng trong `src/css/`, tránh sửa lặp ở nhiều trang.
- Sau khi sửa, kiểm tra lại trang bị ảnh hưởng và các liên kết liên quan.

### Thay thế tài sản

- Hình ảnh, font, icon, thư viện và mọi source phải lưu trong thư mục dự án; không nhúng link hoặc CDN bên ngoài.
- Ảnh hoa có thể lấy trên mạng giống với ảnh tham khảo, nhưng phải tải về lưu trong thư mục dự án và ghi nguồn vào `src/assets/images/image-sources.md`.
- Khi thay một tài sản, giữ nguyên tên file và vị trí cũ nếu muốn website tự nhận bản mới mà không phải sửa code.
- Nếu đổi tên hoặc đổi vị trí tài sản, phải sửa tất cả đường dẫn đang trỏ tới tài sản đó và kiểm tra lại.
- Ảnh thay thế nên giữ cùng tỉ lệ và kích thước hiển thị với ảnh cũ để không làm lệch bố cục; riêng Trang chủ và trang Hoa Linh Lan phải đối chiếu với hình trong `reference-images`.
- Không xóa tài sản cũ cho tới khi đã kiểm tra tài sản mới hiển thị đúng.

### Sửa chữa dự án

- Xác định đúng file hoặc thành phần gây lỗi trước khi sửa; sửa tại nguồn của lỗi, không vá lặp ở nhiều nơi.
- Tên folder và tên file mới dùng tiếng Anh; comment trong code dùng tiếng Việt.
- Sau mỗi lần sửa, kiểm tra lại chức năng bị ảnh hưởng, gồm luồng bấm trên navbar, dropdown "Các loài hoa", nút "Tìm hiểu thêm" và nút quay về nếu các phần đó đã được làm.
- Mỗi lần tạo mới hoặc sửa chữa đều cập nhật `README.md` và `project-log.md` theo quy tắc ở mục 3.

## 5. Cách khởi động/chạy website

Dự án đã có `index.html` Trang chủ. Vì Trang chủ đọc dữ liệu từ `src/data/species.json`, cần chạy qua máy chủ local thay vì mở trực tiếp bằng `file://`.

### Phần mềm cần cài trước

Chọn một trong hai cách chạy local dưới đây.

#### Cách 1: Python 3

Máy chạy website cần cài sẵn:

1. **Python 3 cho Windows** — dùng để chạy máy chủ local bằng lệnh `python -m http.server 8000`. Nếu máy chưa có Python, gõ lệnh trên sẽ không chạy được.
   - Tải Python tại `https://www.python.org/downloads/windows/` và cài đặt.
   - Khi cài, tích chọn **Add python.exe to PATH** để Windows nhận lệnh `python`.
   - Cài xong, đóng terminal cũ và mở terminal mới, rồi kiểm tra bằng lệnh:

     ```powershell
     python --version
     ```

   - Nếu hiện số phiên bản dạng `Python 3.x.x` là đã cài đúng. Nếu lệnh `python` không chạy nhưng máy đã cài Python, thử kiểm tra bằng `py --version`; khi đó dùng `py -m http.server 8000` thay cho `python -m http.server 8000` ở bước chạy bên dưới.
2. **Một trình duyệt web** như Microsoft Edge hoặc Google Chrome — dùng để mở địa chỉ `http://localhost:8000`.

#### Cách 2: XAMPP

Máy chạy website cần cài sẵn:

1. **XAMPP cho Windows** — chỉ cần bật **Apache**, không cần bật MySQL và không dùng PHP vì đây là website tĩnh.
2. **Một trình duyệt web** như Microsoft Edge hoặc Google Chrome.

Khi dùng XAMPP, cấu hình Apache trỏ thẳng vào thư mục dự án `D:\007_Muse\001_Website_Sac-hoa-tu-than`, không cần chép dự án vào `htdocs`, rồi mở `http://localhost` trên trình duyệt.

Ngoài máy chủ local đã chọn và trình duyệt, website không cần cài thêm phần mềm, thư viện hay gói nào khác. Hình ảnh, font, icon và thư viện của website vẫn phải nằm trong thư mục dự án, không lấy từ mạng hoặc CDN bên ngoài khi website chạy.

### Cách chạy bằng Python trên máy Windows

1. Mở thư mục dự án `D:\007_Muse\001_Website_Sac-hoa-tu-than`.
2. Mở terminal tại đúng thư mục dự án.
3. Chạy máy chủ local bằng lệnh:

   ```powershell
   python -m http.server 8000
   ```

4. Mở trình duyệt và vào địa chỉ:

   ```text
   http://localhost:8000
   ```

5. Khi muốn dừng website, quay lại terminal và nhấn `Ctrl + C`.

Lưu ý:

- Chỉ chạy lệnh tại thư mục gốc của dự án, nơi có file `index.html`.
- Không mở trực tiếp file HTML bằng đường dẫn `file://`, vì trình duyệt có thể chặn việc đọc `species.json` và làm dropdown/thẻ loài hoa không hiển thị.
- Website không dùng source trên mạng hoặc CDN bên ngoài; hình ảnh, font, icon và thư viện đều phải nằm trong thư mục dự án theo quy tắc trong `context.md`.

Header/navbar và footer là của chung trong `src/components/header.html` và `src/components/footer.html`: muốn sửa chỉ sửa một file, mọi trang tự nạp bản mới qua `src/js/navbar.js`. Các trang chỉ chứa chỗ gọi `<div data-include="header"></div>` và `<div data-include="footer"></div>`.

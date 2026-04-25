# 7 CÂY CẦU Ở KÖNIGSBERG - GHI CHÚ NGUỒN

## Cấu trúc dự án

- `index.html`: landing page chính
- `assets/css/style.css`: giao diện, layout, responsive và hiệu ứng
- `assets/js/main.js`: animation xuất hiện khi cuộn và chuyển tab minh họa
- `assets/images/bridges-map.svg`: sơ đồ khu vực với 7 cầu nối 4 vùng đất
- `assets/images/euler-graph.svg`: đồ thị hóa bài toán theo cách Euler trừu tượng hóa

## Dữ kiện đã đối chiếu

- Bài toán diễn ra tại Königsberg, một thành phố của Phổ cũ, nay là Kaliningrad, Nga.
- Bối cảnh gồm 4 vùng đất quanh sông Pregel (Pregolya) được nối bằng 7 cây cầu.
- Britannica ghi nhận Euler giải bài toán vào năm 1735.
- Tác phẩm của Euler có nhan đề Latin `Solutio problematis ad geometriam situs pertinentis`.
- Euler Archive ghi `Written Date: 1735` và `Published Date: 1741`.
- Bài toán thường được xem là một cột mốc sớm của graph theory và là tiền đề quan trọng cho topology.
- Điều kiện cốt lõi: một đồ thị liên thông có đường đi Euler khi và chỉ khi có đúng 0 hoặc 2 đỉnh bậc lẻ.
- Với hệ 7 cây cầu ở Königsberg, các bậc đỉnh là `3, 5, 3, 3`, nên không tồn tại đường đi qua mỗi cầu đúng một lần.

## Nguồn

1. Britannica - Königsberg bridge problem  
   https://www.britannica.com/science/Konigsberg-bridge-problem

2. Britannica - Graph theory  
   https://www.britannica.com/topic/graph-theory

3. Euler Archive / University of the Pacific - `Solutio problematis ad geometriam situs pertinentis`  
   https://scholarlycommons.pacific.edu/euler-works/53/

## Ghi chú biên tập

- Nội dung trên landing page được diễn giải lại bằng tiếng Việt, không sao chép nguyên văn từ nguồn.
- Phiên bản này đã sửa mốc thời gian cho rõ hơn: `1735` là năm Euler giải và viết tác phẩm; `1741` là năm tác phẩm được in theo dữ liệu của Euler Archive.
- Minh họa SVG cũng đã được chỉnh để khớp với cấu trúc đồ thị có 4 đỉnh bậc lẻ `3, 5, 3, 3`.

"use strict";

/* --------------------------------------------------------------------------
   1. ẨN HIỆN THÔNG TIN
   -------------------------------------------------------------------------- */

// Chờ toàn bộ cấu trúc HTML của trang được tải xong hoàn toàn
document.addEventListener("DOMContentLoaded", function () {
  // 1. Khai báo các biến trỏ tới các phần tử DOM cần tương tác
  const authForm = document.getElementById("info-auth-form");
  const emailInput = document.getElementById("user-email-input");
  const errorMsg = document.getElementById("email-error-msg");
  const formContainer = document.getElementById("email-form-container");
  const infoContent = document.getElementById("personal-info-container");

  // Chuỗi biểu thức chính quy (Regex) kiểm tra định dạng email
  const emailRegex =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  // 2. Bắt sự kiện Submit khi người dùng nhấn chuột vào nút gửi
  authForm.addEventListener("submit", function (event) {
    // Ngăn chặn hành vi tải lại trang mặc định của Form
    event.preventDefault();

    // Lấy giá trị văn bản nhập vào và loại bỏ khoảng trắng thừa ở 2 đầu
    const emailValue = emailInput.value.trim();

    // 3. Thực hiện kiểm tra tính hợp lệ
    if (emailValue === "" || !emailRegex.test(emailValue)) {
      // Nếu email trống hoặc sai định dạng cấu trúc mẫu: Hiển thị lỗi
      errorMsg.classList.remove("hide");
      emailInput.classList.add("is-invalid"); // Thêm viền đỏ của Bootstrap
    } else {
      // Ngược lại, nếu dữ liệu hoàn toàn hợp lệ:
      errorMsg.classList.add("hide");
      emailInput.classList.remove("is-invalid");

      // Thực hiện ẩn Form nhập liệu và mở khóa hiển thị Container thông tin cá nhân
      formContainer.classList.add("hide");
      infoContent.classList.remove("hide");
    }
  });
});

/* --------------------------------------------------------------------------
   2. BUTTON VIEW MORE
   -------------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", function () {
  // Tìm tất cả các nút View More trên trang
  const toggleButtons = document.querySelectorAll(".btn-toggle-view");

  toggleButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      // DOM TRAVERSE: Tìm ngược lên thẻ cha .career-card gần nhất của nút này
      const currentCard = button.closest(".career-card");

      // Từ thẻ cha đó, tìm xuống phần tử chứa nội dung chi tiết bên trong nó
      const detailsContent = currentCard.querySelector(
        ".career-details-content",
      );

      // Kiểm tra xem nội dung đang ẩn hay hiện để xử lý bật/tắt
      if (detailsContent.classList.contains("hide")) {
        // NẾU ĐANG ẨN -> HIỂN THỊ RA
        detailsContent.classList.remove("hide");
        // Đổi chữ và icon trên nút thành VIEW LESS
        button.innerHTML = `<i class="bi bi-caret-up-fill me-1"></i> VIEW LESS`;
      } else {
        // NẾU ĐANG HIỆN -> ẨN ĐI
        detailsContent.classList.add("hide");
        // Trả lại chữ và icon trên nút thành VIEW MORE
        button.innerHTML = `<i class="bi bi-caret-down-fill me-1"></i> VIEW MORE`;
      }
    });
  });
});

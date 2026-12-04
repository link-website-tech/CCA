window.LESSONS_PART_2 = [
  {
    id: 31,
    task: 3,
    title: 'Bài 31: Tổng quan về biểu mẫu HTML và thẻ <form>',
    explanation: [
      'Biểu mẫu (form) được tạo bởi thẻ <form> để thu thập dữ liệu do người dùng nhập hoặc chọn (như đăng ký, đăng nhập, gửi phản hồi, tìm kiếm).',
      'Thuộc tính action xác định địa chỉ xử lý dữ liệu khi gửi biểu mẫu; thuộc tính method xác định phương thức HTTP gửi dữ liệu (thường là GET hoặc POST).',
      'Mỗi điều khiển nhập liệu bên trong <form> cần có thuộc tính name để dữ liệu được định danh rõ ràng khi gửi đi.'
    ],
    exampleCode: `<form action="/xu-ly-form" method="post">
  <label for="hoTen">Họ và tên:</label>
  <input type="text" id="hoTen" name="ho_ten">
  <button type="submit">Gửi thông tin</button>
</form>`,
    practicePrompt: 'Hãy tạo một thẻ <form> có chứa một ô <input> có thuộc tính name và một nút gửi <button type="submit">.',
    starterCode: `<form>
  <input type="" name="">
  <button type="submit"></button>
</form>`,
    validatePractice: (code) => {
      const hasForm = /<form\b[^>]*>[\s\S]*<\/form>/i.test(code);
      const hasNamedInput = /<input\b[^>]*\bname\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      const hasSubmitBtn = /<button\b[^>]*\btype\s*=\s*["']submit["'][^>]*>[\s\S]*?<\/button>/i.test(code);
      if (!hasForm) return { ok: false, message: 'Cần có cặp thẻ <form>...</form>.' };
      if (!hasNamedInput) return { ok: false, message: 'Thẻ <input> cần có thuộc tính name không rỗng.' };
      if (!hasSubmitBtn) return { ok: false, message: 'Cần có <button type="submit">...</button> có nội dung.' };
      return { ok: true, message: 'Đạt yêu cầu: Cấu trúc biểu mẫu <form>, <input name> và nút submit đã hợp lệ.' };
    },
    quiz: {
      question: 'Thuộc tính nào trên phần tử nhập liệu giúp định danh tên trường dữ liệu khi gửi biểu mẫu?',
      options: ['name', 'rows', 'controls'],
      answer: 0
    }
  },
  {
    id: 32,
    task: 3,
    title: 'Bài 32: Gắn nhãn chuẩn xác với <label> và thuộc tính for',
    explanation: [
      'Thẻ <label> mô tả ý nghĩa cho một điều khiển biểu mẫu cụ thể. Khi thuộc tính for của <label> khớp với id của <input>, người dùng có thể bấm vào chữ nhãn để trỏ chuột vào ô nhập.',
      'Liên kết <label for="..."> với id="..." cũng giúp trình đọc màn hình đọc đúng tên trường nhập liệu cho người dùng khuyết tật.',
      'Không nên thay thế <label> bằng thẻ <span> hay <div> trơn cho các trường nhập liệu chuẩn.'
    ],
    exampleCode: `<label for="emailHocVien">Email học viên</label>
<input type="email" id="emailHocVien" name="email" placeholder="ten@domain.com">`,
    practicePrompt: 'Hãy tạo một thẻ <label for="tenDangNhap">...</label> liên kết đúng với <input id="tenDangNhap">.',
    starterCode: `<label for=""></label>
<input type="text" id="">`,
    validatePractice: (code) => {
      const labelMatch = code.match(/<label\b[^>]*\bfor\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/label>/i);
      const inputMatch = code.match(/<input\b[^>]*\bid\s*=\s*["']([^"']+)["'][^>]*>/i);
      if (!labelMatch || !labelMatch[2].trim()) {
        return { ok: false, message: 'Cần có thẻ <label for="..."> có nội dung chữ bên trong.' };
      }
      if (!inputMatch || labelMatch[1] !== inputMatch[1]) {
        return { ok: false, message: 'Giá trị thuộc tính for của <label> phải khớp với id của <input>.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: <label for> và <input id> đã liên kết chính xác.' };
    },
    quiz: {
      question: 'Liên kết <label for="maSv"> với <input id="maSv"> mang lại lợi ích gì?',
      options: [
        'Bấm vào nhãn sẽ kích hoạt ô nhập tương ứng và hỗ trợ trợ năng tốt hơn',
        'Tự động gửi biểu mẫu ngay khi trang vừa tải',
        'Xóa toàn bộ nội dung nhập sai trên trang'
      ],
      answer: 0
    }
  },
  {
    id: 33,
    task: 3,
    title: 'Bài 33: Các kiểu nhập văn bản với <input> (text, email, password, search, tel, url)',
    explanation: [
      'Thuộc tính type của <input> quyết định hành vi và bàn phím phù hợp trên từng thiết bị: text (văn bản thường), email (địa chỉ thư điện tử), password (ẩn ký tự nhập), search (ô tìm kiếm), tel (số điện thoại), url (địa chỉ web).',
      'Trên điện thoại và máy tính bảng, chọn đúng type giúp bàn phím ảo hiển thị các phím thuận tiện như @, dấu chấm hoặc bàn phím số.',
      'Có thể thêm placeholder để gợi ý định dạng ví dụ, nhưng không dùng placeholder thay cho thẻ <label>.'
    ],
    exampleCode: `<label for="matKhau">Mật khẩu</label>
<input type="password" id="matKhau" name="password" placeholder="Nhập mật khẩu">
<label for="thuDienTu">Email</label>
<input type="email" id="thuDienTu" name="email" placeholder="hocvien@example.com">`,
    practicePrompt: 'Hãy tạo một ô <input type="email"> và một ô <input type="password">, cả hai đều có thuộc tính name.',
    starterCode: `<input type="email" name="">
<input type="password" name="">`,
    validatePractice: (code) => {
      const hasEmail = /<input\b[^>]*\btype\s*=\s*["']email["'][^>]*\bname\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      const hasPass = /<input\b[^>]*\btype\s*=\s*["']password["'][^>]*\bname\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      if (!hasEmail || !hasPass) {
        return { ok: false, message: 'Cần có cả <input type="email" name="..."> và <input type="password" name="...">' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Các kiểu nhập email và password đã khai báo chuẩn xác.' };
    },
    quiz: {
      question: 'Kiểu <input type="password"> có đặc điểm hiển thị mặc định nào?',
      options: [
        'Che giấu ký tự nhập vào bằng dấu chấm hoặc ký tự thay thế',
        'Tự động kiểm tra số điện thoại quốc tế',
        'Chỉ cho phép nhập chữ in hoa'
      ],
      answer: 0
    }
  },
  {
    id: 34,
    task: 3,
    title: 'Bài 34: Nhập số, ngày tháng, màu sắc và thanh trượt với <input>',
    explanation: [
      'HTML5 cung cấp các kiểu nhập chuyên biệt như number (số, hỗ trợ min, max, step), date (ngày tháng), time (giờ phút), range (thanh trượt giá trị) và color (bộ chọn màu).',
      'Khi dùng type="number", thuộc tính min và max giới hạn khoảng số hợp lệ, còn step quy định bước nhảy.',
      'Các kiểu này giảm bớt việc phải tự kiểm tra định dạng ngày hoặc số thô ngay từ bước nhập liệu.'
    ],
    exampleCode: `<label for="soLuong">Số bài muốn ôn (1 - 60):</label>
<input type="number" id="soLuong" name="so_luong" min="1" max="60" step="1">

<label for="ngayHoc">Ngày bắt đầu:</label>
<input type="date" id="ngayHoc" name="ngay_hoc">`,
    practicePrompt: 'Hãy tạo một ô <input type="number"> có min và max, cùng một ô <input type="date"> có thuộc tính name.',
    starterCode: `<input type="number" min="1" max="10" name="">
<input type="date" name="">`,
    validatePractice: (code) => {
      const hasNum = /<input\b[^>]*\btype\s*=\s*["']number["'][^>]*\bmin\s*=\s*["'][^"']+["'][^>]*\bmax\s*=\s*["'][^"']+["'][^>]*>/i.test(code)
        || /<input\b[^>]*\btype\s*=\s*["']number["'][^>]*>/i.test(code) && /\bmin\b/i.test(code) && /\bmax\b/i.test(code);
      const hasDate = /<input\b[^>]*\btype\s*=\s*["']date["'][^>]*\bname\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      if (!hasNum || !hasDate) {
        return { ok: false, message: 'Cần có <input type="number"> (có min, max) và <input type="date" name="...">' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã sử dụng input số và ngày tháng đúng chuẩn.' };
    },
    quiz: {
      question: 'Thuộc tính nào trên <input type="number"> dùng để quy định giá trị nhỏ nhất được phép nhập?',
      options: ['min', 'placeholder', 'for'],
      answer: 0
    }
  },
  {
    id: 35,
    task: 3,
    title: 'Bài 35: Nút chọn đơn (radio), hộp kiểm (checkbox) và thuộc tính checked',
    explanation: [
      'Radio (<input type="radio">) cho phép chọn duy nhất một phương án trong cùng một nhóm; các nút radio cùng nhóm phải có cùng giá trị thuộc tính name và phân biệt bằng value.',
      'Checkbox (<input type="checkbox">) cho phép bật/tắt độc lập từng lựa chọn (chọn nhiều hoặc không chọn mục nào).',
      'Thuộc tính checked đánh dấu lựa chọn mặc định ban đầu khi tải biểu mẫu.'
    ],
    exampleCode: `<p>Trình độ:</p>
<label><input type="radio" name="trinh_do" value="co_ban" checked> Cơ bản</label>
<label><input type="radio" name="trinh_do" value="nang_cao"> Nâng cao</label>

<p>Xác nhận:</p>
<label><input type="checkbox" name="dong_y" value="yes"> Tôi đồng ý quy tắc học tập</label>`,
    practicePrompt: 'Hãy tạo ít nhất hai nút <input type="radio"> có cùng thuộc tính name và một ô <input type="checkbox">.',
    starterCode: `<input type="radio" name="nhom_chon" value="a">
<input type="radio" name="nhom_chon" value="b">
<input type="checkbox" name="xac_nhan">`,
    validatePractice: (code) => {
      const radios = [...code.matchAll(/<input\b[^>]*\btype\s*=\s*["']radio["'][^>]*>/gi)];
      const names = radios.map((r) => r[0].match(/\bname\s*=\s*["']([^"']+)["']/i)?.[1]).filter(Boolean);
      const hasSameGroup = names.length >= 2 && new Set(names).size < names.length;
      const hasCheckbox = /<input\b[^>]*\btype\s*=\s*["']checkbox["'][^>]*>/i.test(code);
      if (!hasSameGroup) {
        return { ok: false, message: 'Cần có ít nhất 2 nút type="radio" dùng chung một giá trị thuộc tính name.' };
      }
      if (!hasCheckbox) {
        return { ok: false, message: 'Cần có ít nhất một ô type="checkbox".' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Nhóm radio và ô checkbox đã được thiết lập chính xác.' };
    },
    quiz: {
      question: 'Để các nút <input type="radio"> chỉ cho phép chọn một mục duy nhất trong nhóm, cần thiết lập gì?',
      options: [
        'Đặt cùng giá trị thuộc tính name cho các nút radio trong cùng một nhóm',
        'Đặt cùng giá trị thuộc tính id cho tất cả nút radio',
        'Không dùng thuộc tính value cho từng nút'
      ],
      answer: 0
    }
  },
  {
    id: 36,
    task: 3,
    title: 'Bài 36: Danh sách chọn <select>, <option>, nhóm lựa chọn <optgroup> và gợi ý <datalist>',
    explanation: [
      'Thẻ <select> tạo danh sách thả xuống gồm các lựa chọn <option>; mỗi <option> có thuộc tính value và nội dung hiển thị.',
      'Thẻ <optgroup label="..."> nhóm các <option> liên quan thành từng cụm rõ ràng trong danh sách <select>.',
      'Thẻ <datalist id="..."> kết hợp với <input list="..."> để cung cấp danh sách gợi ý có thể gõ tự do hoặc chọn nhanh.'
    ],
    exampleCode: `<label for="chonTask">Chọn Task mục tiêu:</label>
<select id="chonTask" name="task">
  <optgroup label="Giai đoạn đầu">
    <option value="1">Task 1 (Bài 1 - 15)</option>
    <option value="2">Task 2 (Bài 16 - 30)</option>
  </optgroup>
  <optgroup label="Giai đoạn sau">
    <option value="3">Task 3 (Bài 31 - 45)</option>
    <option value="4">Task 4 (Bài 46 - 60)</option>
  </optgroup>
</select>`,
    practicePrompt: 'Hãy tạo một thẻ <select> có thuộc tính name và chứa ít nhất 2 thẻ <option> có nội dung.',
    starterCode: `<select name="">
  <option value=""></option>
  <option value=""></option>
</select>`,
    validatePractice: (code) => {
      const selectMatch = code.match(/<select\b[^>]*\bname\s*=\s*["'][^"']+["'][^>]*>([\s\S]*?)<\/select>/i);
      if (!selectMatch) return { ok: false, message: 'Cần có thẻ <select name="...">...</select>.' };
      const options = [...selectMatch[1].matchAll(/<option\b[^>]*>([\s\S]*?)<\/option>/gi)]
        .map((m) => m[1].trim())
        .filter(Boolean);
      if (options.length < 2) return { ok: false, message: 'Thẻ <select> cần có ít nhất 2 thẻ <option> có nội dung.' };
      return { ok: true, message: 'Đạt yêu cầu: Danh sách chọn <select> và <option> đã hợp lệ.' };
    },
    quiz: {
      question: 'Thẻ nào dùng để nhóm các thẻ <option> bên trong <select>?',
      options: ['<optgroup>', '<fieldset>', '<legend>'],
      answer: 0
    }
  },
  {
    id: 37,
    task: 3,
    title: 'Bài 37: Nhập văn bản nhiều dòng với <textarea> và nhóm trường với <fieldset>, <legend>',
    explanation: [
      'Thẻ <textarea> cho phép nhập nhiều dòng văn bản (như ghi chú, nội dung bình luận, mô tả). Có thể chỉnh kích thước bằng thuộc tính rows và cols.',
      'Thẻ <fieldset> nhóm các phần tử biểu mẫu liên quan thành một khối có viền khung ngữ nghĩa.',
      'Thẻ <legend> đặt ngay đầu <fieldset> làm tiêu đề mô tả cho toàn bộ nhóm trường đó.'
    ],
    exampleCode: `<fieldset>
  <legend>Thông tin phản hồi</legend>
  <label for="noiDungGopY">Nội dung:</label>
  <textarea id="noiDungGopY" name="gop_y" rows="4" cols="36"></textarea>
</fieldset>`,
    practicePrompt: 'Hãy tạo một khối <fieldset> chứa <legend> có tiêu đề và một thẻ <textarea> có thuộc tính name.',
    starterCode: `<fieldset>
  <legend></legend>
  <textarea name=""></textarea>
</fieldset>`,
    validatePractice: (code) => {
      const hasFieldset = /<fieldset\b[^>]*>[\s\S]*<\/fieldset>/i.test(code);
      const legend = code.match(/<legend\b[^>]*>([\s\S]*?)<\/legend>/i)?.[1]?.trim();
      const hasTextarea = /<textarea\b[^>]*\bname\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      if (!hasFieldset || !legend || !hasTextarea) {
        return { ok: false, message: 'Cần có <fieldset>, <legend> có tiêu đề và <textarea name="...">' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Cấu trúc <fieldset>, <legend> và <textarea> chuẩn xác.' };
    },
    quiz: {
      question: 'Thẻ nào dùng để tạo tiêu đề cho nhóm trường bên trong <fieldset>?',
      options: ['<legend>', '<caption>', '<summary>'],
      answer: 0
    }
  },
  {
    id: 38,
    task: 3,
    title: 'Bài 38: Thuộc tính kiểm tra dữ liệu biểu mẫu (required, minlength, maxlength, pattern, readonly, disabled)',
    explanation: [
      'HTML5 hỗ trợ kiểm tra dữ liệu phía trình duyệt trước khi gửi nhờ các thuộc tính như required (bắt buộc nhập), minlength, maxlength (giới hạn độ dài ký tự) và pattern (biểu thức chính quy).',
      'Thuộc tính readonly giữ ô nhập ở chế độ chỉ đọc (vẫn gửi giá trị khi submit và cho phép trỏ/bôi đen), trong khi disabled vô hiệu hóa hoàn toàn điều khiển (không gửi giá trị).',
      'Kiểm tra phía trình duyệt giúp phản hồi nhanh cho người dùng, nhưng hệ thống hoàn chỉnh vẫn cần kiểm tra lại dữ liệu phía máy chủ.'
    ],
    exampleCode: `<label for="maCode">Mã học viên (4 ký tự):</label>
<input type="text" id="maCode" name="ma_code" required minlength="4" maxlength="4">

<label for="heThong">Nền tảng:</label>
<input type="text" id="heThong" name="nen_tang" value="Lập Code 100" readonly>`,
    practicePrompt: 'Hãy viết một thẻ <input> có thuộc tính required và một thẻ <input> có thuộc tính readonly.',
    starterCode: `<input type="text" name="ten" required>
<input type="text" name="he_thong" value="HTML5" readonly>`,
    validatePractice: (code) => {
      const hasRequired = /<input\b[^>]*\brequired\b[^>]*>/i.test(code);
      const hasReadonly = /<input\b[^>]*\breadonly\b[^>]*>/i.test(code);
      if (!hasRequired || !hasReadonly) {
        return { ok: false, message: 'Cần có một thẻ <input> chứa thuộc tính required và một thẻ <input> chứa readonly.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã áp dụng thuộc tính kiểm tra và trạng thái biểu mẫu chính xác.' };
    },
    quiz: {
      question: 'Sự khác nhau cơ bản giữa readonly và disabled trên phần tử biểu mẫu là gì?',
      options: [
        'readonly vẫn cho chọn/bôi đen và gửi dữ liệu khi submit; disabled vô hiệu hóa và không gửi dữ liệu',
        'readonly làm ẩn hoàn toàn ô nhập khỏi giao diện',
        'disabled cho phép chỉnh sửa nhưng không cho sao chép'
      ],
      answer: 0
    }
  },
  {
    id: 39,
    task: 3,
    title: 'Bài 39: Thẻ <button>, các loại type (submit, reset, button) và phần tử <output>',
    explanation: [
      'Thẻ <button> linh hoạt hơn <input type="submit"> vì có thể chứa văn bản và nhiều phần tử định dạng bên trong.',
      'Cần luôn khai báo rõ thuộc tính type: type="submit" (gửi biểu mẫu), type="reset" (đặt lại giá trị biểu mẫu về ban đầu), type="button" (nút bấm thông thường không tự gửi form).',
      'Thẻ <output> đại diện cho kết quả tính toán hoặc kết quả thao tác của người dùng trong biểu mẫu.'
    ],
    exampleCode: `<form>
  <button type="submit">Nộp bài</button>
  <button type="reset">Xóa trắng</button>
  <button type="button">Kiểm tra nháp</button>
  <output name="ket_qua">Sẵn sàng</output>
</form>`,
    practicePrompt: 'Hãy tạo một <button type="button"> có nội dung và một thẻ <output> có nội dung bên trong.',
    starterCode: `<button type="button"></button>
<output></output>`,
    validatePractice: (code) => {
      const btnMatch = code.match(/<button\b[^>]*\btype\s*=\s*["']button["'][^>]*>([\s\S]*?)<\/button>/i);
      const outMatch = code.match(/<output\b[^>]*>([\s\S]*?)<\/output>/i);
      if (!btnMatch || !btnMatch[1].trim() || !outMatch || !outMatch[1].trim()) {
        return { ok: false, message: 'Cần có <button type="button">...</button> và <output>...</output> đều có nội dung.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Nút bấm và thẻ <output> đã được tạo chuẩn xác.' };
    },
    quiz: {
      question: 'Vì sao nên khai báo rõ thuộc tính type cho thẻ <button>?',
      options: [
        'Để tránh nút bấm vô tình gửi biểu mẫu ngoài ý muốn khi dùng trong form',
        'Để tự động thêm viền màu xanh quanh nút',
        'Để thay thế thẻ <html> trong tài liệu'
      ],
      answer: 0
    }
  },
  {
    id: 40,
    task: 3,
    title: 'Bài 40: Thẻ <meta> trong <head> (charset, viewport, description, robots)',
    explanation: [
      'Thẻ <meta> nằm bên trong <head> cung cấp siêu dữ liệu (metadata) cho trình duyệt và công cụ tìm kiếm.',
      '<meta charset="UTF-8"> đảm bảo hiển thị đúng tiếng Việt có dấu và mọi ký tự Unicode.',
      '<meta name="viewport" content="width=device-width, initial-scale=1.0"> thiết lập khung nhìn chuẩn cho thiết bị di động và máy tính bảng.'
    ],
    exampleCode: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Khóa học HTML 60 bài từ cơ bản đến nâng cao tại Lập Code 100.">
</head>`,
    practicePrompt: 'Hãy viết hai thẻ <meta> chuẩn trong <head>: một thẻ khai báo charset="UTF-8" và một thẻ khai báo viewport.',
    starterCode: `<meta charset="">
<meta name="" content="">`,
    validatePractice: (code) => {
      const hasCharset = /<meta\b[^>]*\bcharset\s*=\s*["']?utf-8["']?[^>]*>/i.test(code);
      const hasViewport = /<meta\b[^>]*\bname\s*=\s*["']viewport["'][^>]*\bcontent\s*=\s*["'][^"']*width=device-width[^"']*["'][^>]*>/i.test(code);
      if (!hasCharset || !hasViewport) {
        return { ok: false, message: 'Cần có <meta charset="UTF-8"> và <meta name="viewport" content="width=device-width, ...">.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Các thẻ <meta> quan trọng đã được khai báo đúng.' };
    },
    quiz: {
      question: 'Thẻ <meta charset="UTF-8"> có tác dụng gì?',
      options: [
        'Đảm bảo bảng mã UTF-8 để hiển thị chính xác tiếng Việt và đa ngôn ngữ',
        'Tăng dung lượng bộ nhớ RAM của máy người dùng',
        'Tự động dịch toàn bộ trang web sang tiếng Anh'
      ],
      answer: 0
    }
  },
  {
    id: 41,
    task: 3,
    title: 'Bài 41: Liên kết tài nguyên ngoài với <link> và nạp script với <script>',
    explanation: [
      'Thẻ <link> trong <head> liên kết tài nguyên bên ngoài cho tài liệu như stylesheet CSS (rel="stylesheet") hoặc biểu tượng trang (rel="icon").',
      'Thẻ <script> dùng để nhúng hoặc liên kết mã JavaScript (src="app.js"). Thuộc tính defer giúp script tải song song và thực thi sau khi toàn bộ tài liệu HTML được phân tích xong.',
      'Tránh đặt các thẻ <script> chặn hiển thị ở vị trí làm chậm việc dựng khung giao diện ban đầu.'
    ],
    exampleCode: `<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="styles.css">
  <script src="app.js" defer></script>
</head>`,
    practicePrompt: 'Hãy viết một thẻ <link rel="stylesheet" href="..."> và một thẻ <script src="..." defer></script>.',
    starterCode: `<link rel="" href="">
<script src=""></script>`,
    validatePractice: (code) => {
      const hasLink = /<link\b[^>]*\brel\s*=\s*["']stylesheet["'][^>]*\bhref\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      const hasScript = /<script\b[^>]*\bsrc\s*=\s*["'][^"']+["'][^>]*\bdefer\b[^>]*>/i.test(code);
      if (!hasLink) return { ok: false, message: 'Cần có <link rel="stylesheet" href="..."> với đường dẫn hợp lệ.' };
      if (!hasScript) return { ok: false, message: 'Cần có <script src="..." defer></script> với đường dẫn hợp lệ.' };
      return { ok: true, message: 'Đạt yêu cầu: Liên kết <link> và <script defer> đã chuẩn xác.' };
    },
    quiz: {
      question: 'Thuộc tính defer trên thẻ <script src="..."> có tác dụng gì?',
      options: [
        'Tải script song song và chỉ thực thi sau khi tài liệu HTML đã phân tích xong',
        'Xóa bỏ thẻ <script> khi mở trên điện thoại',
        'Ép trình duyệt tải script trước cả khai báo DOCTYPE'
      ],
      answer: 0
    }
  },
  {
    id: 42,
    task: 3,
    title: 'Bài 42: Thuộc tính dữ liệu tùy chỉnh data-* và nguyên tắc đặt tên',
    explanation: [
      'Thuộc tính data-* (ví dụ: data-lesson-id="42", data-task="3") cho phép gắn dữ liệu tùy chỉnh trực tiếp vào phần tử HTML mà không vi phạm chuẩn HTML5.',
      'Tên thuộc tính phải bắt đầu bằng "data-", theo sau là ít nhất một ký tự chữ thường, có thể dùng dấu gạch ngang (-), và không chứa chữ hoa.',
      'Trong JavaScript, các thuộc tính data-* có thể được truy xuất thông qua thuộc tính dataset của phần tử DOM.'
    ],
    exampleCode: `<button type="button" data-lesson-id="42" data-task-level="3">
  Chọn bài học 42
</button>`,
    practicePrompt: 'Hãy tạo một phần tử HTML (như <button> hoặc <div>) có ít nhất một thuộc tính data-* hợp lệ và nội dung bên trong.',
    starterCode: `<button type="button" data-item-id="">Chọn mục</button>`,
    validatePractice: (code) => {
      const match = code.match(/<[a-z0-9]+\b[^>]*\bdata-[a-z0-9-]+=["'][^"']+["'][^>]*>([\s\S]*?)<\/[a-z0-9]+>/i);
      if (!match || !match[1].trim()) {
        return { ok: false, message: 'Cần có phần tử HTML chứa thuộc tính data-* có giá trị và nội dung bên trong.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Thuộc tính data-* đã được sử dụng đúng chuẩn HTML5.' };
    },
    quiz: {
      question: 'Quy tắc đặt tên nào đúng cho thuộc tính dữ liệu tùy chỉnh trong HTML5?',
      options: [
        'Bắt đầu bằng tiền tố data- và dùng chữ thường, ví dụ data-user-role',
        'Bắt đầu bằng custom- và viết hoa toàn bộ',
        'Không cần có tiền tố phân biệt với thuộc tính chuẩn'
      ],
      answer: 0
    }
  },
  {
    id: 43,
    task: 3,
    title: 'Bài 43: Thuộc tính trợ năng ARIA cơ bản (role, aria-label, aria-hidden, aria-live)',
    explanation: [
      'Khả năng tiếp cận (Accessibility — a11y) giúp mọi người, kể cả người sử dụng công cụ hỗ trợ, có thể đọc và thao tác với trang web.',
      'Ưu tiên dùng thẻ HTML ngữ nghĩa chuẩn trước; chỉ bổ sung thuộc tính ARIA khi cần làm rõ vai trò hoặc nhãn như aria-label, aria-hidden="true" (ẩn khỏi trình đọc màn hình) hoặc aria-live (thông báo cập nhật động).',
      'Không lạm dụng ARIA sai vai trò vì có thể gây nhầm lẫn cho trình đọc màn hình.'
    ],
    exampleCode: `<nav aria-label="Điều hướng chính">
  <a href="#noi-dung">Nội dung chính</a>
</nav>
<div aria-live="polite">Trạng thái đã được cập nhật.</div>`,
    practicePrompt: 'Hãy viết một phần tử có thuộc tính aria-label hoặc aria-live kèm nội dung bên trong.',
    starterCode: `<section aria-label="">
  <p>Nội dung có nhãn trợ năng.</p>
</section>`,
    validatePractice: (code) => {
      const hasAria = /<[a-z0-9]+\b[^>]*\b(aria-label\s*=\s*["'][^"']+["']|aria-live\s*=\s*["'](polite|assertive)["'])[^>]*>[\s\S]*?<\/[a-z0-9]+>/i.test(code);
      if (!hasAria) {
        return { ok: false, message: 'Cần có phần tử chứa aria-label có nội dung hoặc aria-live (polite/assertive) và nội dung bên trong.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Thuộc tính trợ năng ARIA đã được áp dụng hợp lý.' };
    },
    quiz: {
      question: 'Nguyên tắc hàng đầu khi làm trang web dễ tiếp cận (Accessibility) là gì?',
      options: [
        'Ưu tiên sử dụng đúng các thẻ HTML ngữ nghĩa có sẵn trước khi dùng ARIA',
        'Dùng toàn bộ thẻ <div> cho mọi nút bấm và tiêu đề',
        'Ẩn toàn bộ nội dung văn bản khỏi trình đọc màn hình'
      ],
      answer: 0
    }
  },
  {
    id: 44,
    task: 3,
    title: 'Bài 44: Đồ họa vector nhúng trực tiếp với thẻ <svg>',
    explanation: [
      'Thẻ <svg> định nghĩa khung đồ họa vector hai chiều trực tiếp trong HTML, giúp hình vẽ sắc nét ở mọi độ phân giải mà không bị vỡ hạt khi phóng to.',
      'Bên trong <svg>, bạn có thể vẽ các hình cơ bản như <rect> (hình chữ nhật), <circle> (hình tròn), <line> (đoạn thẳng) hoặc <polygon>.',
      'Nên khai báo viewBox, width, height và thuộc tính trợ năng phù hợp cho phần tử <svg>.'
    ],
    exampleCode: `<svg width="160" height="70" viewBox="0 0 160 70" role="img" aria-label="Hình chữ nhật và đường tròn minh họa">
  <rect x="10" y="15" width="50" height="40" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"></rect>
  <circle cx="110" cy="35" r="20" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"></circle>
</svg>`,
    practicePrompt: 'Hãy tạo một phần tử <svg> có viewBox và chứa ít nhất một hình vẽ như <rect>, <circle> hoặc <line>.',
    starterCode: `<svg width="120" height="60" viewBox="0 0 120 60">
</svg>`,
    validatePractice: (code) => {
      const svgMatch = code.match(/<svg\b[^>]*\bviewBox\s*=\s*["'][^"']+["'][^>]*>([\s\S]*?)<\/svg>/i);
      if (!svgMatch) return { ok: false, message: 'Thẻ <svg> cần có thuộc tính viewBox hợp lệ.' };
      const hasShape = /<(rect|circle|ellipse|line|polygon|polyline|path)\b[^>]*>/i.test(svgMatch[1]);
      if (!hasShape) return { ok: false, message: 'Bên trong <svg> cần có ít nhất một hình như <rect>, <circle> hoặc <line>.' };
      return { ok: true, message: 'Đạt yêu cầu: Đồ họa vector <svg> với viewBox và hình vẽ đã chuẩn xác.' };
    },
    quiz: {
      question: 'Ưu điểm nổi bật của đồ họa <svg> so với ảnh bitmap thông thường khi phóng to là gì?',
      options: [
        'Giữ được độ sắc nét theo toán học vector ở mọi tỷ lệ phóng to',
        'Tự động chuyển thành file âm thanh MP3',
        'Không cần khai báo kích thước hoặc viewBox'
      ],
      answer: 0
    }
  },
  {
    id: 45,
    task: 3,
    title: 'Bài 45: Xây dựng biểu mẫu đăng ký hoàn chỉnh kết hợp kiến thức Task 1–3 (Kết thúc Task 3)',
    explanation: [
      'Bài 45 tổng hợp kỹ năng xây dựng biểu mẫu chuẩn mực từ Task 3 cùng với cấu trúc trang, nhãn, liên kết và ngữ nghĩa từ Task 1 và Task 2.',
      'Một biểu mẫu tốt cần rõ ràng nhãn <label for>, kiểu nhập phù hợp (email, password, text), thuộc tính kiểm tra hợp lệ (required) và nút gửi rõ ràng.',
      'Hoàn thành bài 45 giúp bạn củng cố trọn vẹn phạm vi Bài 1–45 trước khi bước vào bài kiểm tra tích lũy Task 3.'
    ],
    exampleCode: `<section>
  <h2>Biểu mẫu đăng ký học viên</h2>
  <form>
    <label for="dkTen">Họ tên:</label>
    <input type="text" id="dkTen" name="ho_ten" required>
    <label for="dkEmail">Email:</label>
    <input type="email" id="dkEmail" name="email" required>
    <button type="submit">Đăng ký</button>
  </form>
</section>`,
    practicePrompt: 'Hãy tạo một <form> chứa ít nhất hai ô <input> có thuộc tính name và một nút <button type="submit">.',
    starterCode: `<form>
  <input type="text" name="" required>
  <input type="email" name="" required>
  <button type="submit"></button>
</form>`,
    validatePractice: (code) => {
      const formMatch = code.match(/<form\b[^>]*>([\s\S]*?)<\/form>/i);
      if (!formMatch) return { ok: false, message: 'Cần có thẻ <form>...</form>.' };
      const inputs = [...formMatch[1].matchAll(/<input\b[^>]*\bname\s*=\s*["'][^"']+["'][^>]*>/gi)];
      const hasSubmit = /<button\b[^>]*\btype\s*=\s*["']submit["'][^>]*>[\s\S]*?<\/button>/i.test(formMatch[1]);
      if (inputs.length < 2) return { ok: false, message: 'Bên trong <form> cần có ít nhất 2 thẻ <input> có thuộc tính name.' };
      if (!hasSubmit) return { ok: false, message: 'Bên trong <form> cần có <button type="submit">...</button> có nội dung.' };
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã hoàn thành biểu mẫu chuẩn cho Bài 45!' };
    },
    quiz: {
      question: 'Trong một biểu mẫu hoàn chỉnh, yếu tố nào giúp người dùng biết chính xác từng ô nhập yêu cầu thông tin gì?',
      options: [
        'Nhãn <label> rõ nghĩa liên kết với ô nhập và thông báo hướng dẫn cụ thể',
        'Đặt thật nhiều ô nhập không có nhãn mô tả',
        'Chỉ sử dụng nút reset duy nhất'
      ],
      answer: 0
    }
  },
  {
    id: 46,
    task: 4,
    title: 'Bài 46: Vùng vẽ đồ họa động với thẻ <canvas> và nguyên tắc sử dụng',
    explanation: [
      'Thẻ <canvas> cung cấp một vùng bitmap trên trang web để vẽ đồ họa 2D hoặc 3D bằng mã kịch bản (như biểu đồ, trò chơi hoặc mô phỏng).',
      'Khác với <svg> lưu các đối tượng vector riêng lẻ trong DOM, <canvas> vẽ trực tiếp lên bề mặt điểm ảnh.',
      'Luôn cung cấp thuộc tính width, height và nội dung văn bản dự phòng bên trong <canvas> cho trình duyệt cũ hoặc thiết bị hỗ trợ kém.'
    ],
    exampleCode: `<canvas id="bangVe" width="240" height="90">
  Trình duyệt của bạn không hỗ trợ phần tử canvas.
</canvas>`,
    practicePrompt: 'Hãy viết một thẻ <canvas> có thuộc tính width, height và nội dung dự phòng bên trong.',
    starterCode: `<canvas id="khungVe" width="" height=""></canvas>`,
    validatePractice: (code) => {
      const match = code.match(/<canvas\b[^>]*\bwidth\s*=\s*["'][^"']+["'][^>]*\bheight\s*=\s*["'][^"']+["'][^>]*>([\s\S]*?)<\/canvas>/i)
        || code.match(/<canvas\b[^>]*\bheight\s*=\s*["'][^"']+["'][^>]*\bwidth\s*=\s*["'][^"']+["'][^>]*>([\s\S]*?)<\/canvas>/i);
      if (!match || !match[1].trim()) {
        return { ok: false, message: 'Thẻ <canvas> cần có đủ width, height và nội dung dự phòng bên trong.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Thẻ <canvas> với kích thước và nội dung dự phòng đã hợp lệ.' };
    },
    quiz: {
      question: 'Điểm khác nhau cốt lõi giữa <canvas> và <svg> là gì?',
      options: [
        '<canvas> là bề mặt vẽ điểm ảnh (bitmap), còn <svg> quản lý hình học vector',
        '<canvas> chỉ dùng để phát âm thanh MP3',
        '<svg> không thể hiển thị trên trình duyệt hiện đại'
      ],
      answer: 0
    }
  },
  {
    id: 47,
    task: 4,
    title: 'Bài 47: Thanh đo tiến độ <progress> và thang đo giá trị <meter>',
    explanation: [
      'Thẻ <progress> biểu diễn mức độ hoàn thành của một tiến trình hướng tới mục tiêu (ví dụ: hoàn thành 24 trên 60 bài học), dùng thuộc tính value và max.',
      'Thẻ <meter> biểu diễn một giá trị đo lường trong một khoảng xác định (ví dụ: mức pin, điểm số, dung lượng đĩa), hỗ trợ min, max, low, high và optimum.',
      'Cần phân biệt rõ: <progress> cho tiến trình hoàn thành, còn <meter> cho giá trị định lượng trên thang đo.'
    ],
    exampleCode: `<label for="tienDoHoc">Tiến độ khóa học:</label>
<progress id="tienDoHoc" value="46" max="60">46/60</progress>

<label for="diemDanhGia">Mức độ hoàn thành:</label>
<meter id="diemDanhGia" min="0" max="100" low="50" high="80" optimum="95" value="85">85%</meter>`,
    practicePrompt: 'Hãy tạo một thẻ <progress> có thuộc tính value và max, cùng một thẻ <meter> có thuộc tính value.',
    starterCode: `<progress value="10" max="60"></progress>
<meter min="0" max="100" value="75"></meter>`,
    validatePractice: (code) => {
      const hasProgress = /<progress\b[^>]*\bvalue\s*=\s*["'][^"']+["'][^>]*\bmax\s*=\s*["'][^"']+["'][^>]*>/i.test(code)
        || (/<progress\b[^>]*>/i.test(code) && /\bvalue\b/i.test(code) && /\bmax\b/i.test(code));
      const hasMeter = /<meter\b[^>]*\bvalue\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      if (!hasProgress || !hasMeter) {
        return { ok: false, message: 'Cần có thẻ <progress> (có value và max) cùng thẻ <meter> (có value).' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã phân biệt và dùng đúng <progress> và <meter>.' };
    },
    quiz: {
      question: 'Thẻ nào phù hợp nhất để thể hiện mức độ hoàn thành của một tác vụ (ví dụ 30/60 bài)?',
      options: ['<progress>', '<meter>', '<hr>'],
      answer: 0
    }
  },
  {
    id: 48,
    task: 4,
    title: 'Bài 48: Chú thích ngữ âm Đông Á với <ruby>, <rt> và <rp>',
    explanation: [
      'Cặp thẻ <ruby> và <rt> (ruby text) dùng để chú thích cách đọc hoặc phiên âm nhỏ đặt phía trên/dưới văn bản gốc, phổ biến trong tiếng Trung, tiếng Nhật hoặc chú thích thuật ngữ đặc thù.',
      'Thẻ <rp> (ruby parenthesis) cung cấp dấu ngoặc dự phòng cho những môi trường không hiển thị kiểu ruby chuyên biệt.',
      'Cấu trúc chuẩn đặt đoạn chú thích <rt> bên trong phần tử <ruby> bao quanh chữ gốc.'
    ],
    exampleCode: `<ruby>
  Thư pháp <rp>(</rp><rt>thư đạo / nghệ thuật viết chữ</rt><rp>)</rp>
</ruby>`,
    practicePrompt: 'Hãy viết một khối <ruby> có chứa nội dung chữ gốc và thẻ <rt> có nội dung chú thích.',
    starterCode: `<ruby>
  <rt></rt>
</ruby>`,
    validatePractice: (code) => {
      const rubyMatch = code.match(/<ruby\b[^>]*>([\s\S]*?)<\/ruby>/i);
      const rtText = code.match(/<rt\b[^>]*>([\s\S]*?)<\/rt>/i)?.[1]?.trim();
      if (!rubyMatch || !rtText) {
        return { ok: false, message: 'Cần có khối <ruby> và thẻ <rt> chứa nội dung chú thích.' };
      }
      const outsideRt = rubyMatch[1].replace(/<rt\b[^>]*>[\s\S]*?<\/rt>/gi, '').replace(/<rp\b[^>]*>[\s\S]*?<\/rp>/gi, '').trim();
      if (!outsideRt) {
        return { ok: false, message: 'Cần có văn bản gốc bên trong <ruby> ngoài thẻ <rt>.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Cấu trúc <ruby> và <rt> đã chuẩn xác.' };
    },
    quiz: {
      question: 'Trong khối <ruby>, thẻ nào chứa phần chú thích hiển thị đi kèm văn bản chính?',
      options: ['<rt>', '<tfoot>', '<colgroup>'],
      answer: 0
    }
  },
  {
    id: 49,
    task: 4,
    title: 'Bài 49: Xử lý hướng văn bản hai chiều với <bdi> và <bdo>',
    explanation: [
      'Khi trang web có nội dung trộn lẫn nhiều hướng viết (ví dụ văn bản tiếng Việt/Anh viết từ trái sang phải kết hợp chuỗi ký tự có hướng ngược lại), trình duyệt cần xử lý đúng thứ tự hiển thị hai chiều (bidirectional text).',
      'Thẻ <bdi> (bidirectional isolation) cô lập một đoạn văn bản để hướng đọc của nó không làm xáo trộn văn bản xung quanh.',
      'Thẻ <bdo dir="rtl"> hoặc <bdo dir="ltr"> ép buộc hướng hiển thị văn bản theo chiều chỉ định.'
    ],
    exampleCode: `<p>Tên người dùng: <bdi>Minh_2026</bdi></p>
<p><bdo dir="ltr">Văn bản hướng trái sang phải</bdo></p>`,
    practicePrompt: 'Hãy viết một thẻ <bdi> có nội dung và một thẻ <bdo> có thuộc tính dir cùng nội dung.',
    starterCode: `<bdi></bdi>
<bdo dir="ltr"></bdo>`,
    validatePractice: (code) => {
      const bdiText = code.match(/<bdi\b[^>]*>([\s\S]*?)<\/bdi>/i)?.[1]?.trim();
      const bdoMatch = code.match(/<bdo\b[^>]*\bdir\s*=\s*["'](ltr|rtl)["'][^>]*>([\s\S]*?)<\/bdo>/i);
      if (!bdiText || !bdoMatch || !bdoMatch[2].trim()) {
        return { ok: false, message: 'Cần có <bdi> có nội dung và <bdo dir="ltr|rtl"> có nội dung bên trong.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã sử dụng <bdi> và <bdo> đúng chuẩn.' };
    },
    quiz: {
      question: 'Thẻ <bdi> giúp ích gì khi hiển thị dữ liệu động trộn lẫn trong văn bản?',
      options: [
        'Cô lập hướng văn bản của phần tử con để tránh ảnh hưởng bố cục chữ xung quanh',
        'Tự động dịch từ vựng sang tiếng Pháp',
        'Tạo hiệu ứng đổ bóng cho đoạn văn'
      ],
      answer: 0
    }
  },
  {
    id: 50,
    task: 4,
    title: 'Bài 50: Ngắt dòng tùy chọn với <wbr>, định dạng biến <var> và phím bấm <kbd>',
    explanation: [
      'Thẻ <wbr> (word break opportunity) đánh dấu vị trí cho phép trình duyệt xuống dòng nếu cần thiết với các chuỗi dài không có dấu cách.',
      'Thẻ <var> biểu diễn tên biến trong công thức toán học hoặc lập trình; thẻ <kbd> biểu diễn thao tác bàn phím hoặc đầu vào từ người dùng.',
      'Sử dụng đúng các thẻ này giúp tài liệu kỹ thuật rõ ràng và dễ đọc hơn.'
    ],
    exampleCode: `<p>Nhấn tổ hợp phím <kbd>Ctrl</kbd> + <kbd>S</kbd> để lưu file.</p>
<p>Biến <var>tongBai</var> có giá trị tối đa là 60.</p>
<p>Đường dẫn mẫu: https://hocvien.lapcode100.example/<wbr>bai-hoc-so-50</p>`,
    practicePrompt: 'Hãy viết một thẻ <kbd> có tên phím và một thẻ <var> có tên biến.',
    starterCode: `<kbd></kbd>
<var></var>`,
    validatePractice: (code) => {
      const kbdText = code.match(/<kbd\b[^>]*>([\s\S]*?)<\/kbd>/i)?.[1]?.trim();
      const varText = code.match(/<var\b[^>]*>([\s\S]*?)<\/var>/i)?.[1]?.trim();
      if (!kbdText || !varText) {
        return { ok: false, message: 'Cần có nội dung bên trong cả thẻ <kbd> và thẻ <var>.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã dùng <kbd> và <var> chuẩn xác.' };
    },
    quiz: {
      question: 'Thẻ HTML nào dùng để biểu diễn phím hoặc tổ hợp phím do người dùng bấm?',
      options: ['<kbd>', '<var>', '<samp>'],
      answer: 0
    }
  },
  {
    id: 51,
    task: 4,
    title: 'Bài 51: Mẫu nội dung ẩn tái sử dụng với <template>',
    explanation: [
      'Thẻ <template> chứa một đoạn mã HTML được trình duyệt phân tích cú pháp nhưng không hiển thị trực tiếp lên giao diện khi tải trang.',
      'Nội dung bên trong <template> có thể được nhân bản và chèn vào DOM khi cần bằng JavaScript thông qua thuộc tính template.content.',
      'Đây là cách gọn gàng để định nghĩa khuôn mẫu giao diện lặp lại mà không tạo sẵn phần tử rác trên trang.'
    ],
    exampleCode: `<template id="mauTheBaiHoc">
  <article class="the-bai-hoc">
    <h3>Tiêu đề bài học</h3>
    <p>Mô tả ngắn gọn nội dung bài học.</p>
  </article>
</template>`,
    practicePrompt: 'Hãy tạo một thẻ <template id="..."> có chứa cấu trúc HTML bên trong (ví dụ một thẻ <p> hoặc <div>).',
    starterCode: `<template id="mau-moi">
  <p></p>
</template>`,
    validatePractice: (code) => {
      const tplMatch = code.match(/<template\b[^>]*\bid\s*=\s*["'][^"']+["'][^>]*>([\s\S]*?)<\/template>/i);
      if (!tplMatch || !tplMatch[1].trim()) {
        return { ok: false, message: 'Cần có thẻ <template id="..."> chứa mã HTML bên trong.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Khối mẫu <template> đã được tạo hợp lệ.' };
    },
    quiz: {
      question: 'Đặc điểm của nội dung nằm bên trong thẻ <template> khi trang mới tải là gì?',
      options: [
        'Không hiển thị trực tiếp lên giao diện cho đến khi được kích hoạt/chèn vào DOM',
        'Tự động gửi lên máy chủ dưới dạng tệp nén',
        'Bị xóa bỏ khỏi mã nguồn trình duyệt ngay lập tức'
      ],
      answer: 0
    }
  },
  {
    id: 52,
    task: 4,
    title: 'Bài 52: Thuộc tính toàn cục hữu ích (hidden, tabindex, contenteditable, spellcheck)',
    explanation: [
      'Thuộc tính hidden ẩn phần tử khỏi hiển thị thông thường; tabindex="0" đưa phần tử vào thứ tự chuyển tiêu điểm bằng phím Tab.',
      'Thuộc tính contenteditable="true" cho phép người dùng chỉnh sửa nội dung trực tiếp trên phần tử; spellcheck kiểm tra chính tả của nội dung nhập.',
      'Sử dụng đúng tabindex giúp người dùng điều hướng bàn phím mạch lạc, tránh đặt số dương lớn gây rối thứ tự Tab.'
    ],
    exampleCode: `<div contenteditable="true" spellcheck="true">
  Bạn có thể bấm vào đây để thử chỉnh sửa nội dung trực tiếp.
</div>
<button type="button" tabindex="0">Nút có thể dùng phím Tab</button>`,
    practicePrompt: 'Hãy tạo một phần tử có thuộc tính contenteditable="true" và một phần tử có tabindex="0".',
    starterCode: `<div contenteditable="true">Nội dung mẫu</div>
<button type="button" tabindex="0">Nút bấm</button>`,
    validatePractice: (code) => {
      const hasEditable = /<[a-z0-9]+\b[^>]*\bcontenteditable\s*=\s*["']true["'][^>]*>/i.test(code);
      const hasTabindex = /<[a-z0-9]+\b[^>]*\btabindex\s*=\s*["']0["'][^>]*>/i.test(code);
      if (!hasEditable || !hasTabindex) {
        return { ok: false, message: 'Cần có một phần tử có contenteditable="true" và một phần tử có tabindex="0".' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã sử dụng thuộc tính toàn cục contenteditable và tabindex chính xác.' };
    },
    quiz: {
      question: 'Thuộc tính tabindex="0" trên một phần tử có ý nghĩa gì?',
      options: [
        'Cho phép phần tử nhận tiêu điểm bàn phím theo thứ tự tự nhiên của tài liệu',
        'Đặt kích thước phông chữ của phần tử bằng 0',
        'Khóa không cho người dùng cuộn trang'
      ],
      answer: 0
    }
  },
  {
    id: 53,
    task: 4,
    title: 'Bài 53: Tối ưu tải tài nguyên với thuộc tính loading, decoding và fetchpriority',
    explanation: [
      'Trên các trang có nhiều ảnh hoặc khung nhúng, thuộc tính loading="lazy" trên <img> hoặc <iframe> trì hoãn tải tài nguyên nằm ngoài vùng nhìn thấy cho đến khi người dùng cuộn gần tới.',
      'Thuộc tính decoding="async" cho phép trình duyệt giải mã ảnh bất đồng bộ để giảm nguy cơ giật khung hình.',
      'Với ảnh quan trọng ngay đầu trang, nên giữ loading="eager" hoặc mặc định để hiển thị sớm.'
    ],
    exampleCode: `<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='60'%3E%3Crect width='140' height='60' fill='%23dbeafe'/%3E%3Ctext x='18' y='35' font-size='13' fill='%230f172a'%3EẢnh tối ưu%3C/text%3E%3C/svg%3E" alt="Ảnh tối ưu tải trang" loading="lazy" decoding="async">`,
    practicePrompt: 'Hãy viết một thẻ <img> có thuộc tính src, alt và loading="lazy" (hoặc decoding="async").',
    starterCode: `<img src="" alt="" loading="lazy">`,
    validatePractice: (code) => {
      const hasSrcAlt = /<img\b[^>]*\bsrc\s*=\s*["'][^"']+["'][^>]*\balt\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      const hasPerfAttr = /<img\b[^>]*\b(loading\s*=\s*["'](lazy|eager)["']|decoding\s*=\s*["'](async|sync|auto)["'])[^>]*>/i.test(code);
      if (!hasSrcAlt || !hasPerfAttr) {
        return { ok: false, message: 'Thẻ <img> cần có src, alt và thuộc tính loading hoặc decoding hợp lệ.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Thuộc tính tối ưu tải hình ảnh đã được khai báo chuẩn xác.' };
    },
    quiz: {
      question: 'Thuộc tính loading="lazy" trên thẻ <img> giúp ích gì?',
      options: [
        'Trì hoãn tải ảnh chưa nằm trong vùng hiển thị để tiết kiệm băng thông ban đầu',
        'Tự động tăng độ phân giải ảnh lên 4K',
        'Chuyển ảnh thành đoạn văn bản'
      ],
      answer: 0
    }
  },
  {
    id: 54,
    task: 4,
    title: 'Bài 54: Cấu trúc SEO nền tảng bằng HTML (tiêu đề, thẻ mô tả, cấu trúc heading và liên kết)',
    explanation: [
      'SEO (Search Engine Optimization) bắt đầu từ cấu trúc HTML sạch và rõ nghĩa: mỗi trang có <title> riêng biệt, mô tả ngắn gọn trong <meta name="description"> và phân cấp tiêu đề logic (<h1> -> <h2> -> <h3>).',
      'Văn bản liên kết (anchor text) nên mô tả rõ đích đến thay vì chỉ viết "bấm vào đây".',
      'HTML chuẩn xác giúp công cụ tìm kiếm thu thập và hiểu đúng chủ đề từng trang mà không cần thủ thuật nhồi nhét từ khóa.'
    ],
    exampleCode: `<head>
  <meta charset="UTF-8">
  <title>Hướng dẫn HTML chuẩn SEO — Lập Code 100</title>
  <meta name="description" content="Tìm hiểu cách viết tiêu đề, mô tả, heading và liên kết rõ nghĩa trong HTML.">
</head>
<body>
  <h1>Tối ưu cấu trúc HTML cho công cụ tìm kiếm</h1>
  <p>Xem <a href="#chi-tiet">danh sách tiêu chí cấu trúc</a>.</p>
</body>`,
    practicePrompt: 'Hãy viết một thẻ <meta name="description" content="..."> có mô tả và một thẻ <h1> có tiêu đề rõ nghĩa.',
    starterCode: `<meta name="description" content="">
<h1></h1>`,
    validatePractice: (code) => {
      const desc = code.match(/<meta\b[^>]*\bname\s*=\s*["']description["'][^>]*\bcontent\s*=\s*["']([^"']+)["'][^>]*>/i)?.[1]?.trim();
      const h1 = code.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.trim();
      if (!desc || !h1) {
        return { ok: false, message: 'Cần có <meta name="description" content="..."> có nội dung và thẻ <h1> có tiêu đề.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Thẻ mô tả SEO và tiêu đề chính <h1> đã hợp lệ.' };
    },
    quiz: {
      question: 'Cách viết văn bản liên kết (<a>) nào tốt cho cả người dùng và công cụ tìm kiếm?',
      options: [
        'Viết cụm từ mô tả rõ nội dung trang đích, ví dụ "Xem lộ trình 60 bài HTML"',
        'Chỉ viết "tại đây" cho mọi liên kết trên trang',
        'Để trống nội dung bên trong thẻ <a>'
      ],
      answer: 0
    }
  },
  {
    id: 55,
    task: 4,
    title: 'Bài 55: Kiểm tra lỗi cú pháp, thẻ lồng nhau sai và quy tắc chuẩn hóa mã HTML',
    explanation: [
      'Các lỗi HTML phổ biến gồm: quên đóng thẻ, đóng sai thứ tự khi lồng thẻ (ví dụ <p><div></div></p>), trùng lặp id trong cùng một trang, hoặc thiếu thuộc tính bắt buộc như alt.',
      'Trình duyệt có cơ chế tự sửa lỗi để vẫn hiển thị trang, nhưng việc dựa vào cơ chế này dễ gây lệch bố cục hoặc sai ngữ nghĩa.',
      'Hãy duy trì thói quen thụt lề nhất quán, dùng chữ thường cho tên thẻ/thuộc tính và kiểm tra kỹ từng khối trước khi bàn giao.'
    ],
    exampleCode: `<!-- Chuẩn: đóng thẻ đúng thứ tự và id duy nhất -->
<section id="muc-kiem-tra">
  <h2>Kiểm tra cấu trúc hợp lệ</h2>
  <p>Mỗi phần tử có thẻ đóng tương ứng và thuộc tính rõ ràng.</p>
</section>`,
    practicePrompt: 'Hãy viết một cấu trúc gồm <section id="hop-chuan"> chứa <h2> có tiêu đề và <p> có nội dung.',
    starterCode: `<section id="hop-chuan">
  <h2></h2>
  <p></p>
</section>`,
    validatePractice: (code) => {
      const hasSection = /<section\b[^>]*\bid\s*=\s*["'][^"']+["'][^>]*>[\s\S]*<\/section>/i.test(code);
      const h2 = code.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i)?.[1]?.trim();
      const p = code.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1]?.trim();
      if (!hasSection || !h2 || !p) {
        return { ok: false, message: 'Cần có <section id="..."> chứa <h2> và <p> đều có nội dung rõ ràng.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Cấu trúc HTML sạch, đúng thứ tự đóng thẻ.' };
    },
    quiz: {
      question: 'Vì sao không nên lồng thẻ khối <div> bên trong thẻ đoạn văn <p>?',
      options: [
        'Trình duyệt sẽ tự động ngắt/đóng thẻ <p> sớm hơn dự kiến, làm sai cấu trúc cây DOM',
        'Thẻ <p> không bao giờ được phép đứng trước <div>',
        'Lệnh này làm trang web tự động xóa file CSS'
      ],
      answer: 0
    }
  },
  {
    id: 56,
    task: 4,
    title: 'Bài 56: Tổ chức dự án đa trang và quy ước đặt tên file, thư mục chuyên nghiệp',
    explanation: [
      'Khi dự án lớn dần, việc chia thành nhiều trang (như index.html, gioi-thieu.html, lien-he.html) và thư mục riêng cho tài nguyên giúp dễ quản lý và bảo trì.',
      'Nên đặt tên file và thư mục bằng chữ thường, dùng dấu gạch ngang thay khoảng trắng (ví dụ: bai-giang-html.html), tránh ký tự tiếng Việt có dấu hoặc ký tự đặc biệt trên đường dẫn URL.',
      'Giữ đường dẫn liên kết nhất quán giữa các trang giúp tránh lỗi 404 khi triển khai thực tế.'
    ],
    exampleCode: `<nav aria-label="Điều hướng đa trang">
  <a href="./index.html">Trang chủ</a>
  <a href="./chuong-trinh.html">Chương trình</a>
  <a href="./lien-he.html">Liên hệ</a>
</nav>`,
    practicePrompt: 'Hãy tạo một thẻ <nav> chứa ít nhất hai thẻ <a href="..."> có đường dẫn file và nội dung hiển thị.',
    starterCode: `<nav>
  <a href="index.html"></a>
  <a href="gioi-thieu.html"></a>
</nav>`,
    validatePractice: (code) => {
      const navMatch = code.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i);
      if (!navMatch) return { ok: false, message: 'Cần có thẻ <nav>...</nav>.' };
      const links = [...navMatch[1].matchAll(/<a\b[^>]*\bhref\s*=\s*["'][^"']+["'][^>]*>([\s\S]*?)<\/a>/gi)]
        .filter((m) => m[1].trim());
      if (links.length < 2) return { ok: false, message: 'Bên trong <nav> cần có ít nhất 2 liên kết <a href="..."> có nội dung.' };
      return { ok: true, message: 'Đạt yêu cầu: Điều hướng đa trang trong <nav> đã hợp lệ.' };
    },
    quiz: {
      question: 'Quy ước nào phù hợp nhất khi đặt tên file HTML trên website thực tế?',
      options: [
        'Dùng chữ thường, phân tách từ bằng dấu gạch ngang, không khoảng trắng, ví dụ: thong-tin-khoa-hoc.html',
        'Dùng tên có khoảng trắng và ký tự đặc biệt như: Bai 1 / ???.html',
        'Đặt tên trùng nhau cho mọi file trong cùng thư mục'
      ],
      answer: 0
    }
  },
  {
    id: 57,
    task: 4,
    title: 'Bài 57: Bảo mật cơ bản khi viết HTML (liên kết an toàn, biểu mẫu và tránh chèn mã nguy hiểm)',
    explanation: [
      'Khi tạo liên kết mở tab mới (target="_blank"), luôn thêm rel="noopener noreferrer".',
      'Với biểu mẫu nhạy cảm (như mật khẩu, tài khoản), sử dụng phương thức gửi an toàn qua kết nối HTTPS và thuộc tính autocomplete phù hợp (như autocomplete="current-password" hoặc autocomplete="off" khi cần).',
      'Không bao giờ tin cậy dữ liệu đầu vào chưa được kiểm duyệt; mọi dữ liệu người dùng nhập cần được xử lý an toàn ở tầng ứng dụng và máy chủ.'
    ],
    exampleCode: `<p>
  Tài liệu tham khảo:
  <a href="https://html.spec.whatwg.org" target="_blank" rel="noopener noreferrer">Đặc tả HTML</a>
</p>
<form method="post">
  <label for="passField">Mật khẩu:</label>
  <input type="password" id="passField" name="password" autocomplete="current-password" required>
</form>`,
    practicePrompt: 'Hãy tạo một liên kết <a href="https://example.com" target="_blank" rel="noopener noreferrer"> có nội dung.',
    starterCode: `<a href="" target="_blank" rel=""></a>`,
    validatePractice: (code) => {
      const match = code.match(/<a\b[^>]*\bhref\s*=\s*["'][^"']+["'][^>]*>([\s\S]*?)<\/a>/i);
      const hasNoopener = /\brel\s*=\s*["'][^"']*noopener[^"']*["']/i.test(code);
      if (!match || !match[1].trim() || !hasNoopener) {
        return { ok: false, message: 'Cần có liên kết <a href="..."> có nội dung và thuộc tính rel chứa noopener.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Liên kết an toàn với rel="noopener..." đã hợp lệ.' };
    },
    quiz: {
      question: 'Vì sao cần cẩn trọng khi xử lý nội dung do người dùng nhập vào trang web?',
      options: [
        'Để ngăn ngừa nguy cơ chèn mã độc hại (như XSS) và đảm bảo toàn vẹn dữ liệu',
        'Vì thẻ <p> sẽ tự động xóa chữ của người dùng',
        'Vì trình duyệt cấm người dùng gõ bàn phím'
      ],
      answer: 0
    }
  },
  {
    id: 58,
    task: 4,
    title: 'Bài 58: Tư duy thiết kế giao diện gọn gàng, dễ đọc và ưu tiên nội dung thực chất',
    explanation: [
      'Một trang web HTML hiệu quả đặt sự rõ ràng, phân cấp thông tin và khả năng đọc lên hàng đầu trước mọi yếu tố trang trí.',
      'Giữ cấu trúc gọn gàng, tránh tạo các thành phần thừa không phục vụ mục đích học tập hoặc thao tác của người dùng.',
      'Đảm bảo độ tương phản, kích thước chữ, nhãn điều khiển và bố cục linh hoạt trên nhiều kích thước màn hình.'
    ],
    exampleCode: `<main aria-label="Nội dung trọng tâm">
  <h1>Nguyên tắc thiết kế rõ ràng</h1>
  <p>Tập trung vào cấu trúc mạch lạc, tiêu đề chính xác và thao tác trực quan.</p>
</main>`,
    practicePrompt: 'Hãy viết một khối <main> chứa một thẻ <h1> có tiêu đề rõ ràng và một đoạn văn <p> giải thích.',
    starterCode: `<main>
  <h1></h1>
  <p></p>
</main>`,
    validatePractice: (code) => {
      const hasMain = /<main\b[^>]*>[\s\S]*<\/main>/i.test(code);
      const h1 = code.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.trim();
      const p = code.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1]?.trim();
      if (!hasMain || !h1 || !p) {
        return { ok: false, message: 'Cần có <main> chứa tiêu đề <h1> và đoạn văn <p> có nội dung.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Cấu trúc <main> rõ ràng và tập trung nội dung.' };
    },
    quiz: {
      question: 'Yếu tố nào nên được ưu tiên hàng đầu khi xây dựng một trang web chất lượng?',
      options: [
        'Tính chính xác của nội dung, cấu trúc rõ ràng và khả năng sử dụng thực tế',
        'Nhồi nhét thật nhiều hiệu ứng và thành phần không liên quan',
        'Ẩn tiêu đề và nội dung chính của trang'
      ],
      answer: 0
    }
  },
  {
    id: 59,
    task: 4,
    title: 'Bài 59: Dựng trang giới thiệu hồ sơ học tập hoàn chỉnh bằng HTML chuẩn mực',
    explanation: [
      'Trước khi bước vào bài tổng kết cuối cùng, hãy thực hành ghép nối các thành phần quen thuộc: tiêu đề, đoạn văn, danh sách kỹ năng, liên kết và khối nội dung chính.',
      'Kiểm tra từng thẻ để chắc chắn không có thẻ mở bị bỏ ngỏ và mọi liên kết đều có đích đến rõ ràng.',
      'Đây là bước rèn luyện tính hệ thống khi xây dựng một trang hoàn chỉnh từ đầu.'
    ],
    exampleCode: `<header>
  <h1>Hồ sơ học tập HTML</h1>
  <p>Học viên lộ trình Lập Code 100</p>
</header>
<main>
  <h2>Kỹ năng đã rèn luyện</h2>
  <ul>
    <li>Cấu trúc tài liệu và thẻ ngữ nghĩa HTML5</li>
    <li>Biểu mẫu, bảng biểu và khả năng tiếp cận</li>
  </ul>
</main>`,
    practicePrompt: 'Hãy tạo một khối <header> có <h1> và một khối <main> có danh sách <ul> chứa ít nhất 2 mục <li>.',
    starterCode: `<header>
  <h1></h1>
</header>
<main>
  <ul>
    <li></li>
  </ul>
</main>`,
    validatePractice: (code) => {
      const h1 = code.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.trim();
      const ulMatch = code.match(/<ul\b[^>]*>([\s\S]*?)<\/ul>/i);
      const lis = ulMatch ? [...ulMatch[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => m[1].trim()).filter(Boolean) : [];
      if (!h1 || lis.length < 2) {
        return { ok: false, message: 'Cần có <h1> có tiêu đề và danh sách <ul> có ít nhất 2 mục <li> có nội dung.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Trang hồ sơ học tập đã có đầy đủ cấu trúc chính.' };
    },
    quiz: {
      question: 'Khi ghép nhiều phần tử HTML thành một trang hoàn chỉnh, việc kiểm tra nào nên thực hiện trước khi bàn giao?',
      options: [
        'Kiểm tra cấu trúc thẻ đóng mở, thuộc tính cần thiết, liên kết và hiển thị thực tế',
        'Chỉ nhìn lướt qua mã nguồn mà không chạy thử trên trình duyệt',
        'Xóa toàn bộ thẻ tiêu đề để trang ngắn hơn'
      ],
      answer: 0
    }
  },
  {
    id: 60,
    task: 4,
    title: 'Bài 60: Tổng kết toàn bộ lộ trình HTML 60 bài (Hoàn thành Task 4)',
    explanation: [
      'Chúc mừng bạn đã đến bài học cuối cùng trong lộ trình 60 bài HTML của Lập Code 100 — trải dài từ cấu trúc nền tảng, văn bản, danh sách, liên kết, đa phương tiện, bảng biểu, bố cục ngữ nghĩa, biểu mẫu đến các thành phần nâng cao và tối ưu chuẩn mực.',
      'HTML là nền móng vững chắc để bạn tiếp tục học thêm CSS trình bày giao diện, JavaScript xử lý tương tác và các công nghệ phát triển web hiện đại.',
      'Sau khi hoàn thành Bài 60, hãy thực hiện bài kiểm tra tổng hợp Task 4 (bao trùm kiến thức từ Bài 1 đến Bài 60) để khép lại trọn vẹn chặng đường.'
    ],
    exampleCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Hoàn thành 60 bài HTML — Lập Code 100</title>
</head>
<body>
  <header>
    <h1>Hoàn thành lộ trình 60 bài HTML</h1>
  </header>
  <main>
    <p>Đã nắm vững cấu trúc HTML5, ngữ nghĩa, bảng, biểu mẫu và kỹ thuật chuẩn hóa.</p>
  </main>
  <footer>
    <p>Lập Code 100 — Sẵn sàng phát triển tiếp với CSS và JavaScript.</p>
  </footer>
</body>
</html>`,
    practicePrompt: 'Hãy viết một cấu trúc hoàn chỉnh có <!DOCTYPE html>, thẻ <head> có <title>, và thẻ <body> chứa <main> có nội dung.',
    starterCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <title></title>
</head>
<body>
  <main></main>
</body>
</html>`,
    validatePractice: (code) => {
      const hasDoctype = /<!doctype\s+html>/i.test(code);
      const title = code.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim();
      const main = code.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]?.trim();
      if (!hasDoctype || !title || !main) {
        return { ok: false, message: 'Cần có <!DOCTYPE html>, thẻ <title> có nội dung và thẻ <main> có nội dung bên trong.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã hoàn thành bài học thứ 60 của chương trình Lập Code 100!' };
    },
    quiz: {
      question: 'Sau khi hoàn thành nền tảng cấu trúc HTML 60 bài, bước phát triển tiếp theo hợp lý nhất trong lộ trình web là gì?',
      options: [
        'Học CSS để định dạng giao diện/bố cục và học JavaScript để xây dựng tương tác động',
        'Ngừng đọc tài liệu và không cần kiểm tra mã nguồn nữa',
        'Thay thế toàn bộ thẻ HTML bằng hình ảnh chụp màn hình'
      ],
      answer: 0
    }
  }
];
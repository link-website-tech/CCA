window.LESSONS_PART_1 = [
  {
    id: 1,
    task: 1,
    title: 'Bài 1: Tổng quan về Web và vai trò của HTML',
    explanation: [
      'HTML (HyperText Markup Language — Ngôn ngữ đánh dấu siêu văn bản) là ngôn ngữ nền tảng dùng để xác định cấu trúc và ý nghĩa của nội dung trên trang web.',
      'HTML không phải là ngôn ngữ lập trình có điều kiện hay vòng lặp; thay vào đó, HTML sử dụng các thẻ (tag) để đánh dấu đâu là tiêu đề, đoạn văn, liên kết, danh sách hoặc biểu mẫu.',
      'Khi mở một file HTML bằng trình duyệt (như Chrome, Edge, Firefox, Safari), trình duyệt sẽ đọc mã HTML từ trên xuống dưới và dựng thành cây cấu trúc DOM để hiển thị cho người dùng.'
    ],
    exampleCode: `<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8">
    <title>Trang web đầu tiên</title>
  </head>
  <body>
    <h1>Chào mừng đến với Lập Code 100</h1>
    <p>HTML tạo nên khung cấu trúc cho mọi trang web.</p>
  </body>
</html>`,
    practicePrompt: 'Hãy viết một đoạn mã HTML có chứa thẻ tiêu đề chính <h1> với nội dung "Học HTML cơ bản" và một đoạn văn <p> giới thiệu ngắn.',
    starterCode: `<h1></h1>
<p></p>`,
    validatePractice: (code) => {
      const hasH1 = /<h1\b[^>]*>[\s\S]*?<\/h1>/i.test(code);
      const hasP = /<p\b[^>]*>[\s\S]*?<\/p>/i.test(code);
      const h1Text = code.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.trim() || '';
      const pText = code.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1]?.trim() || '';
      if (!hasH1 || !h1Text) return { ok: false, message: 'Bạn cần viết nội dung bên trong thẻ <h1>.' };
      if (!hasP || !pText) return { ok: false, message: 'Bạn cần viết nội dung bên trong thẻ <p>.' };
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã tạo đúng cấu trúc tiêu đề <h1> và đoạn văn <p>.' };
    },
    quiz: {
      question: 'Vai trò cốt lõi của HTML trong phát triển web là gì?',
      options: [
        'Định nghĩa cấu trúc và ngữ nghĩa nội dung của trang web',
        'Quản lý cơ sở dữ liệu máy chủ',
        'Biên dịch mã máy cho bộ xử lý'
      ],
      answer: 0
    }
  },
  {
    id: 2,
    task: 1,
    title: 'Bài 2: Cấu trúc chuẩn của một tài liệu HTML5',
    explanation: [
      'Một tài liệu HTML5 chuẩn bắt đầu bằng khai báo <!DOCTYPE html> ở dòng đầu tiên để báo cho trình duyệt biết tài liệu tuân theo chuẩn HTML5 hiện đại.',
      'Thẻ <html> bao bọc toàn bộ nội dung trang web, thường đi kèm thuộc tính lang="vi" để khai báo ngôn ngữ tiếng Việt phục vụ trợ năng và công cụ tìm kiếm.',
      'Tài liệu HTML được chia thành hai phần chính bên trong <html>: phần <head> chứa thông tin cấu hình ẩn (như bảng mã ký tự, tiêu đề tab) và phần <body> chứa nội dung hiển thị trực tiếp trên màn hình.'
    ],
    exampleCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Cấu trúc HTML5</title>
</head>
<body>
  <p>Nội dung hiển thị nằm trong thẻ body.</p>
</body>
</html>`,
    practicePrompt: 'Hãy tạo khung tài liệu HTML5 đầy đủ gồm <!DOCTYPE html>, thẻ <html lang="vi">, thẻ <head> có <title> và thẻ <body> có nội dung.',
    starterCode: `<!DOCTYPE html>
<html>
<head>
  <title></title>
</head>
<body>
</body>
</html>`,
    validatePractice: (code) => {
      const hasDoctype = /<!doctype\s+html>/i.test(code);
      const hasHtml = /<html\b[^>]*>[\s\S]*<\/html>/i.test(code);
      const hasHead = /<head\b[^>]*>[\s\S]*<\/head>/i.test(code);
      const hasBody = /<body\b[^>]*>[\s\S]*<\/body>/i.test(code);
      const titleText = code.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() || '';
      if (!hasDoctype) return { ok: false, message: 'Thiếu khai báo <!DOCTYPE html> ở đầu tài liệu.' };
      if (!hasHtml || !hasHead || !hasBody) return { ok: false, message: 'Cần có đầy đủ cặp thẻ <html>, <head> và <body>.' };
      if (!titleText) return { ok: false, message: 'Thẻ <title> cần có nội dung tiêu đề trang.' };
      return { ok: true, message: 'Đạt yêu cầu: Khung tài liệu HTML5 của bạn đã đầy đủ và hợp lệ.' };
    },
    quiz: {
      question: 'Khai báo <!DOCTYPE html> ở đầu trang có ý nghĩa gì?',
      options: [
        'Khái báo tài liệu sử dụng chuẩn HTML5 để trình duyệt hiển thị đúng chế độ chuẩn',
        'Tạo một thẻ hiển thị chữ DOCTYPE lên màn hình',
        'Tải thư viện CSS mặc định của trình duyệt'
      ],
      answer: 0
    }
  },
  {
    id: 3,
    task: 1,
    title: 'Bài 3: Thẻ mở, thẻ đóng và phần tử rỗng (Void Element)',
    explanation: [
      'Phần lớn các phần tử HTML có thẻ mở (ví dụ: <p>) và thẻ đóng có dấu gạch chéo (ví dụ: </p>). Nội dung nằm giữa hai thẻ tạo thành phần tử hoàn chỉnh.',
      'Một số phần tử HTML không chứa nội dung văn bản bên trong nên không có thẻ đóng, gọi là phần tử rỗng (void element), tiêu biểu là <br> (xuống dòng) và <hr> (đường kẻ ngang phân cách).',
      'Khi lồng nhiều thẻ vào nhau, bạn phải đóng thẻ theo đúng thứ tự ngược lại (vào sau đóng trước), tránh chồng chéo thẻ gây sai cấu trúc cây DOM.'
    ],
    exampleCode: `<p>Dòng thứ nhất<br>Dòng thứ hai sau thẻ br</p>
<hr>
<p>Đoạn văn bên dưới đường kẻ ngang.</p>`,
    practicePrompt: 'Hãy viết một đoạn văn <p> có sử dụng thẻ xuống dòng <br> và thêm thẻ đường kẻ ngang <hr> bên dưới.',
    starterCode: `<p>Câu đầu tiên
Câu thứ hai</p>`,
    validatePractice: (code) => {
      const hasBr = /<br\s*\/?>/i.test(code);
      const hasHr = /<hr\s*\/?>/i.test(code);
      if (!hasBr) return { ok: false, message: 'Bạn chưa sử dụng thẻ xuống dòng <br>.' };
      if (!hasHr) return { ok: false, message: 'Bạn chưa thêm thẻ đường kẻ ngang <hr>.' };
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã sử dụng chính xác thẻ rỗng <br> và <hr>.' };
    },
    quiz: {
      question: 'Thẻ nào sau đây là phần tử rỗng (không có thẻ đóng)?',
      options: ['<p>', '<br>', '<div>'],
      answer: 1
    }
  },
  {
    id: 4,
    task: 1,
    title: 'Bài 4: Thuộc tính HTML (Attributes) và quy tắc viết chuẩn',
    explanation: [
      'Thuộc tính (attribute) cung cấp thông tin bổ sung cho phần tử HTML và luôn được đặt bên trong thẻ mở theo dạng ten="gia_tri".',
      'Nên đặt giá trị thuộc tính trong dấu ngoặc kép ("...") và phân tách các thuộc tính bằng dấu cách. Tên thẻ và tên thuộc tính nên viết chữ thường để đồng nhất.',
      'Thuộc tính toàn cục (global attributes) như id, class, title, lang có thể dùng cho hầu hết các thẻ HTML.'
    ],
    exampleCode: `<p id="gioi-thieu" class="doan-van-chinh" title="Thông tin tổng quan">
  Nội dung có gắn thuộc tính id, class và title.
</p>`,
    practicePrompt: 'Hãy tạo một thẻ <p> có thuộc tính id="mo-ta" và thuộc tính title="Chú thích" kèm nội dung văn bản.',
    starterCode: `<p></p>`,
    validatePractice: (code) => {
      const hasId = /<p\b[^>]*\bid\s*=\s*["']mo-ta["'][^>]*>/i.test(code);
      const hasTitle = /<p\b[^>]*\btitle\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      const text = code.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1]?.trim() || '';
      if (!hasId) return { ok: false, message: 'Thẻ <p> cần có thuộc tính id="mo-ta".' };
      if (!hasTitle) return { ok: false, message: 'Thẻ <p> cần có thuộc tính title có giá trị.' };
      if (!text) return { ok: false, message: 'Cần có nội dung văn bản bên trong thẻ <p>.' };
      return { ok: true, message: 'Đạt yêu cầu: Thuộc tính id và title đã được khai báo chuẩn xác.' };
    },
    quiz: {
      question: 'Thuộc tính HTML được đặt ở vị trí nào?',
      options: [
        'Bên trong thẻ mở của phần tử',
        'Bên trong thẻ đóng của phần tử',
        'Bên ngoài cặp thẻ mở và thẻ đóng'
      ],
      answer: 0
    }
  },
  {
    id: 5,
    task: 1,
    title: 'Bài 5: Hệ thống thẻ tiêu đề từ <h1> đến <h6>',
    explanation: [
      'HTML cung cấp 6 cấp thẻ tiêu đề từ <h1> (quan trọng nhất, cỡ lớn nhất mặc định) đến <h6> (cấp thấp nhất).',
      'Tiêu đề phản ánh thứ bậc thông tin của tài liệu, không nên chọn thẻ tiêu đề chỉ để làm chữ to hay nhỏ mà hãy chọn theo mức độ cấu trúc.',
      'Mỗi trang nên có một tiêu đề chính <h1> rõ ràng cho chủ đề chính, sau đó đến <h2> cho các mục lớn và <h3> cho các mục con.'
    ],
    exampleCode: `<h1>Chương 1: Kiến thức nền tảng</h1>
<h2>1.1. Khái niệm cơ bản</h2>
<h3>1.1.1. Ví dụ minh họa</h3>`,
    practicePrompt: 'Hãy viết cấu trúc phân cấp gồm một thẻ <h1>, một thẻ <h2> và một thẻ <h3> đều có nội dung chữ.',
    starterCode: `<h1></h1>
<h2></h2>`,
    validatePractice: (code) => {
      const h1 = code.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.trim();
      const h2 = code.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i)?.[1]?.trim();
      const h3 = code.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i)?.[1]?.trim();
      if (!h1 || !h2 || !h3) {
        return { ok: false, message: 'Bạn cần có đầy đủ nội dung cho cả 3 thẻ <h1>, <h2> và <h3>.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Phân cấp tiêu đề <h1>, <h2>, <h3> rõ ràng.' };
    },
    quiz: {
      question: 'Trong hệ thống thẻ tiêu đề HTML, thẻ nào biểu thị mức tiêu đề quan trọng nhất?',
      options: ['<h6>', '<h3>', '<h1>'],
      answer: 2
    }
  },
  {
    id: 6,
    task: 1,
    title: 'Bài 6: Đoạn văn <p> và cách trình duyệt xử lý khoảng trắng',
    explanation: [
      'Thẻ <p> đại diện cho một đoạn văn bản hoàn chỉnh. Trình duyệt tự động tạo khoảng cách trên và dưới giữa các đoạn <p>.',
      'Khi gõ nhiều dấu cách liên tiếp hoặc xuống dòng bằng phím Enter trong mã nguồn HTML, trình duyệt sẽ gộp chúng thành một khoảng trắng đơn khi hiển thị.',
      'Để tạo đoạn văn mới tách biệt về mặt ngữ nghĩa, hãy dùng cặp thẻ <p>...</p> riêng biệt thay vì gộp tất cả vào một thẻ.'
    ],
    exampleCode: `<p>Đoạn văn thứ nhất trình bày khái niệm tổng quát về lập trình giao diện web.</p>
<p>Đoạn văn thứ hai trình bày cách tổ chức nội dung mạch lạc cho người đọc.</p>`,
    practicePrompt: 'Hãy viết hai đoạn văn riêng biệt bằng hai cặp thẻ <p>...</p>, mỗi đoạn có ít nhất 10 ký tự.',
    starterCode: `<p></p>
<p></p>`,
    validatePractice: (code) => {
      const matches = [...code.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)];
      const validParas = matches.map((m) => m[1].trim()).filter((t) => t.length >= 10);
      if (validParas.length < 2) {
        return { ok: false, message: 'Cần có ít nhất 2 đoạn <p> có nội dung rõ ràng (từ 10 ký tự trở lên).' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Hai đoạn văn <p> đã được tách biệt đúng chuẩn.' };
    },
    quiz: {
      question: 'Trình duyệt xử lý thế nào khi có nhiều dấu cách liên tiếp trong nội dung HTML?',
      options: [
        'Gộp thành một khoảng trắng đơn khi hiển thị',
        'Báo lỗi cú pháp và không hiển thị trang',
        'Giữ nguyên chính xác mọi dấu cách và xuống dòng'
      ],
      answer: 0
    }
  },
  {
    id: 7,
    task: 1,
    title: 'Bài 7: Định dạng nhấn mạnh <strong>, <em>, <mark> và <small>',
    explanation: [
      'Thẻ <strong> biểu thị nội dung có tầm quan trọng cao hoặc khẩn cấp; trình duyệt thường hiển thị chữ đậm.',
      'Thẻ <em> biểu thị sự nhấn mạnh ngữ điệu của câu văn; trình duyệt thường hiển thị chữ nghiêng.',
      'Thẻ <mark> đánh dấu đoạn văn bản nổi bật (thường có nền vàng nhạt), còn <small> dùng cho chú thích phụ, bản quyền hoặc điều kiện nhỏ.'
    ],
    exampleCode: `<p>Quy tắc quan trọng: <strong>Không bỏ qua bước kiểm thử</strong> trước khi xuất bản.</p>
<p>Hãy đọc <em>thật kỹ</em> yêu cầu đề bài và lưu ý <mark>mốc thời gian</mark>.</p>
<p><small>Tài liệu học tập thuộc hệ thống Lập Code 100.</small></p>`,
    practicePrompt: 'Hãy viết một đoạn văn <p> có kết hợp thẻ <strong> và thẻ <em> (hoặc <mark>).',
    starterCode: `<p>Hãy chú ý: </p>`,
    validatePractice: (code) => {
      const hasStrong = /<strong\b[^>]*>[\s\S]+?<\/strong>/i.test(code);
      const hasEmOrMark = /<(em|mark)\b[^>]*>[\s\S]+?<\/(em|mark)>/i.test(code);
      if (!hasStrong) return { ok: false, message: 'Bạn cần thêm thẻ <strong> có nội dung nhấn mạnh.' };
      if (!hasEmOrMark) return { ok: false, message: 'Bạn cần thêm thẻ <em> hoặc <mark> có nội dung.' };
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã kết hợp các thẻ định dạng ngữ nghĩa chuẩn xác.' };
    },
    quiz: {
      question: 'Thẻ HTML nào dùng để thể hiện nội dung có tầm quan trọng cao?',
      options: ['<strong>', '<i>', '<small>'],
      answer: 0
    }
  },
  {
    id: 8,
    task: 1,
    title: 'Bài 8: Chỉ số trên <sup>, chỉ số dưới <sub>, gạch xóa <del> và chèn <ins>',
    explanation: [
      'Thẻ <sup> tạo chỉ số trên (superscript), phù hợp cho số mũ toán học như x² hoặc chú thích chân trang.',
      'Thẻ <sub> tạo chỉ số dưới (subscript), phù hợp cho công thức hóa học như H₂O hoặc chỉ số dãy số.',
      'Thẻ <del> thể hiện phần nội dung đã bị xóa/bỏ đi và <ins> thể hiện phần nội dung được chèn thêm vào bản chỉnh sửa.'
    ],
    exampleCode: `<p>Công thức hóa học của nước là H<sub>2</sub>O và biểu thức bình phương là a<sup>2</sup> + b<sup>2</sup>.</p>
<p>Học phí: <del>500.000đ</del> <ins>Miễn phí</ins></p>`,
    practicePrompt: 'Hãy viết nội dung có sử dụng thẻ <sub> và thẻ <sup> đúng ngữ cảnh.',
    starterCode: `<p>H2O và x2</p>`,
    validatePractice: (code) => {
      const hasSub = /<sub\b[^>]*>[\s\S]+?<\/sub>/i.test(code);
      const hasSup = /<sup\b[^>]*>[\s\S]+?<\/sup>/i.test(code);
      if (!hasSub || !hasSup) {
        return { ok: false, message: 'Cần có đầy đủ cả thẻ <sub> và thẻ <sup> chứa nội dung.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã sử dụng đúng <sub> và <sup>.' };
    },
    quiz: {
      question: 'Để viết công thức hóa học H₂O chuẩn ngữ nghĩa HTML, ta dùng thẻ nào cho số 2?',
      options: ['<sup>', '<sub>', '<small>'],
      answer: 1
    }
  },
  {
    id: 9,
    task: 1,
    title: 'Bài 9: Trích dẫn ngắn <q>, trích dẫn khối <blockquote> và viết tắt <abbr>',
    explanation: [
      'Thẻ <q> dùng cho trích dẫn ngắn nằm trong dòng văn bản; trình duyệt thường tự thêm dấu ngoặc kép quanh nội dung.',
      'Thẻ <blockquote> dùng cho đoạn trích dẫn dài độc lập, thường có thụt lề và có thể kèm thuộc tính cite để dẫn nguồn.',
      'Thẻ <abbr> dùng cho từ viết tắt hoặc chữ viết tắt tên gọi; thuộc tính title giúp hiển thị nghĩa đầy đủ khi di chuột vào.'
    ],
    exampleCode: `<p>Chuẩn mực viết mã sạch là <q>Rõ ràng trước khi tối ưu</q>.</p>
<blockquote cite="https://developer.mozilla.org">
  HTML cung cấp cấu trúc nền tảng cho mọi tài liệu trên World Wide Web.
</blockquote>
<p>Ngôn ngữ đánh dấu <abbr title="HyperText Markup Language">HTML</abbr> rất dễ tiếp cận.</p>`,
    practicePrompt: 'Hãy viết một thẻ <abbr title="..."> có nội dung bên trong và một thẻ <blockquote> có nội dung trích dẫn.',
    starterCode: `<p><abbr title="">HTML</abbr></p>
<blockquote></blockquote>`,
    validatePractice: (code) => {
      const hasAbbr = /<abbr\b[^>]*\btitle\s*=\s*["'][^"']+["'][^>]*>[\s\S]+?<\/abbr>/i.test(code);
      const hasBlockquote = /<blockquote\b[^>]*>[\s\S]+?<\/blockquote>/i.test(code);
      if (!hasAbbr) return { ok: false, message: 'Cần có thẻ <abbr title="..."> với nội dung bên trong.' };
      if (!hasBlockquote) return { ok: false, message: 'Cần có thẻ <blockquote> chứa nội dung trích dẫn.' };
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã sử dụng thẻ trích dẫn và viết tắt chuẩn xác.' };
    },
    quiz: {
      question: 'Thuộc tính nào của thẻ <abbr> dùng để giải thích nghĩa đầy đủ của từ viết tắt?',
      options: ['href', 'title', 'alt'],
      answer: 1
    }
  },
  {
    id: 10,
    task: 1,
    title: 'Bài 10: Chú thích trong HTML <!-- ... --> và thực thể ký tự (HTML Entities)',
    explanation: [
      'Chú thích (comment) trong HTML được viết trong cặp <!-- và -->. Trình duyệt không hiển thị chú thích ra giao diện nhưng người đọc mã nguồn có thể thấy.',
      'Vì các ký tự <, > và & có ý nghĩa đặc biệt trong cú pháp HTML, khi muốn hiển thị chúng như văn bản thuần túy, ta dùng HTML entities như &lt;, &gt;, &amp; và &quot;.',
      'Sử dụng chú thích hợp lý giúp chia rõ các khu vực nội dung mà không làm phình to giao diện.'
    ],
    exampleCode: `<!-- Phần mở đầu của tài liệu -->
<p>Thẻ đoạn văn được viết là &lt;p&gt; và ký tự và là &amp;.</p>
<!-- Kết thúc phần mở đầu -->`,
    practicePrompt: 'Hãy viết một chú thích HTML <!-- ... --> và hiển thị chuỗi ký tự &lt;div&gt; bên trong thẻ <p>.',
    starterCode: `<!-- Ghi chú của bạn -->
<p></p>`,
    validatePractice: (code) => {
      const hasComment = /<!--[\s\S]*?-->/.test(code);
      const hasEntity = /&lt;\s*div\s*&gt;/i.test(code) || /(&lt;|&gt;|&amp;)/i.test(code);
      if (!hasComment) return { ok: false, message: 'Bạn cần thêm ít nhất một chú thích dạng <!-- ... -->.' };
      if (!hasEntity) return { ok: false, message: 'Bạn cần sử dụng thực thể ký tự HTML như &lt; và &gt;.' };
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã dùng chú thích và HTML entities đúng cách.' };
    },
    quiz: {
      question: 'Thực thể ký tự nào biểu diễn dấu nhỏ hơn (<) trong HTML?',
      options: ['&lt;', '&gt;', '&copy;'],
      answer: 0
    }
  },
  {
    id: 11,
    task: 1,
    title: 'Bài 11: Danh sách không thứ tự <ul> và mục danh sách <li>',
    explanation: [
      'Danh sách không thứ tự (unordered list) sử dụng thẻ <ul> bao bọc các mục con bên trong thẻ <li>.',
      'Loại danh sách này phù hợp cho các mục không phụ thuộc vào trình tự trước sau như danh sách công cụ, tính năng hoặc mục lục ngang.',
      'Mọi phần tử con trực tiếp của <ul> phải là thẻ <li>.'
    ],
    exampleCode: `<h2>Các bước chuẩn bị</h2>
<ul>
  <li>Tạo thư mục dự án</li>
  <li>Tạo file index.html</li>
  <li>Mở file bằng trình duyệt</li>
</ul>`,
    practicePrompt: 'Hãy tạo một danh sách <ul> chứa ít nhất 3 thẻ <li> có nội dung cụ thể.',
    starterCode: `<ul>
  <li></li>
</ul>`,
    validatePractice: (code) => {
      const ulMatch = code.match(/<ul\b[^>]*>([\s\S]*?)<\/ul>/i);
      if (!ulMatch) return { ok: false, message: 'Cần có danh sách <ul>...</ul>.' };
      const items = [...ulMatch[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
        .map((m) => m[1].trim())
        .filter(Boolean);
      if (items.length < 3) return { ok: false, message: 'Danh sách <ul> cần có ít nhất 3 mục <li> có nội dung.' };
      return { ok: true, message: 'Đạt yêu cầu: Danh sách <ul> với 3 mục <li> đã hoàn chỉnh.' };
    },
    quiz: {
      question: 'Thẻ nào được dùng làm mục con trực tiếp bên trong danh sách <ul>?',
      options: ['<p>', '<li>', '<dt>'],
      answer: 1
    }
  },
  {
    id: 12,
    task: 1,
    title: 'Bài 12: Danh sách có thứ tự <ol> và thuộc tính type, start, reversed',
    explanation: [
      'Danh sách có thứ tự (ordered list) sử dụng thẻ <ol> bao bọc các thẻ <li> khi thứ tự bước hoặc xếp hạng có ý nghĩa.',
      'Thuộc tính type cho phép chọn kiểu đánh số/chữ cái (1, A, a, I, i); start chọn số bắt đầu; reversed đảo ngược thứ tự đếm.',
      'Nếu muốn đặt một mục ở một số thứ tự cụ thể, có thể dùng thuộc tính value trên thẻ <li>.'
    ],
    exampleCode: `<ol type="1" start="1">
  <li>Phân tích yêu cầu bài toán</li>
  <li>Viết cấu trúc HTML ngữ nghĩa</li>
  <li>Kiểm tra hiển thị trên trình duyệt</li>
</ol>`,
    practicePrompt: 'Hãy tạo một danh sách <ol> chứa ít nhất 2 mục <li> có nội dung.',
    starterCode: `<ol>
  <li></li>
</ol>`,
    validatePractice: (code) => {
      const olMatch = code.match(/<ol\b[^>]*>([\s\S]*?)<\/ol>/i);
      if (!olMatch) return { ok: false, message: 'Cần có danh sách <ol>...</ol>.' };
      const items = [...olMatch[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
        .map((m) => m[1].trim())
        .filter(Boolean);
      if (items.length < 2) return { ok: false, message: 'Danh sách <ol> cần có ít nhất 2 mục <li> có nội dung.' };
      return { ok: true, message: 'Đạt yêu cầu: Danh sách có thứ tự <ol> hoạt động chính xác.' };
    },
    quiz: {
      question: 'Thuộc tính nào của <ol> dùng để đếm lùi thứ tự các mục?',
      options: ['reversed', 'start', 'type'],
      answer: 0
    }
  },
  {
    id: 13,
    task: 1,
    title: 'Bài 13: Danh sách mô tả <dl>, <dt> và <dd>',
    explanation: [
      'Danh sách mô tả (description list) dùng thẻ <dl> để biểu diễn cặp thuật ngữ và phần giải thích tương ứng.',
      'Thẻ <dt> (description term) chứa thuật ngữ hoặc khái niệm; thẻ <dd> (description details) chứa lời giải thích hoặc định nghĩa.',
      'Một thuật ngữ <dt> có thể đi kèm một hoặc nhiều mô tả <dd>.'
    ],
    exampleCode: `<dl>
  <dt>HTML</dt>
  <dd>Ngôn ngữ đánh dấu siêu văn bản dùng để cấu trúc nội dung web.</dd>
  <dt>DOM</dt>
  <dd>Mô hình đối tượng tài liệu biểu diễn cấu trúc cây của trang web.</dd>
</dl>`,
    practicePrompt: 'Hãy tạo một khối <dl> có ít nhất một cặp <dt> và <dd> chứa nội dung rõ ràng.',
    starterCode: `<dl>
  <dt></dt>
  <dd></dd>
</dl>`,
    validatePractice: (code) => {
      const dt = code.match(/<dt\b[^>]*>([\s\S]*?)<\/dt>/i)?.[1]?.trim();
      const dd = code.match(/<dd\b[^>]*>([\s\S]*?)<\/dd>/i)?.[1]?.trim();
      if (!/<dl\b[^>]*>[\s\S]*<\/dl>/i.test(code) || !dt || !dd) {
        return { ok: false, message: 'Cần có đầy đủ <dl>, <dt> và <dd> có nội dung bên trong.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Danh sách mô tả <dl> đã được tạo chuẩn xác.' };
    },
    quiz: {
      question: 'Trong danh sách <dl>, thẻ nào chứa phần nội dung giải thích hoặc định nghĩa?',
      options: ['<dt>', '<dd>', '<li>'],
      answer: 1
    }
  },
  {
    id: 14,
    task: 1,
    title: 'Bài 14: Liên kết siêu văn bản với thẻ <a> và thuộc tính href',
    explanation: [
      'Thẻ <a> (anchor) tạo liên kết đến trang web khác, mục neo trong cùng trang (#id), địa chỉ email (mailto:) hoặc số điện thoại (tel:).',
      'Thuộc tính href xác định địa chỉ đích của liên kết. Nếu thiếu href, thẻ <a> chỉ là một vùng neo chưa có đích đến.',
      'Khi dùng target="_blank" để mở tab mới, nên thêm rel="noopener noreferrer" để bảo vệ trang gốc khỏi rủi ro bảo mật tabnabbing.'
    ],
    exampleCode: `<p>
  Tìm hiểu thêm tại <a href="https://html.spec.whatwg.org" target="_blank" rel="noopener noreferrer">Đặc tả HTML chuẩn</a>.
</p>
<p><a href="#phan-cuoi">Đi tới phần cuối</a></p>`,
    practicePrompt: 'Hãy viết một liên kết <a href="https://example.com">...</a> có văn bản liên kết bên trong.',
    starterCode: `<a href=""></a>`,
    validatePractice: (code) => {
      const match = code.match(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
      if (!match) return { ok: false, message: 'Thẻ <a> cần có thuộc tính href không rỗng và nội dung hiển thị.' };
      if (!match[2].trim()) return { ok: false, message: 'Cần có chữ hiển thị bên trong thẻ <a>.' };
      return { ok: true, message: 'Đạt yêu cầu: Liên kết <a> với thuộc tính href đã hợp lệ.' };
    },
    quiz: {
      question: 'Thuộc tính rel="noopener noreferrer" trên liên kết target="_blank" nhằm mục đích gì?',
      options: [
        'Tăng tính an toàn bảo mật khi mở liên kết ở cửa sổ/tab mới',
        'Tự động tải file xuống máy người dùng',
        'Đổi màu chữ liên kết thành màu đỏ'
      ],
      answer: 0
    }
  },
  {
    id: 15,
    task: 1,
    title: 'Bài 15: Đường dẫn tương đối, đường dẫn tuyệt đối và neo nội trang (#id)',
    explanation: [
      'Đường dẫn tuyệt đối trỏ tới một địa chỉ đầy đủ trên mạng (ví dụ: https://domain.com/gioi-thieu.html) hoặc tính từ thư mục gốc của website (/pages/about.html).',
      'Đường dẫn tương đối tính từ vị trí của file HTML hiện tại: ./ten-file.html trỏ cùng thư mục, ../ten-file.html lùi lên một thư mục cha.',
      'Liên kết neo dùng dấu # theo sau là id của phần tử đích (ví dụ: href="#muc-2") giúp cuộn trực tiếp tới vị trí đó trong trang.'
    ],
    exampleCode: `<nav>
  <a href="#gioi-thieu">Giới thiệu</a> |
  <a href="./bai-tiep.html">Bài tiếp theo</a> |
  <a href="../index.html">Về trang gốc</a>
</nav>
<section id="gioi-thieu">
  <h2>Giới thiệu</h2>
  <p>Nội dung mục giới thiệu.</p>
</section>`,
    practicePrompt: 'Hãy tạo một liên kết <a href="#tom-tat">...</a> và một phần tử có id="tom-tat".',
    starterCode: `<a href=""></a>
<div id=""></div>`,
    validatePractice: (code) => {
      const hasAnchorLink = /<a\b[^>]*\bhref\s*=\s*["']#[a-zA-Z0-9_-]+["'][^>]*>[\s\S]+?<\/a>/i.test(code);
      const hasIdTarget = /\bid\s*=\s*["'][a-zA-Z0-9_-]+["']/i.test(code);
      if (!hasAnchorLink) return { ok: false, message: 'Cần có thẻ <a href="#ten-id">...</a> có nội dung.' };
      if (!hasIdTarget) return { ok: false, message: 'Cần có phần tử mang thuộc tính id tương ứng.' };
      return { ok: true, message: 'Đạt yêu cầu: Liên kết neo nội trang (#id) đã hoạt động đúng cấu trúc.' };
    },
    quiz: {
      question: 'Trong đường dẫn tương đối, ký hiệu "../" có nghĩa là gì?',
      options: [
        'Di chuyển lên một thư mục cha so với file hiện tại',
        'Quay về trang chủ bên ngoài internet',
        'Tạo một file mới cùng tên'
      ],
      answer: 0
    }
  },
  {
    id: 16,
    task: 2,
    title: 'Bài 16: Chèn hình ảnh với thẻ <img> và vai trò bắt buộc của thuộc tính alt',
    explanation: [
      'Thẻ <img> là phần tử rỗng dùng để nhúng hình ảnh vào trang web thông qua thuộc tính src (đường dẫn ảnh).',
      'Thuộc tính alt mô tả nội dung hình ảnh bằng văn bản: hiển thị khi ảnh không tải được, hỗ trợ trình đọc màn hình cho người khiếm thị và giúp công cụ tìm kiếm hiểu ảnh.',
      'Có thể khai báo width và height để trình duyệt giữ chỗ bố cục ổn định trước khi ảnh tải xong.'
    ],
    exampleCode: `<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='60'%3E%3Crect width='120' height='60' fill='%23dbeafe'/%3E%3Ctext x='20' y='35' font-size='14' fill='%231e3a8a'%3EHTML%3C/text%3E%3C/svg%3E" alt="Biểu trưng minh họa HTML" width="120" height="60">`,
    practicePrompt: 'Hãy viết thẻ <img> có đầy đủ thuộc tính src (không rỗng) và thuộc tính alt mô tả ảnh.',
    starterCode: `<img src="" alt="">`,
    validatePractice: (code) => {
      const hasSrc = /<img\b[^>]*\bsrc\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      const hasAlt = /<img\b[^>]*\balt\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      if (!hasSrc) return { ok: false, message: 'Thẻ <img> cần có thuộc tính src hợp lệ.' };
      if (!hasAlt) return { ok: false, message: 'Thẻ <img> cần có thuộc tính alt mô tả nội dung ảnh.' };
      return { ok: true, message: 'Đạt yêu cầu: Thẻ <img> đã có đủ src và alt chuẩn xác.' };
    },
    quiz: {
      question: 'Vì sao thuộc tính alt trên thẻ <img> rất quan trọng?',
      options: [
        'Hỗ trợ trợ năng, mô tả khi ảnh lỗi và cung cấp ngữ cảnh văn bản cho hình ảnh',
        'Tự động nén dung lượng file ảnh xuống 0 KB',
        'Làm ảnh tự xoay 360 độ'
      ],
      answer: 0
    }
  },
  {
    id: 17,
    task: 2,
    title: 'Bài 17: Hình ảnh kèm chú thích với <figure> và <figcaption>',
    explanation: [
      'Thẻ <figure> nhóm một nội dung tự thân như hình ảnh, sơ đồ hoặc đoạn mã kèm chú thích của nó.',
      'Thẻ <figcaption> đặt bên trong <figure> (ở đầu hoặc cuối) để cung cấp lời chú thích gắn chặt với nội dung đó.',
      'Khi di chuyển hoặc tách rời <figure> sang vị trí khác, chú thích <figcaption> vẫn đi kèm đúng ngữ cảnh.'
    ],
    exampleCode: `<figure>
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='70'%3E%3Crect width='160' height='70' fill='%23e0e7ff'/%3E%3Ctext x='18' y='40' font-size='14' fill='%231e293b'%3ESơ đồ cấu trúc%3C/text%3E%3C/svg%3E" alt="Sơ đồ cấu trúc tài liệu">
  <figcaption>Hình 1: Minh họa khối nội dung kèm chú thích bằng figure và figcaption.</figcaption>
</figure>`,
    practicePrompt: 'Hãy tạo một khối <figure> chứa một thẻ <img> có alt và một thẻ <figcaption> có nội dung chú thích.',
    starterCode: `<figure>
  <img src="" alt="">
  <figcaption></figcaption>
</figure>`,
    validatePractice: (code) => {
      const hasFigure = /<figure\b[^>]*>[\s\S]*<\/figure>/i.test(code);
      const hasImg = /<img\b[^>]*\bsrc\s*=\s*["'][^"']+["'][^>]*\balt\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      const caption = code.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i)?.[1]?.trim();
      if (!hasFigure || !hasImg || !caption) {
        return { ok: false, message: 'Cần có <figure> chứa <img> (có src, alt) và <figcaption> có nội dung.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Khối <figure> và <figcaption> đã đúng chuẩn.' };
    },
    quiz: {
      question: 'Thẻ nào được dùng để đặt lời chú thích bên trong phần tử <figure>?',
      options: ['<caption>', '<figcaption>', '<label>'],
      answer: 1
    }
  },
  {
    id: 18,
    task: 2,
    title: 'Bài 18: Ảnh đáp ứng kích thước với <picture> và <source>',
    explanation: [
      'Phần tử <picture> cho phép cung cấp nhiều nguồn ảnh thông qua các thẻ <source> con dựa trên điều kiện độ phân giải hoặc định dạng ảnh.',
      'Trình duyệt sẽ chọn thẻ <source> đầu tiên thỏa mãn điều kiện (ví dụ media="(min-width: 600px)"), và luôn cần một thẻ <img> dự phòng cuối cùng.',
      'Kỹ thuật này giúp thiết bị di động không phải tải ảnh kích thước lớn không cần thiết.'
    ],
    exampleCode: `<picture>
  <source media="(min-width: 640px)" srcset="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='70'%3E%3Crect width='220' height='70' fill='%23bfdbfe'/%3E%3Ctext x='20' y='40' font-size='14' fill='%230f172a'%3EẢnh màn hình rộng%3C/text%3E%3C/svg%3E">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='70'%3E%3Crect width='140' height='70' fill='%23e2e8f0'/%3E%3Ctext x='16' y='40' font-size='13' fill='%230f172a'%3EẢnh mặc định%3C/text%3E%3C/svg%3E" alt="Ảnh thích ứng kích thước">
</picture>`,
    practicePrompt: 'Hãy viết một khối <picture> có ít nhất một thẻ <source> và một thẻ <img> có thuộc tính alt.',
    starterCode: `<picture>
  <source srcset="">
  <img src="" alt="">
</picture>`,
    validatePractice: (code) => {
      const hasPicture = /<picture\b[^>]*>[\s\S]*<\/picture>/i.test(code);
      const hasSource = /<source\b[^>]*>/i.test(code);
      const hasImgAlt = /<img\b[^>]*\balt\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      if (!hasPicture || !hasSource || !hasImgAlt) {
        return { ok: false, message: 'Cần có <picture>, ít nhất một <source> và thẻ <img> có alt.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Cấu trúc <picture> và <source> hợp lệ.' };
    },
    quiz: {
      question: 'Trong thẻ <picture>, thẻ <img> đóng vai trò gì?',
      options: [
        'Là thành phần bắt buộc cuối cùng để hiển thị ảnh và nhận thuộc tính alt',
        'Thay thế hoàn toàn vai trò của thuộc tính src',
        'Tự động chuyển đổi định dạng file trên ổ cứng'
      ],
      answer: 0
    }
  },
  {
    id: 19,
    task: 2,
    title: 'Bài 19: Nhúng âm thanh <audio> và video <video> trong HTML5',
    explanation: [
      'HTML5 hỗ trợ nhúng âm thanh bằng thẻ <audio> và video bằng thẻ <video> trực tiếp trên trình duyệt.',
      'Thuộc tính controls hiển thị thanh điều khiển phát, tạm dừng, âm lượng và tua nội dung cho người dùng.',
      'Có thể đặt nhiều thẻ <source> bên trong <audio> hoặc <video> để cung cấp các định dạng khác nhau nhằm tăng khả năng tương thích trình duyệt.'
    ],
    exampleCode: `<video controls width="280">
  <source src="bai-giang.mp4" type="video/mp4">
  Trình duyệt của bạn không hỗ trợ thẻ video HTML5.
</video>
<audio controls>
  <source src="ghi-am.mp3" type="audio/mpeg">
  Trình duyệt của bạn không hỗ trợ thẻ audio HTML5.
</audio>`,
    practicePrompt: 'Hãy viết một thẻ <video> hoặc <audio> có thuộc tính controls và chứa thẻ <source>.',
    starterCode: `<audio>
  <source src="" type="audio/mpeg">
</audio>`,
    validatePractice: (code) => {
      const hasMediaControls = /<(video|audio)\b[^>]*\bcontrols\b[^>]*>/i.test(code);
      const hasSource = /<source\b[^>]*>/i.test(code);
      if (!hasMediaControls) return { ok: false, message: 'Thẻ <video> hoặc <audio> cần có thuộc tính controls.' };
      if (!hasSource) return { ok: false, message: 'Cần có thẻ <source> bên trong phần tử đa phương tiện.' };
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã cấu hình thẻ đa phương tiện có controls và <source>.' };
    },
    quiz: {
      question: 'Thuộc tính nào giúp hiển thị nút phát/tạm dừng mặc định trên <audio> và <video>?',
      options: ['controls', 'loop', 'muted'],
      answer: 0
    }
  },
  {
    id: 20,
    task: 2,
    title: 'Bài 20: Nhúng khung nội dung bên ngoài với <iframe> và thuộc tính sandbox',
    explanation: [
      'Thẻ <iframe> nhúng một tài liệu HTML hoặc trang bên ngoài vào một khung chữ nhật trên trang hiện tại.',
      'Thuộc tính title trên <iframe> là rất cần thiết để người dùng trình đọc màn hình biết nội dung trong khung là gì.',
      'Thuộc tính sandbox siết chặt quyền hạn của nội dung nhúng (như chặn chạy script hoặc gửi biểu mẫu trái phép), giúp tăng tính an toàn.'
    ],
    exampleCode: `<iframe src="about:blank" title="Khung xem trước nội dung" width="300" height="120" sandbox=""></iframe>`,
    practicePrompt: 'Hãy tạo một thẻ <iframe> có thuộc tính src, title và sandbox.',
    starterCode: `<iframe src="" title=""></iframe>`,
    validatePractice: (code) => {
      const hasSrc = /<iframe\b[^>]*\bsrc\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      const hasTitle = /<iframe\b[^>]*\btitle\s*=\s*["'][^"']+["'][^>]*>/i.test(code);
      const hasSandbox = /<iframe\b[^>]*\bsandbox\b[^>]*>/i.test(code);
      if (!hasSrc || !hasTitle) return { ok: false, message: 'Thẻ <iframe> cần có đủ thuộc tính src và title.' };
      if (!hasSandbox) return { ok: false, message: 'Hãy thêm thuộc tính sandbox để tăng tính an toàn cho <iframe>.' };
      return { ok: true, message: 'Đạt yêu cầu: Thẻ <iframe> đã có src, title và sandbox.' };
    },
    quiz: {
      question: 'Thuộc tính sandbox trên <iframe> dùng để làm gì?',
      options: [
        'Hạn chế quyền thực thi của nội dung bên trong iframe để tăng bảo mật',
        'Tăng tốc độ đường truyền internet của người dùng',
        'Tự động phóng to toàn màn hình khi tải trang'
      ],
      answer: 0
    }
  },
  {
    id: 21,
    task: 2,
    title: 'Bài 21: Cấu trúc bảng cơ bản với <table>, <tr>, <th> và <td>',
    explanation: [
      'Bảng HTML dùng để biểu diễn dữ liệu dạng hàng và cột (không dùng bảng để chia bố cục toàn trang).',
      'Thẻ <table> bao bọc toàn bộ bảng; mỗi hàng là một thẻ <tr> (table row); ô tiêu đề hàng/cột dùng <th> (table header) và ô dữ liệu thông thường dùng <td> (table data).',
      'Trình duyệt thường làm đậm và căn giữa nội dung bên trong thẻ <th>.'
    ],
    exampleCode: `<table border="1">
  <tr>
    <th>Môn học</th>
    <th>Số tiết</th>
  </tr>
  <tr>
    <td>HTML Nền tảng</td>
    <td>15</td>
  </tr>
</table>`,
    practicePrompt: 'Hãy tạo một bảng <table> có ít nhất một hàng tiêu đề với <th> và một hàng dữ liệu với <td>.',
    starterCode: `<table>
  <tr>
    <th></th>
  </tr>
</table>`,
    validatePractice: (code) => {
      const hasTable = /<table\b[^>]*>[\s\S]*<\/table>/i.test(code);
      const hasTh = /<th\b[^>]*>[\s\S]+?<\/th>/i.test(code);
      const hasTd = /<td\b[^>]*>[\s\S]+?<\/td>/i.test(code);
      if (!hasTable || !hasTh || !hasTd) {
        return { ok: false, message: 'Bảng cần có <table>, ít nhất một ô tiêu đề <th> có nội dung và một ô dữ liệu <td> có nội dung.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bảng HTML cơ bản với <tr>, <th>, <td> đã chính xác.' };
    },
    quiz: {
      question: 'Thẻ nào đại diện cho một hàng trong bảng HTML?',
      options: ['<tr>', '<td>', '<thead>'],
      answer: 0
    }
  },
  {
    id: 22,
    task: 2,
    title: 'Bài 22: Phân nhóm bảng với <thead>, <tbody>, <tfoot> và tiêu đề bảng <caption>',
    explanation: [
      'Thẻ <caption> đặt ngay sau thẻ mở <table> dùng làm tiêu đề mô tả cho toàn bộ bảng.',
      'Chia bảng thành <thead> (phần đầu/tiêu đề), <tbody> (phần thân dữ liệu) và <tfoot> (phần tổng kết/chân bảng) giúp mã nguồn rõ ràng và hỗ trợ in ấn hoặc cuộn bảng tốt hơn.',
      'Một bảng có thể có nhiều khối <tbody> để phân nhóm dữ liệu theo từng chủ đề.'
    ],
    exampleCode: `<table>
  <caption>Bảng điểm thực hành</caption>
  <thead>
    <tr>
      <th>Học viên</th>
      <th>Điểm</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Minh Anh</td>
      <td>9.5</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td>Trung bình</td>
      <td>9.5</td>
    </tr>
  </tfoot>
</table>`,
    practicePrompt: 'Hãy viết một bảng <table> có thẻ <caption>, phần <thead> chứa <th> và phần <tbody> chứa <td>.',
    starterCode: `<table>
  <caption></caption>
  <thead>
    <tr><th></th></tr>
  </thead>
  <tbody>
    <tr><td></td></tr>
  </tbody>
</table>`,
    validatePractice: (code) => {
      const caption = code.match(/<caption\b[^>]*>([\s\S]*?)<\/caption>/i)?.[1]?.trim();
      const hasThead = /<thead\b[^>]*>[\s\S]*<\/thead>/i.test(code);
      const hasTbody = /<tbody\b[^>]*>[\s\S]*<\/tbody>/i.test(code);
      if (!caption || !hasThead || !hasTbody) {
        return { ok: false, message: 'Cần có <caption> có nội dung, cùng với <thead> và <tbody>.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Cấu trúc bảng <caption>, <thead>, <tbody> chuẩn xác.' };
    },
    quiz: {
      question: 'Thẻ <caption> được đặt ở đâu để làm tiêu đề cho bảng?',
      options: [
        'Ngay bên trong thẻ mở <table>',
        'Bên ngoài phía dưới thẻ đóng </table>',
        'Bên trong thẻ <head>'
      ],
      answer: 0
    }
  },
  {
    id: 23,
    task: 2,
    title: 'Bài 23: Gộp cột (colspan), gộp hàng (rowspan) và phạm vi ô tiêu đề (scope)',
    explanation: [
      'Thuộc tính colspan="n" cho phép một ô <th> hoặc <td> trải rộng qua n cột liền kề.',
      'Thuộc tính rowspan="n" cho phép một ô <th> hoặc <td> kéo dài xuống n hàng liền kề.',
      'Thuộc tính scope="col" hoặc scope="row" trên <th> giúp xác định rõ ô tiêu đề áp dụng cho cột hay hàng nào.'
    ],
    exampleCode: `<table>
  <tr>
    <th scope="col">Kỹ năng</th>
    <th colspan="2" scope="colgroup">Mức độ đạt được</th>
  </tr>
  <tr>
    <th scope="row">HTML</th>
    <td>Cơ bản</td>
    <td>Nâng cao</td>
  </tr>
</table>`,
    practicePrompt: 'Hãy tạo một ô <th> hoặc <td> có thuộc tính colspan hoặc rowspan với giá trị lớn hơn 1.',
    starterCode: `<table>
  <tr>
    <th colspan="2"></th>
  </tr>
  <tr>
    <td></td>
    <td></td>
  </tr>
</table>`,
    validatePractice: (code) => {
      const hasSpan = /<(th|td)\b[^>]*\b(colspan|rowspan)\s*=\s*["'][2-9]["'][^>]*>/i.test(code);
      if (!hasSpan) {
        return { ok: false, message: 'Cần có ít nhất một ô <th> hoặc <td> sử dụng colspan hoặc rowspan từ 2 trở lên.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã sử dụng thuộc tính gộp ô trong bảng chính xác.' };
    },
    quiz: {
      question: 'Để gộp một ô sang ngang qua 3 cột, ta sử dụng thuộc tính nào?',
      options: ['rowspan="3"', 'colspan="3"', 'span="3"'],
      answer: 1
    }
  },
  {
    id: 24,
    task: 2,
    title: 'Bài 24: Khái niệm HTML ngữ nghĩa (Semantic HTML) và lợi ích thực tế',
    explanation: [
      'HTML ngữ nghĩa sử dụng các thẻ mô tả đúng ý nghĩa nội dung thay vì chỉ dùng các thẻ chung chung như <div> hay <span>.',
      'Các thẻ ngữ nghĩa giúp mã nguồn dễ đọc khi bảo trì, hỗ trợ trình đọc màn hình điều hướng nhanh và giúp công cụ tìm kiếm hiểu cấu trúc trang.',
      'Trong Task 2 này, việc nắm vững cấu trúc trang và bảng biểu kết hợp kiến thức nền tảng từ Task 1 là bước đệm quan trọng để làm chủ giao diện hoàn chỉnh.'
    ],
    exampleCode: `<article>
  <h2>Tại sao nên dùng HTML ngữ nghĩa?</h2>
  <p>Mã nguồn rõ ý nghĩa giúp đội ngũ phát triển phối hợp hiệu quả và nâng cao khả năng tiếp cận.</p>
</article>`,
    practicePrompt: 'Hãy viết một khối <article> chứa tiêu đề <h2> và đoạn văn <p> có nội dung rõ ràng.',
    starterCode: `<article>
  <h2></h2>
  <p></p>
</article>`,
    validatePractice: (code) => {
      const hasArticle = /<article\b[^>]*>[\s\S]*<\/article>/i.test(code);
      const h2 = code.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i)?.[1]?.trim();
      const p = code.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1]?.trim();
      if (!hasArticle || !h2 || !p) {
        return { ok: false, message: 'Cần có thẻ <article> chứa cả <h2> và <p> có nội dung.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Cấu trúc <article> ngữ nghĩa đã chuẩn xác.' };
    },
    quiz: {
      question: 'Lợi ích chính của việc sử dụng HTML ngữ nghĩa (Semantic HTML) là gì?',
      options: [
        'Làm mã nguồn rõ nghĩa hơn, hỗ trợ trợ năng và tối ưu khả năng đọc cấu trúc tài liệu',
        'Tự động mã hóa toàn bộ mã nguồn khi gửi lên máy chủ',
        'Giúp trang web chạy mà không cần trình duyệt'
      ],
      answer: 0
    }
  },
  {
    id: 25,
    task: 2,
    title: 'Bài 25: Phân bố cục trang với <header>, <nav>, <main> và <footer>',
    explanation: [
      'Thẻ <header> chứa phần đầu của trang hoặc của một khu vực (thường gồm tên thương hiệu, tiêu đề hoặc thanh tìm kiếm).',
      'Thẻ <nav> dành riêng cho các khối liên kết điều hướng chính; thẻ <main> chứa nội dung trọng tâm duy nhất của trang.',
      'Thẻ <footer> chứa phần chân trang như thông tin bản quyền, liên hệ hoặc liên kết phụ.'
    ],
    exampleCode: `<header>
  <h1>Cổng học HTML</h1>
  <nav>
    <a href="#noi-dung">Nội dung</a>
  </nav>
</header>
<main id="noi-dung">
  <p>Khu vực nội dung chính của trang.</p>
</main>
<footer>
  <p>Bản quyền thuộc Lập Code 100.</p>
</footer>`,
    practicePrompt: 'Hãy tạo bố cục gồm 3 thẻ ngữ nghĩa <header>, <main> và <footer> đều có nội dung bên trong.',
    starterCode: `<header></header>
<main></main>
<footer></footer>`,
    validatePractice: (code) => {
      const header = code.match(/<header\b[^>]*>([\s\S]*?)<\/header>/i)?.[1]?.trim();
      const main = code.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]?.trim();
      const footer = code.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i)?.[1]?.trim();
      if (!header || !main || !footer) {
        return { ok: false, message: 'Cần có đủ cả 3 thẻ <header>, <main> và <footer> với nội dung bên trong.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bố cục <header>, <main>, <footer> đã đầy đủ.' };
    },
    quiz: {
      question: 'Thẻ nào đại diện cho khu vực nội dung chính trọng tâm của tài liệu HTML?',
      options: ['<main>', '<aside>', '<footer>'],
      answer: 0
    }
  },
  {
    id: 26,
    task: 2,
    title: 'Bài 26: Tổ chức khu vực với <section>, <article> và <aside>',
    explanation: [
      'Thẻ <section> nhóm các nội dung có cùng chủ đề trong tài liệu, thường đi kèm thẻ tiêu đề (h2–h6).',
      'Thẻ <article> dùng cho một đơn vị nội dung độc lập, có thể tái sử dụng hoặc phân phối riêng lẻ như một bài viết, thẻ tin tức hoặc bình luận.',
      'Thẻ <aside> chứa nội dung bổ trợ liên quan gián tiếp đến nội dung chính, chẳng hạn hộp ghi chú hoặc mục liên quan.'
    ],
    exampleCode: `<section>
  <h2>Chuyên mục bài viết</h2>
  <article>
    <h3>Tối ưu cấu trúc trang</h3>
    <p>Phân chia section và article hợp lý giúp tài liệu dễ theo dõi.</p>
  </article>
  <aside>
    <p>Ghi chú: Luôn đặt tiêu đề rõ ràng cho từng khu vực.</p>
  </aside>
</section>`,
    practicePrompt: 'Hãy viết một thẻ <section> có chứa ít nhất một thẻ <article> và một thẻ <aside>.',
    starterCode: `<section>
  <article></article>
  <aside></aside>
</section>`,
    validatePractice: (code) => {
      const hasSection = /<section\b[^>]*>[\s\S]*<\/section>/i.test(code);
      const article = code.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1]?.trim();
      const aside = code.match(/<aside\b[^>]*>([\s\S]*?)<\/aside>/i)?.[1]?.trim();
      if (!hasSection || !article || !aside) {
        return { ok: false, message: 'Cần có <section> chứa <article> và <aside> có nội dung.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã phối hợp <section>, <article> và <aside> chuẩn xác.' };
    },
    quiz: {
      question: 'Thẻ nào phù hợp nhất cho một bài viết hoặc mục tin tức độc lập?',
      options: ['<article>', '<aside>', '<br>'],
      answer: 0
    }
  },
  {
    id: 27,
    task: 2,
    title: 'Bài 27: Phần tử khối (Block) và phần tử nội tuyến (Inline) với <div> và <span>',
    explanation: [
      'Phần tử dạng khối (block-level) mặc định chiếm toàn bộ chiều rộng hàng ngang có sẵn và bắt đầu trên một dòng mới (như <p>, <div>, <section>).',
      'Phần tử nội tuyến (inline) chỉ chiếm không gian vừa đủ nội dung và nằm cùng dòng với các phần tử kế tiếp (như <span>, <a>, <strong>).',
      'Dùng <div> để nhóm khối khi không có thẻ ngữ nghĩa phù hợp hơn, và dùng <span> để bao một đoạn chữ nhỏ trong dòng.'
    ],
    exampleCode: `<div class="hop-thong-tin">
  <p>Trạng thái khóa học: <span class="nhan-trang-thai">Đang mở</span></p>
</div>`,
    practicePrompt: 'Hãy tạo một thẻ <div> có chứa thẻ <p> và bên trong có thẻ <span> chứa văn bản.',
    starterCode: `<div>
  <p><span></span></p>
</div>`,
    validatePractice: (code) => {
      const hasDiv = /<div\b[^>]*>[\s\S]*<\/div>/i.test(code);
      const spanText = code.match(/<span\b[^>]*>([\s\S]*?)<\/span>/i)?.[1]?.trim();
      if (!hasDiv || !spanText) {
        return { ok: false, message: 'Cần có thẻ <div> và thẻ <span> có nội dung bên trong.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã sử dụng <div> và <span> đúng ngữ cảnh.' };
    },
    quiz: {
      question: 'Đặc điểm nào thường thấy ở phần tử dạng khối (block)?',
      options: [
        'Bắt đầu trên dòng mới và chiếm hết chiều rộng ngang khả dụng',
        'Luôn nằm gọn trên cùng một dòng với mọi chữ xung quanh',
        'Không thể chứa bất kỳ thẻ HTML nào khác bên trong'
      ],
      answer: 0
    }
  },
  {
    id: 28,
    task: 2,
    title: 'Bài 28: Thành phần tương tác đơn giản với <details>, <summary> và <dialog>',
    explanation: [
      'Cặp thẻ <details> và <summary> tạo khối nội dung có thể mở rộng hoặc thu gọn trực tiếp bằng HTML thuần mà không cần viết mã điều khiển phức tạp.',
      'Thẻ <summary> đóng vai trò là dòng tiêu đề bấm vào để bật/tắt phần giải thích bên trong <details>.',
      'Thẻ <dialog> biểu diễn hộp thoại hoặc cửa sổ thông báo; có thể thêm thuộc tính open để hiển thị trực tiếp khi cần.'
    ],
    exampleCode: `<details open>
  <summary>Xem gợi ý làm bài</summary>
  <p>Kiểm tra kỹ tên thẻ mở, thẻ đóng và giá trị thuộc tính trước khi nộp.</p>
</details>`,
    practicePrompt: 'Hãy tạo một khối <details> chứa <summary> có tiêu đề và một đoạn giải thích bên dưới.',
    starterCode: `<details>
  <summary></summary>
  <p></p>
</details>`,
    validatePractice: (code) => {
      const hasDetails = /<details\b[^>]*>[\s\S]*<\/details>/i.test(code);
      const summary = code.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i)?.[1]?.trim();
      if (!hasDetails || !summary) {
        return { ok: false, message: 'Cần có thẻ <details> và thẻ <summary> có nội dung tiêu đề.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Khối tương tác <details> và <summary> đã hợp lệ.' };
    },
    quiz: {
      question: 'Thẻ nào đóng vai trò là nhãn bấm mở/thu gọn bên trong <details>?',
      options: ['<summary>', '<caption>', '<thead>'],
      answer: 0
    }
  },
  {
    id: 29,
    task: 2,
    title: 'Bài 29: Định dạng thời gian <time>, địa chỉ liên hệ <address> và mã nguồn <code>, <pre>',
    explanation: [
      'Thẻ <time> biểu diễn thời gian hoặc ngày tháng đọc được cho con người, có thể kèm thuộc tính datetime theo chuẩn ISO (ví dụ datetime="2026-12-04").',
      'Thẻ <address> cung cấp thông tin liên hệ của tác giả hoặc tổ chức sở hữu tài liệu/bài viết gần nhất.',
      'Cặp thẻ <pre> và <code> giữ nguyên khoảng trắng, dấu xuống dòng và hiển thị mã nguồn bằng phông chữ đơn cách (monospace).'
    ],
    exampleCode: `<p>Cập nhật ngày <time datetime="2026-12-04">04/12/2026</time>.</p>
<pre><code>&lt;h1&gt;Xin chào&lt;/h1&gt;</code></pre>
<address>Liên hệ hỗ trợ: hotro@lapcode100.example</address>`,
    practicePrompt: 'Hãy viết một thẻ <time> có nội dung ngày/giờ và một khối <code> có nội dung bên trong.',
    starterCode: `<time></time>
<code></code>`,
    validatePractice: (code) => {
      const timeText = code.match(/<time\b[^>]*>([\s\S]*?)<\/time>/i)?.[1]?.trim();
      const codeText = code.match(/<code\b[^>]*>([\s\S]*?)<\/code>/i)?.[1]?.trim();
      if (!timeText || !codeText) {
        return { ok: false, message: 'Cần có nội dung bên trong cả thẻ <time> và thẻ <code>.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã sử dụng <time> và <code> chuẩn xác.' };
    },
    quiz: {
      question: 'Thẻ nào dùng để biểu diễn một đoạn mã nguồn ngắn trong văn bản?',
      options: ['<code>', '<time>', '<address>'],
      answer: 0
    }
  },
  {
    id: 30,
    task: 2,
    title: 'Bài 30: Tổng hợp cấu trúc trang và bảng biểu chuẩn HTML5 (Kết thúc Task 2)',
    explanation: [
      'Bài 30 tổng hợp cách dựng một khung trang HTML5 có phân khu rõ ràng (<header>, <main>, <footer>) kết hợp bảng dữ liệu (<table>, <tr>, <th>, <td>) hoặc danh sách.',
      'Khi xây dựng trang hoàn chỉnh, hãy luôn kiểm tra tính hợp lệ của cấu trúc thẻ, thuộc tính alt/title và tính rõ ràng của tiêu đề.',
      'Hoàn thành bài 30 đồng nghĩa bạn đã đi qua toàn bộ nội dung của Task 1 (Bài 1–15) và Task 2 (Bài 16–30), sẵn sàng cho bài kiểm tra tích lũy Task 2.'
    ],
    exampleCode: `<header>
  <h2>Tổng hợp cấu trúc HTML5</h2>
</header>
<main>
  <p>Danh sách kỹ năng đã hoàn thành trong Task 2:</p>
  <ul>
    <li>Hình ảnh và đa phương tiện</li>
    <li>Bảng biểu và bố cục ngữ nghĩa</li>
  </ul>
</main>
<footer>
  <p>Hoàn thành lộ trình 30 bài đầu tiên.</p>
</footer>`,
    practicePrompt: 'Hãy tạo một cấu trúc có <main>, một danh sách <ul> (hoặc bảng <table>) và một thẻ <footer> có nội dung.',
    starterCode: `<main>
  <ul>
    <li></li>
  </ul>
</main>
<footer></footer>`,
    validatePractice: (code) => {
      const hasMain = /<main\b[^>]*>[\s\S]*<\/main>/i.test(code);
      const hasListOrTable = /<(ul|ol|table)\b[^>]*>[\s\S]*<\/(ul|ol|table)>/i.test(code);
      const footer = code.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i)?.[1]?.trim();
      if (!hasMain || !hasListOrTable || !footer) {
        return { ok: false, message: 'Cần có <main>, danh sách (<ul>/<ol>) hoặc bảng (<table>), và <footer> có nội dung.' };
      }
      return { ok: true, message: 'Đạt yêu cầu: Bạn đã hoàn thành bài tổng hợp cuối Task 2!' };
    },
    quiz: {
      question: 'Trong thiết kế HTML chuẩn mực, bảng (<table>) nên được dùng khi nào?',
      options: [
        'Khi trình bày dữ liệu có cấu trúc hàng và cột rõ ràng',
        'Thay thế cho mọi thẻ văn bản và tiêu đề',
        'Để tạo hiệu ứng nhấp nháy cho chữ'
      ],
      answer: 0
    }
  }
];
const OpenAI = require('openai');
const pool = require('../config/db');

function normalizeText(text = '') {
  return text
    .toString()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatPrice(price) {
  return Number(price || 0).toLocaleString('vi-VN') + 'đ';
}

const keywordMap = {
  'văn học': ['văn học', 'tiểu thuyết', 'truyện ngắn', 'tản văn', 'ngôn tình', 'tình cảm'],
  'tiểu thuyết': ['văn học', 'tiểu thuyết', 'truyện dài'],
  'truyện ngắn': ['văn học', 'truyện ngắn'],
  'truyện dài': ['văn học', 'tiểu thuyết', 'truyện dài'],
  'tản văn': ['văn học', 'tản văn'],
  'ngôn tình': ['văn học', 'ngôn tình', 'tình cảm'],
  'tình cảm': ['văn học', 'tình cảm', 'ngôn tình'],
  'truyện': ['văn học', 'truyện tranh', 'truyện ngắn', 'tiểu thuyết'],

  'vui vẻ': ['truyện tranh', 'thiếu nhi', 'văn học', 'tình cảm'],
  'dễ thương': ['truyện tranh', 'thiếu nhi', 'văn học'],
  'hài hước': ['truyện tranh', 'văn học', 'thiếu nhi'],
  'nhẹ nhàng': ['văn học', 'chữa lành', 'tâm lý', 'tình cảm'],
  'thư giãn': ['văn học', 'truyện tranh', 'chữa lành'],
  'giải trí': ['truyện tranh', 'văn học', 'thiếu nhi'],

  'chữa lành': ['tâm lý', 'kỹ năng sống', 'phát triển bản thân', 'văn học'],
  'buồn': ['tâm lý', 'kỹ năng sống', 'chữa lành', 'văn học'],
  'cô đơn': ['tâm lý', 'chữa lành', 'văn học'],
  'áp lực': ['tâm lý', 'kỹ năng sống', 'phát triển bản thân'],
  'mệt mỏi': ['tâm lý', 'chữa lành', 'kỹ năng sống'],
  'stress': ['tâm lý', 'kỹ năng sống', 'phát triển bản thân'],

  'kỹ năng': ['kỹ năng sống', 'phát triển bản thân'],
  'kỹ năng sống': ['kỹ năng sống', 'phát triển bản thân', 'tâm lý'],
  'giao tiếp': ['kỹ năng sống', 'giao tiếp', 'tâm lý', 'phát triển bản thân'],
  'tự tin': ['kỹ năng sống', 'phát triển bản thân', 'tâm lý'],
  'thuyết trình': ['kỹ năng sống', 'giao tiếp'],
  'lãnh đạo': ['kỹ năng sống', 'quản trị', 'kinh doanh'],
  'quản lý thời gian': ['kỹ năng sống', 'phát triển bản thân'],
  'thói quen': ['kỹ năng sống', 'phát triển bản thân'],

  'phát triển bản thân': ['phát triển bản thân', 'kỹ năng sống', 'tâm lý'],
  'truyền cảm hứng': ['phát triển bản thân', 'kỹ năng sống'],
  'động lực': ['phát triển bản thân', 'kỹ năng sống'],

  'kinh doanh': ['kinh doanh', 'kinh tế', 'quản trị', 'marketing', 'bán hàng', 'tài chính'],
  'khởi nghiệp': ['kinh doanh', 'quản trị', 'marketing', 'bán hàng'],
  'startup': ['kinh doanh', 'khởi nghiệp', 'quản trị'],
  'marketing': ['marketing', 'kinh doanh', 'bán hàng'],
  'bán hàng': ['bán hàng', 'kinh doanh', 'marketing'],
  'quản trị': ['quản trị', 'kinh doanh', 'lãnh đạo'],
  'làm giàu': ['tài chính', 'đầu tư', 'kinh tế'],
  'tài chính': ['tài chính', 'đầu tư', 'kinh tế'],
  'đầu tư': ['đầu tư', 'tài chính', 'kinh tế'],
  'kinh tế': ['kinh tế', 'kinh doanh', 'tài chính'],

  'lịch sử': ['lịch sử'],
  'lịch sử việt nam': ['lịch sử', 'việt nam'],
  'việt nam': ['lịch sử', 'văn học', 'việt nam'],

  'truyện tranh': ['truyện tranh', 'thiếu nhi'],
  'manga': ['truyện tranh', 'manga'],
  'comic': ['truyện tranh', 'comic'],
  'thiếu nhi': ['thiếu nhi', 'truyện tranh'],
  'trẻ em': ['thiếu nhi', 'truyện tranh'],

  'học sinh': ['sách giáo khoa', 'tham khảo', 'thiếu nhi'],
  'học tập': ['sách giáo khoa', 'tham khảo', 'kỹ năng sống'],
  'tham khảo': ['tham khảo', 'sách giáo khoa'],
  'sách giáo khoa': ['sách giáo khoa', 'tham khảo'],
  'ôn thi': ['tham khảo', 'sách giáo khoa'],
  'toán': ['toán', 'tham khảo', 'sách giáo khoa'],
  'văn': ['ngữ văn', 'văn học', 'tham khảo'],
  'ngữ văn': ['ngữ văn', 'văn học', 'tham khảo'],

  'tiếng anh': ['tiếng anh', 'ngoại ngữ'],
  'ngoại ngữ': ['ngoại ngữ', 'tiếng anh'],
  'ielts': ['ielts', 'tiếng anh', 'ngoại ngữ'],
  'toeic': ['toeic', 'tiếng anh', 'ngoại ngữ'],

  'nấu ăn': ['nấu ăn', 'ẩm thực'],
  'ẩm thực': ['ẩm thực', 'nấu ăn'],
  'sức khỏe': ['sức khỏe', 'y học'],
  'y học': ['y học', 'sức khỏe'],
  'du lịch': ['du lịch'],
  'tâm linh': ['tâm linh'],
  'tôn giáo': ['tôn giáo', 'tâm linh']
};

const stopWords = [
  'tôi', 'mình', 'em', 'anh', 'chị', 'bạn',
  'muốn', 'cần', 'tìm', 'mua', 'đọc', 'xem',
  'có', 'sách', 'cuốn', 'quyển', 'loại',
  'liên', 'quan', 'đến', 'về', 'cho', 'với',
  'hãy', 'gợi', 'ý', 'giúp', 'nào', 'gì',
  'một', 'vài', 'những', 'các', 'là', 'thì',
  'không', 'được', 'phù', 'hợp'
];

function getSearchWords(question) {
  const normalizedQuestion = normalizeText(question);
  let searchWords = [];

  Object.keys(keywordMap).forEach((key) => {
    if (normalizedQuestion.includes(key)) {
      searchWords.push(key);
      searchWords.push(...keywordMap[key]);
    }
  });

  const words = normalizedQuestion
    .split(' ')
    .filter(word => word.length >= 2 && !stopWords.includes(word));

  searchWords.push(...words);

  return [...new Set(searchWords)];
}

function scoreBook(book, searchWords) {
  const title = normalizeText(book.title);
  const author = normalizeText(book.author);
  const category = normalizeText(book.category);
  const description = normalizeText(book.description);

  let score = 0;
  const reasons = [];

  searchWords.forEach((word) => {
    if (category.includes(word)) {
      score += 8;
      reasons.push(`thuộc thể loại ${book.category}`);
    }

    if (title.includes(word)) {
      score += 6;
      reasons.push(`tên sách có liên quan đến "${word}"`);
    }

    if (description.includes(word)) {
      score += 3;
      reasons.push(`mô tả sách có nội dung liên quan đến "${word}"`);
    }

    if (author.includes(word)) {
      score += 1;
    }
  });

  return {
    ...book,
    score,
    reasons: [...new Set(reasons)]
  };
}

function createFallbackAnswer(question, books) {
  const searchWords = getSearchWords(question);

  const matchedBooks = books
    .map(book => scoreBook(book, searchWords))
    .filter(book => book.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  if (matchedBooks.length === 0) {
    return `Hiện tại mình chưa tìm thấy sách thật sự phù hợp với nhu cầu "${question}". Bạn có thể nhập cụ thể hơn như: văn học, tiểu thuyết, truyện tranh, kỹ năng sống, lịch sử, tài chính, marketing hoặc sách thiếu nhi.`;
  }

  const answer = matchedBooks.map((book, index) => {
    const reason = book.reasons[0] || `có nội dung liên quan đến nhu cầu "${question}"`;

    return `${index + 1}. ${book.title} - ${book.author}
Thể loại: ${book.category}
Giá: ${formatPrice(book.price)}
Lý do phù hợp: Sách này phù hợp vì ${reason}.`;
  }).join('\n\n');

  return `Dựa trên nhu cầu của bạn, mình gợi ý:\n\n${answer}\n\nBạn có thể nhập thêm sở thích cụ thể hơn để mình tư vấn chính xác hơn.`;
}

exports.askAI = async (req, res) => {
  const { question } = req.body;

  if (!question || !question.trim()) {
    return res.status(400).json({
      message: 'Vui lòng nhập câu hỏi tư vấn'
    });
  }

  try {
    const [books] = await pool.query(`
      SELECT id, title, author, category, price, description
      FROM books
      ORDER BY id DESC
      LIMIT 150
    `);

    if (!books || books.length === 0) {
      return res.json({
        answer: 'Hiện tại hệ thống chưa có dữ liệu sách để tư vấn.'
      });
    }

    const searchWords = getSearchWords(question);

    const rankedBooks = books
      .map(book => scoreBook(book, searchWords))
      .filter(book => book.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);

    if (!process.env.OPENAI_API_KEY) {
      return res.json({
        answer: createFallbackAnswer(question, books)
      });
    }

    const bookList = rankedBooks.map((book, index) => {
      return `${index + 1}. ${book.title} - ${book.author}
Thể loại: ${book.category}
Giá: ${formatPrice(book.price)}
Mô tả: ${book.description || 'Chưa có mô tả'}`;
    }).join('\n\n');

    if (!bookList) {
      return res.json({
        answer: createFallbackAnswer(question, books)
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      temperature: 0.35,
      messages: [
        {
          role: 'system',
          content: `
Bạn là AI tư vấn sách cho website bán sách online.

Quy tắc bắt buộc:
- Chỉ gợi ý sách có trong danh sách hệ thống cung cấp.
- Không tự bịa tên sách, tác giả hoặc giá.
- Phải hiểu câu hỏi tự nhiên của khách hàng.
- Nếu khách hỏi "liên quan đến văn học", "sách về văn học", "tiểu thuyết", hãy hiểu là nhu cầu tìm sách văn học.
- Nếu khách nói cảm xúc như buồn, áp lực, mệt mỏi, hãy ưu tiên sách chữa lành, tâm lý, kỹ năng sống hoặc văn học nhẹ nhàng.
- Nếu khách hỏi kinh doanh, khởi nghiệp, marketing, bán hàng, tài chính thì ưu tiên sách kinh tế, quản trị, marketing, tài chính.
- Nếu không có sách phù hợp, hãy nói rõ hiện chưa có sách phù hợp.

Cách trả lời:
- Trả lời bằng tiếng Việt.
- Ngắn gọn, thân thiện, dễ hiểu.
- Gợi ý tối đa 5 cuốn.
- Mỗi cuốn gồm: tên sách, tác giả, thể loại, giá, lý do phù hợp.
`
        },
        {
          role: 'user',
          content: `
Nhu cầu khách hàng:
${question}

Từ khóa hệ thống nhận diện:
${searchWords.join(', ')}

Danh sách sách phù hợp trong database:
${bookList}

Hãy trả lời theo mẫu:

Dựa trên nhu cầu của bạn, mình gợi ý:

1. Tên sách - Tác giả
Thể loại:
Giá:
Lý do phù hợp:

Kết luận ngắn:
`
        }
      ]
    });

    return res.json({
      answer: completion.choices[0].message.content
    });

  } catch (error) {
    return res.status(500).json({
      message: 'Không thể tư vấn sách',
      error: error.message
    });
  }
};
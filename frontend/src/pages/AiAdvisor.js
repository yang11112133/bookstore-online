import { useEffect, useRef, useState } from 'react';
import { FaRobot, FaTimes, FaPaperPlane, FaUser } from 'react-icons/fa';
import api from '../services/api';
import './AiAdvisor.css';

export default function AiAdvisor() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: 'Xin chào! Mình là AI tư vấn sách. Bạn muốn đọc sách theo tâm trạng, sở thích hay mục tiêu nào?'
    }
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const ask = async () => {
    if (!question.trim() || loading) return;

    const userQuestion = question.trim();

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: userQuestion }
    ]);

    setQuestion('');
    setLoading(true);

    try {
      const res = await api.post('/ai/ask', {
        question: userQuestion
      });

      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: res.data.answer }
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: 'Xin lỗi, hiện tại AI chưa thể tư vấn sách. Bạn vui lòng thử lại sau.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = [
    'Tôi muốn đọc sách chữa lành',
    'Gợi ý sách kinh doanh cho người mới',
    'Sách giúp cải thiện giao tiếp'
  ];

  return (
    <>
      <button className="ai-floating-btn" onClick={() => setOpen(true)}>
        <FaRobot />
        <span className="ai-dot"></span>
      </button>

      {open && (
        <div className="ai-popup">
          <div className="ai-header">
            <div className="ai-title">
              <div className="ai-header-icon">
                <FaRobot />
              </div>

              <div>
                <h3>AI tư vấn sách</h3>
                <span>Gợi ý sách phù hợp với bạn</span>
              </div>
            </div>

            <button className="ai-close" onClick={() => setOpen(false)}>
              <FaTimes />
            </button>
          </div>

          <div className="ai-chat-body">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`ai-message ${msg.role === 'user' ? 'user' : 'bot'}`}
              >
                {msg.role === 'ai' && (
                  <div className="ai-avatar bot-avatar">
                    <FaRobot />
                  </div>
                )}

                <div className="ai-bubble">
                  {msg.text}
                </div>

                {msg.role === 'user' && (
                  <div className="ai-avatar user-avatar">
                    <FaUser />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="ai-message bot">
                <div className="ai-avatar bot-avatar">
                  <FaRobot />
                </div>

                <div className="ai-bubble typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <div className="ai-suggestions">
            {quickQuestions.map((item, index) => (
              <button key={index} onClick={() => setQuestion(item)}>
                {item}
              </button>
            ))}
          </div>

          <div className="ai-input-area">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Nhập nhu cầu đọc sách..."
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  ask();
                }
              }}
            />

            <button onClick={ask} disabled={loading}>
              <FaPaperPlane />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
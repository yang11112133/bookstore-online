import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Register() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      alert('Đăng ký thành công');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Đăng ký thất bại');
    }
  };

  return <form className="form" onSubmit={submit}>
    <h2>Đăng ký tài khoản</h2>
    <input placeholder="Họ và tên" onChange={e => setForm({ ...form, fullName: e.target.value })} />
    <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
    <input type="password" placeholder="Mật khẩu" onChange={e => setForm({ ...form, password: e.target.value })} />
    <button>Đăng ký</button>
  </form>;
}

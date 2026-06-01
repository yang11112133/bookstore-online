import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import api from '../services/api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post('/auth/login', form);

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Đăng nhập thất bại');
    }
  };

  const googleSuccess = async (credentialResponse) => {
    try {
      const res = await api.post('/auth/google', {
        credential: credentialResponse.credential
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      alert('Đăng nhập Google thành công');
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Đăng nhập Google thất bại');
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h2>Đăng nhập</h2>

      <input
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Mật khẩu"
        value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })}
      />

      <button type="submit">Đăng nhập</button>

      <div className="google-login-box">
        <p>Hoặc đăng nhập bằng Google</p>

        <GoogleLogin
          onSuccess={googleSuccess}
          onError={() => alert('Đăng nhập Google thất bại')}
        />
      </div>

      <p>
        Chưa có tài khoản? <Link to="/register">Đăng ký</Link>
      </p>
    </form>
  );
}
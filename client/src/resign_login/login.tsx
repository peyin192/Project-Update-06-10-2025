import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Email không được để trống");
      return;
    }
    if (!password) {
      setError("Mật khẩu không được để trống");
      return;
    }

    // Lấy danh sách user đã đăng ký
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Kiểm tra user có tồn tại không
    const user = users.find(
      (u: any) => u.email === email && u.password === password
    );

    if (!user) {
      setError("Email hoặc mật khẩu không đúng");
      return;
    }

    // Đăng nhập thành công
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(user));
    navigate("/category");
  };

  return (
    <div className="resign">
      <h1>Đăng nhập</h1>
      <p>Đăng nhập tài khoản để sử dụng hệ thống quản lý</p>

      {/* Nếu có message từ trang đăng ký */}
      {location.state?.message && (
        <p className="success">{location.state.message}</p>
      )}

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <label>
          <input type="checkbox" className="checkbox" /> Nhớ tài khoản
          <a href="#">Quên mật khẩu?</a>
        </label>

        <button type="submit">Đăng nhập</button>
        <p>
          Bạn chưa có tài khoản? <a href="/signin">Đăng Ký</a>
        </p>
      </form>
    </div>
  );
}

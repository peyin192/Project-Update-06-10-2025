import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

export default function Signin() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const validate = (): boolean => {
    const newErrors: string[] = [];

    if (!firstName.trim() || !lastName.trim()) {
      newErrors.push("Họ và tên không được để trống");
    }
    if (!email.trim()) {
      newErrors.push("Email không được để trống");
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.push("Email phải đúng định dạng");
    }
    if (!password) {
      newErrors.push("Mật khẩu không được để trống");
    } else if (password.length < 8) {
      newErrors.push("Mật khẩu tối thiểu 8 ký tự");
    }
    if (!confirmPass) {
      newErrors.push("Mật khẩu xác nhận không được để trống");
    } else if (password !== confirmPass) {
      newErrors.push("Mật khẩu không trùng khớp");
    }
    if (!agree) {
      newErrors.push("Bạn phải đồng ý với chính sách và điều khoản");
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Lấy danh sách tài khoản đã lưu trong localStorage
      const users = JSON.parse(localStorage.getItem("users") || "[]");

      // Kiểm tra email đã tồn tại chưa
      const isExist = users.some((user: any) => user.email === email);
      if (isExist) {
        setErrors(["Email này đã được đăng ký trước đó"]);
        return;
      }

      // Tạo tài khoản mới
      const newUser = {
        firstName,
        lastName,
        email,
        password,
      };

      // Lưu vào localStorage
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      alert("Đăng ký thành công!");
      navigate("/login", {
        state: { message: "Đăng ký thành công, vui lòng đăng nhập." },
      });
    }
  };

  return (
    <div className="resign">
      <h1>Đăng ký tài khoản</h1>
      <p>Đăng ký tài khoản để sử dụng dịch vụ</p>
      <form className="form" onSubmit={handleSubmit}>
        <div className="name-group">
          <input
            type="text"
            placeholder="Họ và tên đệm"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Tên"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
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
        <input
          type="password"
          placeholder="Xác nhận mật khẩu"
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
        />

        <label>
          <input
            type="checkbox"
            className="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          Bạn đồng ý với <a href="#"> chính sách và điều khoản</a>
        </label>

        {errors.length > 0 && (
          <div className="error-list">
            {errors.map((err, i) => (
              <p key={i} className="error">
                {err}
              </p>
            ))}
          </div>
        )}

        <button type="submit">Đăng ký</button>
        <p>
          Bạn đã có tài khoản? <a href="/login">Đăng nhập</a>
        </p>
      </form>
    </div>
  );
}

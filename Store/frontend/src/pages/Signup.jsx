/*
import React, { useState } from 'react';

const EmailOtpVerification = ({ onVerified }) => {
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const sendOtp = async () => {
    if (!email) return alert('Please enter your email.');
    try {
      await fetch('http://localhost:8000/api/v1/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setOtpSent(true);
      alert('OTP sent. Check your email.');
    } catch {
      alert('Failed to send OTP.');
    }
  };

  const verifyOtp = async () => {
    if (!otp) return alert('Please enter the OTP.');
    try {
      const res = await fetch('http://localhost:8000/api/v1/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      if (res.ok) {
        alert('OTP verified! Please complete signup.');
        onVerified(email);  // Notify parent component OTP success
      } else {
        alert('Invalid or expired OTP.');
      }
    } catch {
      alert('Error verifying OTP.');
    }
  };

  return (
    <div>
      {!otpSent ? (
        <>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <button onClick={sendOtp}>Send OTP</button>
        </>
      ) : (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={e => setOtp(e.target.value)}
          />
          <button onClick={verifyOtp}>Verify OTP</button>
        </>
      )}
    </div>
  );
};

export default EmailOtpVerification;



*/






























import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

// Utility: Single input field renderer
const FormInput = ({ label, id, name, type = "text", value, onChange, placeholder }) => (
  <div className="flex flex-col">
    <label htmlFor={id} className="mb-1">{label}</label>
    <input
      type={type}
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="p-2 rounded bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>
);

// Utility: Textarea field renderer
const FormTextarea = ({ label, id, name, value, onChange }) => (
  <div className="flex flex-col">
    <label htmlFor={id} className="mb-1">{label}</label>
    <textarea
      name={name}
      id={id}
      rows="3"
      value={value}
      onChange={onChange}
      className="p-2 rounded bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
    ></textarea>
  </div>
);

// Utility: Role select field
const FormSelect = ({ label, id, name, value, onChange }) => (
  <div className="flex flex-col">
    <label htmlFor={id} className="mb-1">{label}</label>
    <select
      name={name}
      id={id}
      value={value}
      onChange={onChange}
      className="p-2 rounded bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
    >
      <option value="user">User</option>
      <option value="admin">Admin</option>
    </select>
  </div>
);

const Signup = () => {
  const [Value, setValue] = useState({
    username: "",
    email: "",
    password: "",
    address: "",
    role: "user"
  });

  const navigate = useNavigate();

  // Universal input handler
  const change = (e) => {
    const { name, value } = e.target;
    setValue({ ...Value, [name]: value });
  };

  const printState = () => {
    alert(JSON.stringify(Value, null, 2));
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (!Value.username || !Value.email || !Value.password || !Value.address) {
        alert("All fields are required");
        return;
      } else {
        const response = await axios.post("http://localhost:8000/api/v1/sign-up", Value);
        alert(response.data.message);
        navigate("/Login");
      }
    } catch (err) {
      alert("sign-up error:", err.response?.data || err.message);
    }
  };

  return (
    <div
      className="flex items-center justify-center"
      style={{
        minHeight: "calc(100vh - 120px)", // 60px header + 60px footer
        paddingTop: "60px",                // header ki jagah
        paddingBottom: "60px",             // footer ki jagah
        background: "black"
      }}
    >
      <form
        onSubmit={submit}
        className="bg-gray-800 w-[90vw] sm:w-[60vw] md:w-[40vw] lg:w-[30vw] rounded-lg p-8 flex flex-col gap-5 text-white"
      >
        <h2 className="text-2xl font-bold text-center mb-2">Sign Up</h2>

        <FormInput
          label="Username"
          id="username"
          name="username"
          value={Value.username}
          onChange={change}
          placeholder="Enter username"
        />

        <FormInput
          label="Email"
          id="email"
          name="email"
          type="email"
          value={Value.email}
          onChange={change}
          placeholder="xyz@example.com"
        />

        <FormInput
          label="Password"
          id="password"
          name="password"
          type="password"
          value={Value.password}
          onChange={change}
          placeholder="Enter password"
        />

        <FormTextarea
          label="Address"
          id="address"
          name="address"
          value={Value.address}
          onChange={change}
        />

        <FormSelect
          label="Role"
          id="role"
          name="role"
          value={Value.role}
          onChange={change}
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-400 text-white font-semibold py-2 rounded"
        >
          Submit
        </button>

        <button
          type="button"
          className="mt-2 bg-gray-600 hover:bg-gray-500 text-xs py-1 rounded"
          onClick={printState}
        >
          Show Current State
        </button>

        <div className="flex flex-col items-center justify-center">
          <h3 className="text-sm font-semibold text-gray-300">Or</h3>
          <div className="flex gap-3">
            <p>Already have an account?</p>
            <Link to={"/Login"} className="text-blue-600 font-semibold hover:underline">
              Login
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Signup;

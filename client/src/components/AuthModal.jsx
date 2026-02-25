import { useEffect, useMemo, useState } from "react";
import countryList from "react-select-country-list";
import { FiX, FiChevronDown, FiMail } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { SiApple } from "react-icons/si";
import axios from "axios";

export default function AuthModal({ close }) {
  const countries = useMemo(() => countryList().getData(), []);

  const [step, setStep] = useState("phone");
  const [country, setCountry] = useState("India (+91)");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(30);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /* ESC CLOSE */
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [close]);

  /* OTP TIMER */
  useEffect(() => {
    if (step === "otp" && timer > 0) {
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [step, timer]);

  /* SEND OTP */
  const handleContinue = async () => {
    if (phone.length < 6) return alert("Enter valid phone number");

    try {
      await axios.post("http://localhost:4000/api/auth/send-otp", { phone });
      setStep("otp");
    } catch {
      alert("OTP failed");
    }
  };

  /* VERIFY OTP */
  const handleVerify = async () => {
    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/auth/verify-otp",
        { phone, otp },
        { withCredentials: true }
      );

      localStorage.setItem("user", JSON.stringify(data));
      close();
      window.location.reload();
    } catch {
      alert("Invalid OTP");
    }
  };

  /* EMAIL LOGIN */
  const handleEmailLogin = async () => {
    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/user/login",
        { email, password },
        { withCredentials: true }
      );

      localStorage.setItem("user", JSON.stringify(data));
      close();
      window.location.reload();
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div
      onClick={close}
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden"
      >
        {/* HEADER */}
        <div className="flex items-center justify-center border-b px-4 py-4 relative">
          <FiX
            onClick={close}
            className="absolute left-4 text-xl cursor-pointer"
          />
          <h2 className="font-semibold">Log in or sign up</h2>
        </div>

        <div className="p-6 max-h-[75vh] overflow-y-auto">

          {/* PHONE STEP */}
          {step === "phone" && (
            <>
              <h1 className="text-2xl font-semibold mb-6">
                Welcome to Airbnb
              </h1>

              <div className="border rounded-lg overflow-hidden mb-3">

                <div className="flex justify-between items-center px-3 pt-2 text-sm">
                  <span className="text-gray-500">Country/Region</span>
                  <FiChevronDown />
                </div>

                <select
                  className="px-3 pb-2 font-medium w-full outline-none"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                >
                  {countries.map((c, i) => (
                    <option key={i}>{c.label}</option>
                  ))}
                </select>

                <div className="border-t">
                  <input
                    type="text"
                    placeholder="Phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-3 outline-none"
                  />
                </div>
              </div>

              <p className="text-xs text-gray-500 mb-4">
                We’ll call or text you to confirm your number.
              </p>

              <button
                onClick={handleContinue}
                className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 rounded-lg font-semibold"
              >
                Continue
              </button>
            </>
          )}

          {/* OTP STEP */}
          {step === "otp" && (
            <>
              <h2 className="text-xl font-semibold mb-3">Enter OTP</h2>

              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full border px-3 py-3 rounded-lg mb-3 text-center tracking-widest"
                placeholder="Enter 6 digit code"
              />

              <button
                onClick={handleVerify}
                className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 rounded-lg font-semibold"
              >
                Verify
              </button>

              <div className="text-sm text-gray-500 text-center mt-3">
                {timer > 0
                  ? `Resend OTP in ${timer}s`
                  : (
                    <span
                      onClick={() => setTimer(30)}
                      className="cursor-pointer font-medium text-black"
                    >
                      Resend OTP
                    </span>
                  )}
              </div>

              <p
                onClick={() => setStep("phone")}
                className="text-sm underline text-center mt-3 cursor-pointer"
              >
                Change phone number
              </p>
            </>
          )}

          {/* EMAIL STEP */}
          {step === "email" && (
            <>
              <h2 className="text-xl font-semibold mb-4">
                Login with email
              </h2>

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border px-3 py-3 rounded-lg mb-3"
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border px-3 py-3 rounded-lg mb-3"
              />

              <button
                onClick={handleEmailLogin}
                className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 rounded-lg font-semibold"
              >
                Continue
              </button>

              <p
                onClick={() => setStep("phone")}
                className="text-sm underline text-center mt-3 cursor-pointer"
              >
                Back
              </p>
            </>
          )}

          {/* SOCIAL LOGIN */}
          <div className="flex items-center gap-3 my-6">
            <hr className="flex-1" />
            <span className="text-sm">or</span>
            <hr className="flex-1" />
          </div>

          <SocialBtn icon={<FcGoogle />} text="Continue with Google" />
          <SocialBtn icon={<SiApple />} text="Continue with Apple" />
          <SocialBtn
            icon={<FiMail />}
            text="Continue with email"
            onClick={() => setStep("email")}
          />
          <SocialBtn
            icon={<FaFacebook className="text-blue-600" />}
            text="Continue with Facebook"
          />

        </div>
      </div>
    </div>
  );
}

function SocialBtn({ icon, text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full border rounded-lg py-3 px-4 flex items-center justify-center gap-3 font-medium hover:bg-gray-50 mb-3"
    >
      <span className="text-xl">{icon}</span>
      {text}
    </button>
  );
}
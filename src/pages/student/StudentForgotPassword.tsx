import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";

import { auth } from "../../firebase";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, AlertCircle, CheckCircle, Loader2, Globe, Smartphone } from "lucide-react";
import { RiLockPasswordLine } from "react-icons/ri";





const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e:React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email) {
      setError("Please enter your email address");
      return;
    }

    try {
      setLoading(true);
      await sendPasswordResetEmail(auth, email);
      setSuccess("Password reset link sent to your email");
      console.log("passwors already sent on gmail",success)
      setEmail("");
    } catch (err) {
      setError("Failed to send reset email. Please check the email address.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen min-w-screen w-full bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white w-full  rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
      >

        {/* LEFT SIDE */}
        <div className="hidden md:flex w-1/2 bg-blue-900 relative text-white">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-blue-900/30 z-10" />
          <img
          
            className="absolute inset-0 w-full h-full object-cover opacity-30"
            alt=""
          /><RiLockPasswordLine />


          <div className="relative z-20 flex flex-col justify-center p-16">
            <h2 className="text-4xl font-extrabold mb-6">
              Forgot your password?
            </h2>
            <p className="text-indigo-100 max-w-sm">
              Don't worry. Enter your registered email and we'll send you a reset link.
            </p>

            <div className="mt-10 space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Globe className="text-blue-300" /> Secure reset
              </div>
              <div className="flex items-center gap-3">
                <Smartphone className="text-blue-300" /> Works on all devices
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <RiLockPasswordLine size={36}/>


            <div className="text-center mb-8">
              
              <h2 className="text-3xl font-bold text-slate-800">
                Reset Password
              </h2>
              <p className="text-slate-500">
                Enter your email to receive reset instructions
              </p>
            </div>

            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 flex gap-2">
                <AlertCircle size={18} /> {error}
              </div>
            )}

            {success && (
              <div className="mb-4 p-4 bg-green-50 border border-green-100 rounded-xl text-green-600 flex gap-2">
                <CheckCircle size={18} /> {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <div className="relative mt-2">
                  <Mail className="absolute left-4 top-3.5 text-slate-400" size={20} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <button
                disabled={loading}
                className="w-full bg-gradient-to-r from-black to-green-900 text-white font-bold py-3 rounded-xl flex justify-center"
              >
                {loading ? <Loader2 className="animate-spin" /> : "Send Reset Link"}
              </button>
            </form>

            <div className="mt-6 text-center text-sm">
              <Link to="/login" className="text-blue-600 font-semibold hover:underline">
                Back to Login
              </Link>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;

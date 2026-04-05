import { useState } from "react";
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from "firebase/auth";
import { auth } from "../../firebase";

export default function AdminChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    if (newPassword.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    try {
      setLoading(true);

      const user = auth.currentUser;
      if (!user) {
        alert("Admin not logged in");
        return;
      }

      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword
      );

      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);

      alert("Password updated successfully. Please login again.");
      await auth.signOut();
    } catch (error) {
      console.error(error);
      alert("Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" mt-0   bg-white flex items-center justify-center px-0">
      <div className="w-full  max-w-5xl bg-white bg-fixed rounded-xl shadow-lg grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        
        {/*  LEFT SIDE – ADMIN INFO */}
        <div className="bg-white border border-gray-50 text-gray-600 p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4 text-black">
            Account Security
          </h2>

          <p className="text-gray-700 mb-6">
            Keeping your admin account secure is critical. Changing your password
            regularly helps protect your system from unauthorized access.
          </p>

          <ul className="space-y-4 text-slate-700 text-sm">
            <li>✔ Minimum 8 characters</li>
            <li>✔ Use letters, numbers & symbols</li>
            <li>✔ Do not reuse old passwords</li>
            <li>✔ You will be logged out after update</li>
          </ul>

          <div className="mt-8 text-xs text-gray-500">
            If you notice suspicious activity, update your password immediately.
          </div>
        </div>

        {/*  RIGHT SIDE – CHANGE PASSWORD FORM */}
        <form
          onSubmit={handleChangePassword}
          className="p-10 space-y-6"
        >
          <h2 className="text-2xl font-bold text-gray-800">
            Change Admin Password
          </h2>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">
              Current Password
            </label>
            <input
              type="password"
              placeholder="Enter current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="px-4 py-3 bg-gray-100 rounded-lg focus:outline-none "
             formNoValidate
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">
              New Password
            </label>
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="px-4 py-3 bg-gray-100 rounded-lg focus:outline-none "
             formNoValidate
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">
              Confirm New Password
            </label>
            <input
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="px-4 py-3 bg-gray-100 rounded-lg focus:outline-none "
            formNoValidate
            />
          </div>

          <button
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition disabled:opacity-60"
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
}

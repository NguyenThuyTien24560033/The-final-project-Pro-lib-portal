import { toast } from "sonner";

const API = "http://localhost:3000/api/users";

// LOGIN
export const loginLibrarian = async (email, librarianCode) => {
  try {
    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, librarianCode }),
    });

    const data = await res.json();

    if (!res.ok) {
      // nếu backend trả lỗi (VD: sai mật khẩu)
      toast.error(data.message || "Login failed");
      return null;
    }

    toast.success("Login successful!");
    return data; // Trả data về để component dùng tiếp
  } catch (error) {
    console.error(" Lỗi khi truy xuất login:", error);
    toast.error("Login failed");
    return null;
  }
};
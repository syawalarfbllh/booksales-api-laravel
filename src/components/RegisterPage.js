import RegisterForm from "./RegisterForm";

function RegisterPage() {
  const handleRegister = async (data) => {
    console.log("Data dikirim:", data);

    // Simulasi kirim ke API Laravel
    try {
      // Nanti bisa ubah ini jadi endpoint Laravel kamu
      const res = await fetch("http://localhost:8000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Gagal registrasi");

      const result = await res.json();
      alert("Registrasi berhasil! 🎉");
      console.log("Response:", result);
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan saat registrasi!");
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "60px auto",
        padding: "30px",
        background: "#f9f9f9",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Form Registrasi Pengguna
      </h2>

      <RegisterForm onSubmit={handleRegister} />
    </div>
  );
}

export default RegisterPage;

# AI Asisten dengan backend(express.js) + frontend(React) dan Ollama

Ai ini di jalankan di server lokal kita menggunakan ollama dengan model qwen2.5-coder:7b

---

## 🚀 Fitur

- Endpoint `/chat` untuk komunikasi AI
- Menggunakan **Ollama** sebagai LLM server
- Mendukung streaming = false (jawaban langsung)
- Web API simple, cepat, dan mudah disambungkan ke frontend
- Logging raw output dari Ollama untuk debugging
- CORS diaktifkan

---

## 1️⃣ Install OLLAMA (Wajib untuk menjalankan AI model)

- [Kunjungi situs resmi Ollama:]
  (https://ollama.com/download)
- Pilih versi sesuai sistem operasi kamu:
  Windows Installer (.exe)
  macOS (.dmg)
  Linux (script)
- Install seperti biasa (Next → Next → Finish)

  ---

# Cek apakah Ollama berhasil terinstall
`ollama --version`

# ✔️ Jalankan Ollama Server
`ollama serve`

# Server otomatis
`http://localhost:11434`

# ✔️ Download model AI yang digunakan (Qwen 2.5 Coder 7B)
`ollama pull qwen2.5-coder:7b`


---

## 2️⃣ Clone Repository Backend dari GitHub

# Git clone repo
`git clone https://github.com/Apaaaaa1210/Ai_Asisten.git`

# Masuk ke folder project
`cd Ai_Asisten`

---

## 3️⃣ Install Dependensi Node.js

# cek apakah node js sudah terinstall
`node -v
npm -v`

# ✔️ Install dependencies project
`npm install`

---

## 4️⃣ Jalankan Backend AI

# Setelah Ollama berjalan + model terinstall, jalankan backend:
`node server.js`
jika suksen muncul:
`✅ Backend running on http://localhost:3001`

---

## Jalankan Frontendnya

# Pergi ke folder frontend
`cd Frontend`

# Masukan perintah npm
`npm run dev`
Frontend akan berjalan di:
`http://localhost:5173`

## Nikmati Ai Asisten ini









  

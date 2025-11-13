[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/VHJQgA2e)

# Express SQLite Todolist

Buatlah sistem backend untuk API aplikasi todolist menggunakan Express.js dan SQLite3.

## Deskripsi Tugas

Buat sebuah RESTful API backend untuk aplikasi todolist dengan menggunakan Express.js sebagai framework dan SQLite3 sebagai database. API ini harus memiliki 3 endpoint utama untuk operasi CRUD todolist.

### Requirements

Implementasikan 3 endpoint API berikut:

1. **GET /** - Menampilkan semua todolist yang tersimpan di database
2. **POST /** - Menyimpan todolist baru ke database
3. **DELETE /:id** - Menghapus todolist berdasarkan ID

### Database Schema

Tabel **todolist** memiliki struktur sebagai berikut:

| Kolom     | Tipe Data | Keterangan                  |
| --------- | --------- | --------------------------- |
| id        | INTEGER   | Primary Key, Auto Increment |
| deskripsi | TEXT      | Deskripsi dari todolist     |

## Struktur Project

```
express-sqlite-todolist/
├── src/
│   ├── config/
│   │   └── database.js           # Setup koneksi SQLite
│   ├── controllers/
│   │   └── todolistController.js # Logic untuk setiap endpoint
│   ├── models/
│   │   └── todolistModel.js      # Operasi CRUD database
│   ├── routes/
│   │   └── todolistRoutes.js     # Definisi routes API
│   ├── app.js                    # Setup Express & middleware
│   └── server.js                 # Entry point aplikasi
├── database/                      # Folder untuk file database (auto-generated)
├── .gitignore
├── package.json
└── README.md
```

## Cara Running Project

### 1. Install Dependencies

```bash
bun install
```

### 2. Jalankan Server

**Mode Development (dengan auto-reload):**

```bash
bun dev
```

**Mode Production:**

```bash
bun start
```

Server akan berjalan di `http://localhost:3000` (atau port yang kamu tentukan).

## Cara Pengerjaan

### 1. Setup Database (`src/config/database.js`)

Tugas:

- Import library `sqlite3`
- Buat koneksi ke database SQLite
- Buat file database di folder `database/` dengan nama `todolist.db`
- Buat tabel `todolist` dengan kolom `id` dan `deskripsi`
- Export koneksi database

Hints:

```javascript
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
// ...
```

### 2. Setup Model (`src/models/todolistModel.js`)

Tugas:

- Import koneksi database dari `config/database.js`
- Buat fungsi untuk operasi database:
  - `getAllTodos()` - Mengambil semua data todolist
  - `createTodo(deskripsi)` - Menambahkan todolist baru
  - `deleteTodo(id)` - Menghapus todolist berdasarkan ID
- Export semua fungsi

Hints:

- Gunakan `db.all()` untuk SELECT
- Gunakan `db.run()` untuk INSERT dan DELETE
- Gunakan Promise atau callback untuk handle async operation

### 3. Setup Controller (`src/controllers/todolistController.js`)

Tugas:

- Import fungsi-fungsi dari `todolistModel.js`
- Buat controller functions:
  - `getTodos(req, res)` - Handle GET request
  - `createTodo(req, res)` - Handle POST request
  - `deleteTodo(req, res)` - Handle DELETE request
- Kirim response dalam format JSON
- Handle error dengan proper HTTP status code

Hints:

```javascript
exports.getTodos = async (req, res) => {
  // Implementation here
};
```

### 4. Setup Routes (`src/routes/todolistRoutes.js`)

Tugas:

- Import express Router
- Import controller functions
- Definisikan routes:
  - `GET /` → getTodos
  - `POST /` → createTodo
  - `DELETE /:id` → deleteTodo
- Export router

### 5. Setup Express App (`src/app.js`)

Tugas:

- Import express
- Inisialisasi express app
- Setup middleware:
  - `express.json()` - untuk parsing JSON request body
  - (Optional) CORS jika diperlukan
- Import dan gunakan routes dari `todolistRoutes.js`
- Export app

### 6. Setup Server (`src/server.js`)

Tugas:

- Import app dari `app.js`
- Tentukan PORT (default: 3000)
- Jalankan server dengan `app.listen()`
- Tampilkan pesan bahwa server berjalan

## Testing API

Gunakan Postman untuk testing:

### 1. Get All Todos

```bash
GET http://localhost:3000/
```

### 2. Create Todo

```bash
POST http://localhost:3000/
Content-Type: application/json

{
  "deskripsi": "Belajar Express.js"
}
```

### 3. Delete Todo

```bash
DELETE http://localhost:3000/1
```

(menghapus todo dengan id = 1)

## Expected Response Format

### GET /

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "deskripsi": "Belajar Express.js"
    },
    {
      "id": 2,
      "deskripsi": "Belajar SQLite"
    }
  ]
}
```

### POST /

```json
{
  "success": true,
  "message": "Todo berhasil ditambahkan",
  "data": {
    "id": 3,
    "deskripsi": "Belajar Node.js"
  }
}
```

### DELETE /:id

```json
{
  "success": true,
  "message": "Todo berhasil dihapus"
}
```

## Tips & Best Practices

1. **Error Handling**: Pastikan setiap operasi database memiliki error handling yang baik
2. **HTTP Status Codes**:
   - 200 untuk success
   - 201 untuk resource created
   - 400 untuk bad request
   - 404 untuk not found
   - 500 untuk server error
3. **Validation**: Validasi input dari client sebelum menyimpan ke database
4. **Database Connection**: Pastikan database connection di-handle dengan baik
5. **Consistent Response**: Gunakan format response yang konsisten di semua endpoint

## Dependencies

- **express** (^5.1.0): Web framework untuk Node.js
- **sqlite3** (^5.1.7): SQLite database driver

- **nodemon** (^3.1.11): Development tool untuk auto-reload server // unused
- **bun hot reload**: hot reload on dev using `bun --hot`

## Troubleshooting

### Database tidak terbuat

- Pastikan folder `database/` exists
- Check permission untuk write file di folder tersebut

### Error: Cannot find module

- Jalankan `bun install` terlebih dahulu
- Pastikan semua import path benar

### Server tidak bisa diakses

- Check apakah PORT sudah benar
- Pastikan tidak ada aplikasi lain yang menggunakan port yang sama

## Submission

Pastikan projectmu memenuhi kriteria tersebut:

1. Dapat berjalan tanpa error
2. Semua endpoint berfungsi dengan baik
3. Database terbuat otomatis saat server pertama kali dijalankan
4. Code terstruktur dengan baik dan readable
5. Memiliki error handling yang proper

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [SQLite3 npm Documentation](https://www.npmjs.com/package/sqlite3)
- [Bun.js Documentation](https://bun.sh/docs/)

---

**Good luck warga C28!** 🚀

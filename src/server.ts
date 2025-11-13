// TODO: Tulis Entry point server disini

import { app, port } from "./app";
import { initDatabase } from "./config/database";
import todoRoutes from "./routes/todolistRoutes";

app.use("/", todoRoutes);

initDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server jalan di http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Gagal inisialisasi database:", err);
    process.exit(1);
  });

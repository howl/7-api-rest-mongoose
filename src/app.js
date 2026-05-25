const express = require("express");

require("dotenv").config();

const PORT = process.env.PORT || 3000;

const app = express();

app.use("/api/v1/services", require("./routes/services.route"));

app.listen(PORT, () => {
  console.log(`Server on port ${PORT}`);
})

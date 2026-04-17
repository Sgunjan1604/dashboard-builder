const db = require("../config/db");

// ✅ SAVE layout (always update same row)
exports.saveLayout = (req, res) => {
  try {
    const data = JSON.stringify(req.body);

    const sql = "UPDATE layouts SET data = ? WHERE id = 1";

    db.query(sql, [data], (err, result) => {
      if (err) {
        console.log("Save error:", err);
        return res.status(500).send("Error saving layout");
      }

      console.log("Saved data:", data); // 🔍 debug
      res.send("Saved successfully");
    });
  } catch (error) {
    console.log("Unexpected error:", error);
    res.status(500).send("Something went wrong");
  }
};

// ✅ GET layout (always fetch same row)
exports.getLayout = (req, res) => {
  const sql = "SELECT data FROM layouts WHERE id = 1";

  db.query(sql, (err, result) => {
    if (err) {
      console.log("Fetch error:", err);
      return res.json([]);
    }

    if (result.length > 0) {
      try {
        const rawData = result[0].data;

        const parsed =
          typeof rawData === "string"
            ? JSON.parse(rawData)
            : rawData;

        console.log("Loaded data:", parsed); // 🔍 debug
        res.json(parsed);
      } catch (e) {
        console.log("JSON parse error:", e);
        res.json([]);
      }
    } else {
      res.json([]);
    }
  });
};
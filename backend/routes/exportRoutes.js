import express from "express";
import db from "../config/db.js";
import { Parser } from "json2csv";

const router = express.Router();

router.get("/export", (req, res) => {

  db.query("SELECT * FROM employees", (err, data) => {

    const parser = new Parser();
    const csv = parser.parse(data);

    res.header("Content-Type", "text/csv");
    res.attachment("report.csv");
    res.send(csv);

  });

});

export default router;
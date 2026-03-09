import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.get("/reports", (req, res) => {

    const { department, startDate, endDate } = req.query;

    let query = `
  SELECT 
  e.name,
  d.name AS department,
  COUNT(a.id) AS total_attendance,
  SUM(s.amount) AS total_sales,
  AVG(e.performance_score) AS avg_performance
  FROM employees e
  JOIN departments d ON e.department_id = d.id
  LEFT JOIN attendance a ON e.id = a.employee_id
  LEFT JOIN sales s ON e.id = s.employee_id
  WHERE 1=1
  `;

    let params = [];

    if (department) {
        query += " AND d.id = ?";
        params.push(department);
    }

    if (startDate && endDate) {
        query += " AND a.date BETWEEN ? AND ?";
        params.push(startDate, endDate);
    }

    query += " GROUP BY e.id";

    db.query(query, params, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });

});

export default router;
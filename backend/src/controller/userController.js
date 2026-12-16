import connect from "../db/connect.js";
import bcrypt from "bcrypt";

const SALT_ROUND = 10;
const regex_email = /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)+$/;

export default class userController {
  static async createUser(req, res) {
    const { full_name, email, password, job_title } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({
        error: "REQUIRED_FIELDS",
      });
    }

    if (!regex_email.test(email.trim())) {
      return res.status(400).json({
        error: "INVALID_EMAIL",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        error: "INVALID_PASSWORD",
      });
    }

    try {
      const hashedPassword = await bcrypt.hash(password, SALT_ROUND);

      const query = `
        INSERT INTO user (full_name, email, password_hash, job_title)
        VALUES (?, ?, ?, ?)
      `;

      connect.query(
        query,
        [full_name, email.trim(), hashedPassword, job_title || null],
        (err, results) => {
          if (err) {
            if (err.code === "ER_DUP_ENTRY") {
              return res.status(409).json({
                error: "EMAIL_ALREADY_EXISTS",
              });
            }

            console.error(err);

            return res.status(500).json({
              error: "USER_NOT_CREATED",
            });
          }

          return res.status(201).json({
            message: "USER_CREATED",
            id_user: results.insertId,
          });
        }
      );
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: "INTERNAL_SERVER_ERROR",
      });
    }
  }

  static async getAllUsers(req, res) {
    const query = `
      SELECT id_user, full_name, email, job_title
      FROM user
    `;

    connect.query(query, (err, results) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          error: "INTERNAL_SERVER_ERROR",
        });
      }

      return res.status(200).json({
        users: results,
      });
    });
  }

  static async getUserById(req, res) {
    const query = `
      SELECT id_user, full_name, email, job_title
      FROM user
      WHERE id_user = ?
    `;

    connect.query(query, [req.params.id], (err, results) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          error: "INTERNAL_SERVER_ERROR",
        });
      }

      if (results.length === 0) {
        return res.status(404).json({
          error: "USER_NOT_FOUND",
        });
      }

      return res.status(200).json(results[0]);
    });
  }

  static async updateUser(req, res) {
    const { full_name, email, password, job_title } = req.body;
    const { id } = req.params;

    if (!full_name || !email) {
      return res.status(400).json({
        error: "REQUIRED_FIELDS",
      });
    }

    if (!regex_email.test(email.trim())) {
      return res.status(400).json({
        error: "INVALID_EMAIL",
      });
    }

    if (password && password.length < 8) {
      return res.status(400).json({
        error: "INVALID_PASSWORD",
      });
    }

    try {
      let query;
      let values;

      if (password) {
        const hashedPassword = await bcrypt.hash(password, SALT_ROUND);

        query = `
          UPDATE user
          SET full_name = ?, email = ?, password_hash = ?, job_title = ?
          WHERE id_user = ?
        `;

        values = [
          full_name,
          email.trim(),
          hashedPassword,
          job_title || null,
          id,
        ];
      } else {
        query = `
          UPDATE user
          SET full_name = ?, email = ?, job_title = ?
          WHERE id_user = ?
        `;

        values = [full_name, email.trim(), job_title || null, id];
      }

      connect.query(query, values, (err, results) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
              error: "EMAIL_ALREADY_EXISTS",
            });
          }

          console.error(err);

          return res.status(500).json({
            error: "INTERNAL_SERVER_ERROR",
          });
        }

        if (results.affectedRows === 0) {
          return res.status(404).json({
            error: "USER_NOT_FOUND",
          });
        }

        return res.status(200).json({
          message: "USER_UPDATED",
        });
      });
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: "INTERNAL_SERVER_ERROR",
      });
    }
  }

  static async deleteUser(req, res) {
    const { id } = req.params;
    const query = "DELETE FROM user WHERE id_user = ?";

    connect.query(query, [id], (err, results) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          error: "INTERNAL_SERVER_ERROR",
        });
      }

      if (results.affectedRows === 0) {
        return res.status(404).json({
          error: "USER_NOT_FOUND",
        });
      }

      return res.status(200).json({
        message: "USER_DELETED",
      });
    });
  }
}
import connect from "../db/connect.js";

export default class teamController {
  static async createTeam(req, res) {
    const { team_name, team_description, created_by } = req.body;

    if (!team_name || !team_description || !created_by) {
      return res.status(400).json({
        error: "REQUIRED_FIELDS",
      });
    }

    if (typeof team_name !== "string" || typeof team_description !== "string") {
      return res.status(400).json({
        error: "INVALID_FIELDS",
      });
    }

    const teamQuery = `
    INSERT INTO team (team_name, team_description, created_at, created_by)
    VALUES (?, ?, NOW(), ?)
  `;

    connect.query(
      teamQuery,
      [team_name.trim(), team_description.trim(), created_by],
      (err, teamResults) => {
        if (err) {
          if (err.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(404).json({
              error: "USER_NOT_FOUND",
            });
          }

          console.error(err);

          return res.status(500).json({
            error: "TEAM_NOT_CREATED",
          });
        }

        const id_team = teamResults.insertId;

        const memberQuery = `
        INSERT INTO user_team (id_user, id_team, role)
        VALUES (?, ?, ?)
      `;

        connect.query(
          memberQuery,
          [created_by, id_team, "Owner"],
          (memberErr, memberResults) => {
            if (memberErr) {
              console.error(memberErr);

              const deleteTeamQuery = "DELETE FROM team WHERE id_team = ?";

              return connect.query(
                deleteTeamQuery,
                [id_team],
                (deleteErr) => {
                  if (deleteErr) {
                    console.error(deleteErr);

                    return res.status(500).json({
                      error: "TEAM_CREATED_BUT_OWNER_NOT_ADDED",
                      id_team,
                    });
                  }

                  return res.status(500).json({
                    error: "TEAM_NOT_CREATED",
                  });
                }
              );
            }

            return res.status(201).json({
              message: "TEAM_CREATED",
              id_team,
              id_user_team: memberResults.insertId,
            });
          }
        );
      }
    );
  }

  static async getAllTeams(req, res) {
    const query = `
      SELECT id_team, team_name, team_description, created_at, created_by
      FROM team
    `;

    connect.query(query, (err, results) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          error: "INTERNAL_SERVER_ERROR",
        });
      }

      return res.status(200).json({
        teams: results,
      });
    });
  }

  static async getTeamById(req, res) {
    const query = `
      SELECT id_team, team_name, team_description, created_at, created_by
      FROM team
      WHERE id_team = ?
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
          error: "TEAM_NOT_FOUND",
        });
      }

      return res.status(200).json(results[0]);
    });
  }

  static async updateTeam(req, res) {
    const { team_name, team_description } = req.body;
    const { id } = req.params;

    if (!team_name || !team_description) {
      return res.status(400).json({
        error: "REQUIRED_FIELDS",
      });
    }

    const query = `
      UPDATE team
      SET team_name = ?, team_description = ?
      WHERE id_team = ?
    `;

    connect.query(
      query,
      [team_name.trim(), team_description.trim(), id],
      (err, results) => {
        if (err) {
          console.error(err);

          return res.status(500).json({
            error: "INTERNAL_SERVER_ERROR",
          });
        }

        if (results.affectedRows === 0) {
          return res.status(404).json({
            error: "TEAM_NOT_FOUND",
          });
        }

        return res.status(200).json({
          message: "TEAM_UPDATED",
        });
      }
    );
  }

  static async deleteTeam(req, res) {
    const query = "DELETE FROM team WHERE id_team = ?";

    connect.query(query, [req.params.id], (err, results) => {
      if (err) {
        if (err.code === "ER_ROW_IS_REFERENCED_2") {
          return res.status(409).json({
            error: "TEAM_HAS_DEPENDENCIES",
          });
        }

        console.error(err);

        return res.status(500).json({
          error: "INTERNAL_SERVER_ERROR",
        });
      }

      if (results.affectedRows === 0) {
        return res.status(404).json({
          error: "TEAM_NOT_FOUND",
        });
      }

      return res.status(200).json({
        message: "TEAM_DELETED",
      });
    });
  }
}
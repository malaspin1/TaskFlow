import connect from "../db/connect.js";

const valid_roles = ["Admin", "User", "Viewer"]

export default class userTeamController {
    static async assignUserToTeam(req, res) {
        const { id_user, id_team, role } = req.body;

        if (!id_user || !id_team || !role) {
            return res.status(400).json({
                error: "REQUIRED_FIELDS",
            });
        }

        if (typeof role !== "string" || !valid_roles.includes(role.trim())) {
            return res.status(400).json({
                error: "INVALID_ROLE",
            });
        }

        const query = `
      INSERT INTO user_team (id_user, id_team, role)
      VALUES (?, ?, ?)
    `;

        connect.query(
            query,
            [id_user, id_team, role.trim()],
            (err, results) => {
                if (err) {
                    if (err.code === "ER_NO_REFERENCED_ROW_2") {
                        return res.status(404).json({
                            error: "USER_OR_TEAM_NOT_FOUND",
                        });
                    }

                    if (err.code === "ER_DUP_ENTRY") {
                        return res.status(409).json({
                            error: "USER_ALREADY_IN_TEAM",
                        });
                    }

                    console.error(err);

                    return res.status(500).json({
                        error: "USER_TEAM_NOT_CREATED",
                    });
                }

                return res.status(201).json({
                    message: "USER_ASSIGNED_TO_TEAM",
                    id_user_team: results.insertId,
                });
            }
        );
    }

    static async getAllUserTeam(req, res) {
        const query = `
    SELECT u.id_user, u.full_name, t.id_team, t.team_name, ut.role
    FROM user_team ut
    INNER JOIN user u ON u.id_user = ut.id_user
    INNER JOIN team t ON t.id_team = ut.id_team`;

        connect.query(query, (err, results) => {
            if (err) {
                console.error(err);

                return res.status(500).json({
                    error: "INTERNAL_SERVER_ERROR",
                });
            }

            return res.status(200).json({
                user_teams: results,
            });
        });
    }

    static async getUserTeamById(req, res) {
        const query = `
    SELECT u.id_user, u.full_name, t.id_team, t.team_name, ut.role
    FROM user_team ut
    INNER JOIN user u ON u.id_user = ut.id_user
    INNER JOIN team t ON t.id_team = ut.id_team
    WHERE ut.id_user_team = ?`;

        connect.query(query, [req.params.id], (err, results) => {
            if (err) {
                console.error(err);

                return res.status(500).json({
                    error: "INTERNAL_SERVER_ERROR",
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    error: "USER_TEAM_NOT_FOUND",
                });
            }

            return res.status(200).json(results[0]);
        });
    }

    static async updateUserTeamRole(req, res) {
        const { role } = req.body;
        const { id_team, id_user } = req.params;

        if (!role || !id_user || !id_team) {
            return res.status(400).json({
                error: "REQUIRED_FIELDS",
            });
        }

        if (typeof role !== "string" || !valid_roles.includes(role.trim())) {
            return res.status(400).json({
                error: "INVALID_ROLE",
            });
        }

        const query = `
      UPDATE user_team
      SET role = ?
      WHERE id_team = ? AND id_user = ?
    `;

        connect.query(
            query,
            [role.trim(), id_team, id_user],
            (err, results) => {
                if (err) {
                    console.error(err);

                    return res.status(500).json({
                        error: "INTERNAL_SERVER_ERROR",
                    });
                }

                if (results.affectedRows === 0) {
                    return res.status(404).json({
                        error: "USER_TEAM_NOT_FOUND",
                    });
                }

                return res.status(200).json({
                    message: "ROLE_UPDATED",
                });
            }
        );
    }

    static async removeUserFromTeam(req, res) {
        const { id_team, id_user } = req.params;

        if (!id_team || !id_user) {
            return res.status(400).json({
                error: "REQUIRED_FIELDS",
            });
        }

        const query = "DELETE FROM user_team WHERE id_team = ? AND id_user = ?";

        connect.query(query, [id_team, id_user], (err, results) => {
            if (err) {
                console.error(err);

                return res.status(500).json({
                    error: "INTERNAL_SERVER_ERROR",
                });
            }

            if (results.affectedRows === 0) {
                return res.status(404).json({
                    error: "USER_TEAM_NOT_FOUND",
                });
            }

            return res.status(200).json({
                message: "USER_TEAM_DELETED",
            });
        });
    }

    static async getUsersByTeam(req, res) {
        const { id_team } = req.params;

        connect.query(
            "SELECT id_team FROM team WHERE id_team = ?",
            [id_team],
            (err, teams) => {
                if (err) {
                    console.error(err);
                    return res.status(500).json({ error: "INTERNAL_SERVER_ERROR" });
                }

                if (teams.length === 0) {
                    return res.status(404).json({ error: "TEAM_NOT_FOUND" });
                }

                const query = `
        SELECT u.id_user, u.full_name, ut.role
        FROM user_team ut
        INNER JOIN user u ON ut.id_user = u.id_user
        WHERE ut.id_team = ?
      `;

                connect.query(query, [id_team], (err, results) => {
                    if (err) {
                        console.error(err);
                        return res.status(500).json({ error: "INTERNAL_SERVER_ERROR" });
                    }

                    return res.status(200).json({ users: results });
                });
            }
        );
    }

    static async getTeamsByUser(req, res) {
        const { id_user } = req.params;

        connect.query(
            "SELECT id_user FROM user WHERE id_user = ?",
            [id_user],
            (err, users) => {
                if (err) {
                    console.error(err);
                    return res.status(500).json({ error: "INTERNAL_SERVER_ERROR" });
                }

                if (users.length === 0) {
                    return res.status(404).json({ error: "USER_NOT_FOUND" });
                }

                const query = `
        SELECT t.id_team, t.team_name, ut.role
        FROM user_team ut
        INNER JOIN team t ON ut.id_team = t.id_team
        WHERE ut.id_user = ?
      `;

                connect.query(query, [id_user], (err, results) => {
                    if (err) {
                        console.error(err);
                        return res.status(500).json({ error: "INTERNAL_SERVER_ERROR" });
                    }

                    return res.status(200).json({ teams: results });
                });
            }
        );
    }
}
import express from "express";
import userController from "../controller/userController.js";
import teamController from "../controller/teamController.js";
import userTeamController from "../controller/userTeamController.js";

const router = express.Router();

// Usuários
router.post("/user", userController.createUser);
router.get("/user", userController.getAllUsers);
router.get("/user/:id", userController.getUserById);
router.put("/user/:id", userController.updateUser);
router.delete("/user/:id", userController.deleteUser);

// Times
router.post("/team", teamController.createTeam);
router.get("/team", teamController.getAllTeams);
router.get("/team/:id", teamController.getTeamById);
router.put("/team/:id", teamController.updateTeam);
router.delete("/team/:id", teamController.deleteTeam);

// Relações entre usuários e times
router.post("/user-team", userTeamController.assignUserToTeam);
router.get("/user-team", userTeamController.getAllUserTeam);
router.get("/user-team/:id", userTeamController.getUserTeamById);

router.get("/team/:id_team/users", userTeamController.getUsersByTeam);
router.get("/user/:id_user/teams", userTeamController.getTeamsByUser);

router.put(
    "/team/:id_team/users/:id_user",
    userTeamController.updateUserTeamRole
);
router.delete(
    "/team/:id_team/users/:id_user",
    userTeamController.removeUserFromTeam
);

export default router;
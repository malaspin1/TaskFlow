CREATE DATABASE IF NOT EXISTS task_flow_db;

USE task_flow_db;

CREATE TABLE
    user (
        id_user INT AUTO_INCREMENT NOT NULL,
        full_name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        job_title VARCHAR(100) NULL,
        CONSTRAINT pk_user PRIMARY KEY (id_user),
        CONSTRAINT uq_user_email UNIQUE (email)
    );

CREATE TABLE
    team (
        id_team INT AUTO_INCREMENT NOT NULL,
        team_name VARCHAR(100) NOT NULL,
        team_description VARCHAR(100) NOT NULL,
        created_at DATETIME NOT NULL,
        created_by INT NOT NULL,
        CONSTRAINT pk_team PRIMARY KEY (id_team),
        CONSTRAINT fk_team_created_by FOREIGN KEY (created_by) REFERENCES `user` (id_user)
    );

CREATE TABLE
    area (
        id_area INT AUTO_INCREMENT NOT NULL,
        area_name VARCHAR(100) NOT NULL,
        area_description VARCHAR(100) NOT NULL,
        created_at DATETIME NOT NULL,
        created_by INT NOT NULL,
        id_team INT NOT NULL,
        CONSTRAINT pk_area PRIMARY KEY (id_area),
        CONSTRAINT fk_area_created_by FOREIGN KEY (created_by) REFERENCES `user` (id_user),
        CONSTRAINT fk_area_id_team FOREIGN KEY (id_team) REFERENCES team (id_team),
        CONSTRAINT uq_area_name_id_team UNIQUE (area_name, id_team)
    );

CREATE TABLE
    task (
        id_task INT AUTO_INCREMENT NOT NULL,
        task_name VARCHAR(100) NOT NULL,
        task_description VARCHAR(255) NOT NULL,
        status ENUM ('pending', 'in progress', 'completed') NOT NULL,
        due_date DATE NULL,
        created_at DATETIME NOT NULL,
        created_by INT NOT NULL,
        completed_at DATETIME NULL,
        completed_by INT NULL,
        id_area INT NOT NULL,
        CONSTRAINT pk_task PRIMARY KEY (id_task),
        CONSTRAINT fk_task_created_by FOREIGN KEY (created_by) REFERENCES `user` (id_user),
        CONSTRAINT fk_task_completed_by FOREIGN KEY (completed_by) REFERENCES `user` (id_user),
        CONSTRAINT fk_task_id_area FOREIGN KEY (id_area) REFERENCES area (id_area),
        CONSTRAINT uq_task_name_id_area UNIQUE (task_name, id_area)
    );

CREATE TABLE
    objective (
        id_objective INT AUTO_INCREMENT NOT NULL,
        objective_name VARCHAR(100) NOT NULL,
        objective_description VARCHAR(255) NOT NULL,
        completed_at DATETIME NULL,
        completed_by INT NULL,
        created_at DATETIME NOT NULL,
        created_by INT NOT NULL,
        id_task INT NOT NULL,
        CONSTRAINT pk_objective PRIMARY KEY (id_objective),
        CONSTRAINT fk_objective_completed_by FOREIGN KEY (completed_by) REFERENCES `user` (id_user),
        CONSTRAINT fk_objective_created_by FOREIGN KEY (created_by) REFERENCES `user` (id_user),
        CONSTRAINT fk_objective_id_task FOREIGN KEY (id_task) REFERENCES task (id_task),
        CONSTRAINT uq_objective_name_id_task UNIQUE (objective_name, id_task)
    );

CREATE TABLE
    user_team (
        id_user_team INT AUTO_INCREMENT NOT NULL,
        role ENUM ('Owner', 'Admin', 'User', 'Viewer') NOT NULL,
        id_user INT NOT NULL,
        id_team INT NOT NULL,
        CONSTRAINT pk_user_team PRIMARY KEY (id_user_team),
        CONSTRAINT fk_user_team_id_user FOREIGN KEY (id_user) REFERENCES `user` (id_user),
        CONSTRAINT fk_user_team_id_team FOREIGN KEY (id_team) REFERENCES team (id_team),
        CONSTRAINT uq_user_team UNIQUE (id_user, id_team)
    );

CREATE TABLE
    user_area (
        id_user_area INT AUTO_INCREMENT NOT NULL,
        id_user INT NOT NULL,
        id_area INT NOT NULL,
        CONSTRAINT pk_user_area PRIMARY KEY (id_user_area),
        CONSTRAINT fk_user_area_id_user FOREIGN KEY (id_user) REFERENCES `user` (id_user),
        CONSTRAINT fk_user_area_id_area FOREIGN KEY (id_area) REFERENCES area (id_area),
        CONSTRAINT uq_user_area UNIQUE (id_user, id_area)
    );

CREATE TABLE
    user_task (
        id_user_task INT AUTO_INCREMENT NOT NULL,
        id_user INT NOT NULL,
        id_task INT NOT NULL,
        CONSTRAINT pk_user_task PRIMARY KEY (id_user_task),
        CONSTRAINT fk_user_task_id_user FOREIGN KEY (id_user) REFERENCES `user` (id_user),
        CONSTRAINT fk_user_task_id_task FOREIGN KEY (id_task) REFERENCES task (id_task),
        CONSTRAINT uq_user_task UNIQUE (id_user, id_task)
    );

CREATE TABLE
    user_objective (
        id_user_objective INT AUTO_INCREMENT NOT NULL,
        id_user INT NOT NULL,
        id_objective INT NOT NULL,
        CONSTRAINT pk_user_objective PRIMARY KEY (id_user_objective),
        CONSTRAINT fk_user_objective_id_user FOREIGN KEY (id_user) REFERENCES `user` (id_user),
        CONSTRAINT fk_user_objective_id_objective FOREIGN KEY (id_objective) REFERENCES objective (id_objective),
        CONSTRAINT uq_user_objective UNIQUE (id_user, id_objective)
    );

CREATE TABLE
    appointment (
        id_appointment INT AUTO_INCREMENT NOT NULL,
        id_task INT NULL,
        CONSTRAINT pk_appointment PRIMARY KEY (id_appointment),
        CONSTRAINT fk_appointment_id_task FOREIGN KEY (id_task) REFERENCES task (id_task),
        CONSTRAINT uq_appointment_id_task UNIQUE (id_task)
    );

CREATE TABLE
    appointment_user (
        id_appointment_user INT AUTO_INCREMENT NOT NULL,
        id_appointment INT NOT NULL,
        id_user INT NOT NULL,
        CONSTRAINT pk_appointment_user PRIMARY KEY (id_appointment_user),
        CONSTRAINT fk_appointment_user_id_appointment FOREIGN KEY (id_appointment) REFERENCES appointment (id_appointment),
        CONSTRAINT fk_appointment_user_id_user FOREIGN KEY (id_user) REFERENCES `user` (id_user),
        CONSTRAINT uq_appointment_user UNIQUE (id_appointment, id_user)
    );

CREATE TABLE
    page (
        id_page INT AUTO_INCREMENT NOT NULL,
        id_area INT NOT NULL,
        CONSTRAINT pk_page PRIMARY KEY (id_page),
        CONSTRAINT fk_page_id_area FOREIGN KEY (id_area) REFERENCES area (id_area)
    );

CREATE TABLE
    user_page (
        id_user_page INT AUTO_INCREMENT NOT NULL,
        id_user INT NOT NULL,
        id_page INT NOT NULL,
        CONSTRAINT pk_user_page PRIMARY KEY (id_user_page),
        CONSTRAINT fk_user_page_id_user FOREIGN KEY (id_user) REFERENCES `user` (id_user),
        CONSTRAINT fk_user_page_id_page FOREIGN KEY (id_page) REFERENCES page (id_page),
        CONSTRAINT uq_user_page UNIQUE (id_user, id_page)
    );

CREATE TABLE
    page_task (
        id_page_task INT AUTO_INCREMENT NOT NULL,
        id_page INT NOT NULL,
        id_task INT NOT NULL,
        CONSTRAINT pk_page_task PRIMARY KEY (id_page_task),
        CONSTRAINT fk_page_task_id_page FOREIGN KEY (id_page) REFERENCES page (id_page),
        CONSTRAINT fk_page_task_id_task FOREIGN KEY (id_task) REFERENCES task (id_task),
        CONSTRAINT uq_page_task UNIQUE (id_page, id_task)
    );

CREATE TABLE
    block (
        id_block INT AUTO_INCREMENT NOT NULL,
        id_page INT NOT NULL,
        CONSTRAINT pk_block PRIMARY KEY (id_block),
        CONSTRAINT fk_block_id_page FOREIGN KEY (id_page) REFERENCES page (id_page)
    );

CREATE TABLE
    user_session (
        id_user_session INT AUTO_INCREMENT NOT NULL,
        id_user INT NOT NULL,
        refresh_token_hash CHAR(64) NOT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        expires_at DATETIME NOT NULL,
        revoked_at DATETIME NULL,
        CONSTRAINT pk_user_session PRIMARY KEY (id_user_session),
        CONSTRAINT fk_user_session_id_user FOREIGN KEY (id_user) REFERENCES `user` (id_user),
        CONSTRAINT uq_user_session_refresh_token_hash UNIQUE (refresh_token_hash)
    );
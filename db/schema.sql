CREATE DATABASE IF NOT EXISTS task_flow_db;

USE task_flow_db

CREATE TABLE user (
    id_user INT AUTO_INCREMENT not null,
    full_name VARCHAR(100) not null,
    email VARCHAR(100) not null,
    password_hash VARCHAR(255) not null,
    job_title VARCHAR(100) null,

    CONSTRAINT pk_user
    primary key (id_user),

    CONSTRAINT uq_user_email
    UNIQUE (email)
);

CREATE TABLE team (
    id_team INT AUTO_INCREMENT not null,
    team_name VARCHAR(100) not null,
    team_description VARCHAR(100) not null,
    created_at DATETIME not null,
    created_by INT not null,

    CONSTRAINT pk_team
    primary key (id_team),

    CONSTRAINT fk_team_created_by
    FOREIGN KEY (created_by) REFERENCES user (id_user)
);

CREATE TABLE area (
    id_area INT AUTO_INCREMENT not null,
    area_name VARCHAR(100) not null,
    area_description VARCHAR(100) not null,
    created_at DATETIME not null,
    created_by INT not null,
    id_team INT not null,

    CONSTRAINT pk_area
    primary key (id_area),

    CONSTRAINT fk_area_created_by
    FOREIGN KEY (created_by) REFERENCES user (id_user),

    CONSTRAINT fk_area_id_team
    FOREIGN KEY (id_team) REFERENCES team (id_team),

    CONSTRAINT uq_area_name_id_team
    UNIQUE (area_name, id_team)
);

CREATE TABLE task (
    id_task INT AUTO_INCREMENT not null,
    task_name VARCHAR(100) not null,
    task_description VARCHAR(255) not null,
    status ENUM('pending', 'in progress', 'completed') not null,
    due_date DATE null,
    created_at DATETIME not null,
    created_by INT not null,
    completed_at DATETIME null,
    completed_by INT null,
    id_area INT not null,

    CONSTRAINT pk_task
    primary key (id_task),

    CONSTRAINT fk_task_created_by
    FOREIGN KEY (created_by) REFERENCES user (id_user),

    CONSTRAINT fk_task_completed_by
    FOREIGN KEY (completed_by) REFERENCES user (id_user),

    CONSTRAINT fk_task_id_area
    FOREIGN KEY (id_area) REFERENCES area (id_area),

    CONSTRAINT uq_task_name_id_area
    UNIQUE (task_name, id_area)
);

CREATE TABLE objective (
    id_objective INT AUTO_INCREMENT not null,
    objective_name VARCHAR(100) not null,
    objective_description VARCHAR(255) not null,
    completed_at DATETIME null,
    completed_by INT null,
    created_at DATETIME not null,
    created_by INT not null,
    id_task INT not null,

    CONSTRAINT pk_objective
    primary key (id_objective),

    CONSTRAINT fk_objective_completed_by
    FOREIGN KEY (completed_by) REFERENCES user (id_user),

    CONSTRAINT fk_objective_created_by
    FOREIGN KEY (created_by) REFERENCES user (id_user),

    CONSTRAINT fk_objective_id_task
    FOREIGN KEY (id_task) REFERENCES task (id_task),

    CONSTRAINT uq_objective_name_id_task
    UNIQUE (objective_name, id_task)
);

CREATE TABLE user_team (
    id_user_team INT AUTO_INCREMENT not null,
    role ENUM('Admin', 'User', 'Viewer') not null,
    id_user INT not null,
    id_team INT not null,

    CONSTRAINT pk_user_team
    primary key (id_user_team),

    CONSTRAINT fk_user_team_id_user
    FOREIGN KEY (id_user) REFERENCES user (id_user),

    CONSTRAINT fk_user_team_id_team
    FOREIGN KEY (id_team) REFERENCES team (id_team),

    CONSTRAINT uq_user_team
    UNIQUE (id_user, id_team)
);

CREATE TABLE user_area (
    id_user_area INT AUTO_INCREMENT not null,
    id_user INT not null,
    id_area INT not null,

    CONSTRAINT pk_user_area
    primary key (id_user_area),

    CONSTRAINT fk_user_area_id_user
    FOREIGN KEY (id_user) REFERENCES user (id_user),

    CONSTRAINT fk_user_area_id_area
    FOREIGN KEY (id_area) REFERENCES area (id_area),

    CONSTRAINT uq_user_area
    UNIQUE (id_user, id_area)
);

CREATE TABLE user_task (
    id_user_task INT AUTO_INCREMENT not null,
    id_user INT not null,
    id_task INT not null,

    CONSTRAINT pk_user_task
    primary key (id_user_task),

    CONSTRAINT fk_user_task_id_user
    FOREIGN KEY (id_user) REFERENCES user (id_user),

    CONSTRAINT fk_user_task_id_task
    FOREIGN KEY (id_task) REFERENCES task (id_task),

    CONSTRAINT uq_user_task
    UNIQUE (id_user, id_task)
);

CREATE TABLE user_objective (
    id_user_objective INT AUTO_INCREMENT not null,
    id_user INT not null,
    id_objective INT not null,

    CONSTRAINT pk_user_objective
    primary key (id_user_objective),

    CONSTRAINT fk_user_objective_id_user
    FOREIGN KEY (id_user) REFERENCES user (id_user),

    CONSTRAINT fk_user_objective_id_objective
    FOREIGN KEY (id_objective) REFERENCES objective (id_objective),

    CONSTRAINT uq_user_objective
    UNIQUE (id_user, id_objective)
);
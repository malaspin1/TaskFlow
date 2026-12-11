# Data Dictionary

![ERD](erd.jpg)

## user

| pk/fk | attribute_name | attribute_type | extra            |
| ----- | -------------- | -------------- | ---------------- |
| PK    | id_user        | int            | not null         |
|       | full_name      | varchar(100)   | not null         |
|       | email          | varchar(100)   | not null, unique |
|       | password_hash  | varchar(255)   | not null         |
|       | job_title      | varchar(100)   | null             |

## team

| pk/fk | attribute_name   | attribute_type | extra    |
| ----- | ---------------- | -------------- | -------- |
| PK    | id_team          | int            | not null |
|       | team_name        | varchar(100)   | not null |
|       | team_description | varchar(100)   | not null |
|       | created_at       | datetime       | not null |
| FK    | created_by       | int            | not null |

## area

| pk/fk  | attribute_name       | attribute_type | extra                      |
| ------ | -------------------- | -------------- | -------------------------- |
| PK     | id_area              | int            | not null                   |
|        | area_name            | varchar(100)   | not null                   |
|        | area_description     | varchar(100)   | not null                   |
|        | created_at           | datetime       | not null                   |
| FK     | created_by           | int            | not null                   |
| FK     | id_team              | int            | not null                   |
| UNIQUE | uq_area_name_id_team | constraint     | unique(area_name, id_team) |

## task

| pk/fk  | attribute_name       | attribute_type                              | extra                      |
| ------ | -------------------- | ------------------------------------------- | -------------------------- |
| PK     | id_task              | int                                         | not null                   |
|        | task_name            | varchar(100)                                | not null                   |
|        | task_description     | varchar(255)                                | not null                   |
|        | status               | enum('pending', 'in progress', 'completed') | not null                   |
|        | due_date             | date                                        | null                       |
|        | created_at           | datetime                                    | not null                   |
| FK     | created_by           | int                                         | not null                   |
|        | completed_at         | datetime                                    | null                       |
| FK     | completed_by         | int                                         | null                       |
| FK     | id_area              | int                                         | not null                   |
| UNIQUE | uq_task_name_id_area | constraint                                  | unique(task_name, id_area) |

## objective

| pk/fk  | attribute_name            | attribute_type | extra                           |
| ------ | ------------------------- | -------------- | ------------------------------- |
| PK     | id_objective              | int            | not null                        |
|        | objective_name            | varchar(100)   | not null                        |
|        | objective_description     | varchar(255)   | not null                        |
|        | completed_at              | datetime       | null                            |
| FK     | completed_by              | int            | null                            |
|        | created_at                | datetime       | not null                        |
| FK     | created_by                | int            | not null                        |
| FK     | id_task                   | int            | not null                        |
| UNIQUE | uq_objective_name_id_task | constraint     | unique(objective_name, id_task) |

## user_team

| pk/fk  | attribute_name | attribute_type                  | extra                    |
| ------ | -------------- | ------------------------------- | ------------------------ |
| PK     | id_user_team   | int                             | not null                 |
|        | role           | enum('Admin', 'User', 'Viewer') | not null                 |
| FK     | id_user        | int                             | not null                 |
| FK     | id_team        | int                             | not null                 |
| UNIQUE | uq_user_team   | constraint                      | unique(id_user, id_team) |

## user_area

| pk/fk  | attribute_name | attribute_type | extra                    |
| ------ | -------------- | -------------- | ------------------------ |
| PK     | id_user_area   | int            | not null                 |
| FK     | id_user        | int            | not null                 |
| FK     | id_area        | int            | not null                 |
| UNIQUE | uq_user_area   | constraint     | unique(id_user, id_area) |

## user_task

| pk/fk  | attribute_name | attribute_type | extra                    |
| ------ | -------------- | -------------- | ------------------------ |
| PK     | id_user_task   | int            | not null                 |
| FK     | id_user        | int            | not null                 |
| FK     | id_task        | int            | not null                 |
| UNIQUE | uq_user_task   | constraint     | unique(id_user, id_task) |

## user_objective

| pk/fk  | attribute_name    | attribute_type | extra                         |
| ------ | ----------------- | -------------- | ----------------------------- |
| PK     | id_user_objective | int            | not null                      |
| FK     | id_user           | int            | not null                      |
| FK     | id_objective      | int            | not null                      |
| UNIQUE | uq_user_objective | constraint     | unique(id_user, id_objective) |
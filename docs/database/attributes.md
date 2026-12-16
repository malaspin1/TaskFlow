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

## appointment

| pk/fk  | attribute_name           | attribute_type | extra                         |
| ------ | ------------------------ | -------------- | ----------------------------- |
| PK     | id_appointment           | int            | not null                      |
| FK     | id_task                  | int            | null                          |
| UNIQUE | uq_appointment_id_task   | constraint     | unique(id_task)               |

## appointment_user

| pk/fk  | attribute_name          | attribute_type | extra                                    |
| ------ | ----------------------- | -------------- | ---------------------------------------- |
| PK     | id_appointment_user     | int            | not null                                 |
| FK     | id_appointment          | int            | not null                                 |
| FK     | id_user                 | int            | not null                                 |
| UNIQUE | uq_appointment_user     | constraint     | unique(id_appointment, id_user)          |

## user_page

| pk/fk  | attribute_name | attribute_type | extra                         |
| ------ | -------------- | -------------- | ----------------------------- |
| PK     | id_user_page   | int            | not null                      |
| FK     | id_user        | int            | not null                      |
| FK     | id_page        | int            | not null                      |
| UNIQUE | uq_user_page   | constraint     | unique(id_user, id_page)      |

## page_task

| pk/fk  | attribute_name | attribute_type | extra                         |
| ------ | -------------- | -------------- | ----------------------------- |
| PK     | id_page_task   | int            | not null                      |
| FK     | id_page        | int            | not null                      |
| FK     | id_task        | int            | not null                      |
| UNIQUE | uq_page_task   | constraint     | unique(id_page, id_task)      |

## page

| pk/fk  | attribute_name | attribute_type | extra    |
| ------ | -------------- | -------------- | -------- |
| PK     | id_page        | int            | not null |
| FK     | id_area        | int            | not null |

## block

| pk/fk  | attribute_name | attribute_type | extra    |
| ------ | -------------- | -------------- | -------- |
| PK     | id_block       | int            | not null |
| FK     | id_page        | int            | not null |

## user_session

| pk/fk  | attribute_name       | attribute_type | extra           |
| ------ | -------------------- | -------------- | --------------- |
| PK     | id_user_session      | int            | not null        |
| FK     | id_user              | int            | not null        |
| UNIQUE | refresh_token_hash   | char(64)       | not null, unique|
|        | created_at           | datetime       | not null        |
|        | expires_at           | datetime       | not null        |
|        | revoked_at           | datetime       | null            |

> Observação: a relação entre `appointment` e `task` foi interpretada como opcional 1:1 no DER; por isso `id_task` é nullable e unique. O DER não especifica os atributos descritivos de `appointment`, `page` e `block` (por exemplo, data/horário, título ou conteúdo), que precisam ser definidos conforme as funções dessas entidades.

****
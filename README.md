# Advanced Task Manager

**Course:** Team Project – IT  
**University:** Vistula University  
**Student ID:** 73476  
**Version:** 1.0.0

## Live Application

- [Task Manager](https://assil-sediri-73476.github.io/vistula-task-manager-extended/)
- [Statistics Page](https://assil-sediri-73476.github.io/vistula-task-manager-extended/statistics.html)
- [Application Information](https://assil-sediri-73476.github.io/vistula-task-manager-extended/info.json)

## Project Overview

Advanced Task Manager is a web application for managing tasks and categories using JavaScript and Supabase REST API.

## Technologies

- HTML5
- CSS3
- JavaScript
- Supabase
- PostgreSQL
- REST API
- Git and GitHub
- GitHub Pages

## Application Features

- Create, display, edit and delete tasks.
- Mark tasks as completed or incomplete.
- Create categories.
- Assign and change task categories.
- Display category names.
- Filter by category and completion status.
- Store data persistently in Supabase.
- View task statistics.

## Database Structure

### categories

| Column | Type | Description |
|---|---|---|
| id | BIGINT | Primary key |
| name | TEXT | Required category name |

### extended_73476_tasks

| Column | Type | Description |
|---|---|---|
| id | BIGINT | Primary key |
| title | TEXT | Task title |
| description | TEXT | Optional description |
| completed | BOOLEAN | Default false |
| category_id | BIGINT | Foreign key |
| created_at | TIMESTAMP | Creation time |

## Database Relationship

The database uses a one-to-many relationship between categories and tasks.

Each task belongs to one category, while each category can contain multiple tasks.

The extended_73476_tasks table is used instead of tasks to preserve the database of the previous assignment.

## REST API Examples

All requests use the Supabase /rest/v1/ base path.

| Method | Endpoint | Description |
|---|---|---|
| GET | /categories?select=* | Get categories |
| POST | /categories | Create category |
| GET | /extended_73476_tasks?select=*,categories(name) | Get tasks with categories |
| GET | /extended_73476_tasks?category_id=eq.1 | Filter by category |
| GET | /extended_73476_tasks?completed=eq.false | Filter incomplete tasks |
| POST | /extended_73476_tasks | Create task |
| PATCH | /extended_73476_tasks?id=eq.1 | Update task |
| DELETE | /extended_73476_tasks?id=eq.1 | Delete task |

Replace example IDs with existing database records.

### Create Category

JSON request body:

    {
      "name": "University"
    }

### Create Task

JSON request body:

    {
      "title": "Complete university project",
      "description": "Team Project assignment",
      "completed": false,
      "category_id": 1
    }

### Update Task

JSON request body:

    {
      "completed": true,
      "category_id": 2
    }

## Statistics Page

Contributor Student ID: 73180

The statistics page is intended to display:

- Total tasks
- Completed tasks
- Incomplete tasks
- Completion percentage
- Tasks per category
- Refresh Statistics button

Statistics must be calculated dynamically from Supabase data.

## Team Collaboration

### Partner's Contribution

Student ID: 73180

- [Statistics Page Pull Request](https://github.com/Assil-sediri-73476/vistula-task-manager-extended/pull/1)
- [Statistics Filename Correction](https://github.com/Assil-sediri-73476/vistula-task-manager-extended/pull/2)

### My Contribution

Student ID: 73476

- [Contribution to Partner's Repository](https://github.com/MOHAMEDAYAD-73180/vistula-task-manager-extended/pull/1)

## Running Locally

1. Clone or download the repository.
2. Configure config.json with the Supabase URL and public publishable key.
3. Start a local HTTP server:

       python3 -m http.server 8000

4. Open http://localhost:8000.

## Security

The application uses a public Supabase API key. Row Level Security policies control database access.

Secret API keys, service role keys and database passwords must never be published.

The database is intended for non-sensitive demonstration data only.

## Database Setup

The database.sql file documents the database structure and setup.

The demonstration database already exists. Do not execute the setup script again against an existing database without reviewing it.

## Testing Checklist

- Task creation, modification and deletion
- Task completion status
- Category creation and assignment
- Category and status filtering
- Data persistence after page refresh
- Dynamic statistics
- Refresh Statistics button
- Public info.json resource
- GitHub Pages deployment

## Deployment

The application is hosted using GitHub Pages from the main branch.

No separate backend server is required.

# Advanced Task Manager
Student ID: 73476

Expected deployment (verify after publishing): https://assil-sediri-73476.github.io/vistula-task-manager-extended/

## Setup
Insert only the Supabase publishable key in config.json. The existing demonstration tables are already created; database.sql is a reference setup for a fresh database, not an instruction to rerun it on the current project. Serve with `python3 -m http.server 8000` and open http://localhost:8000. Publish the repository root using GitHub Pages.

## Database
`categories` has a BIGINT identity primary key and required name. `extended_73476_tasks` has a BIGINT identity primary key, title, optional description, completed flag, category_id foreign key and created_at timestamp. Each task belongs to one category; a category can have many tasks. The extended name avoids altering the previous assignment's `tasks` table. Confirm this endpoint naming variation with the instructor. RLS must be verified in the existing project. Public write policies are appropriate only for disposable non-sensitive shared demonstration data.

## REST API
Requests use `/rest/v1/` and the public `apikey` header. Examples (replace IDs with existing records):
- GET `categories?select=*`
- POST `categories` with `{"name":"Study"}`
- GET `extended_73476_tasks?select=*,categories(name)`
- GET `extended_73476_tasks?category_id=eq.1&completed=eq.false`
- POST `extended_73476_tasks` with `{"title":"Study","category_id":1,"completed":false}`
- PATCH `extended_73476_tasks?id=eq.1` with `{"completed":true,"category_id":2}`
- DELETE `extended_73476_tasks?id=eq.1`

## Team collaboration
Pending: partner implements statistics.html with dynamic totals, completion percentage, category counts, contributor student ID and Refresh Statistics button. The main page links to this future page. Add both actual merged PR links here after review and merge. Do not submit until complete.

## Verification
This is a reconstructed version, not a recovery of the original Codex files. Live API and browser tests are pending configuration. Test create, read, edit, complete, delete, category creation and reassignment, combined filters, reload persistence, invalid records, and deployed info.json. Use only disposable test records. Do not claim prior tests apply to this reconstruction.

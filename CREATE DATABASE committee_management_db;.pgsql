CREATE DATABASE committee_management_db;

select current_user;
SELECT datname
FROM pg_database
ORDER BY datname;
ALTER USER cms_user WITH PASSWORD 'cms@123';
GRANT ALL PRIVILEGES ON DATABASE committee_management_db TO cms_user;
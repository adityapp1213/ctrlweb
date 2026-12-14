CREATE SCHEMA IF NOT EXISTS atom_private;
CREATE TABLE IF NOT EXISTS atom_private.waitlist (
  email text PRIMARY KEY CHECK (email = lower(trim(email)) AND length(email) BETWEEN 3 AND 254),
  joined_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON atom_private.waitlist FROM PUBLIC;

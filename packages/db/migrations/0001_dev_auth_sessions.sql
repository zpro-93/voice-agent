DO $$
BEGIN
  CREATE TYPE staff_role AS ENUM ('owner', 'manager', 'staff', 'platform_support');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$
BEGIN
  CREATE TYPE tenant_action_type AS ENUM (
    'session.current_restaurant_selected',
    'authorization.missing_session',
    'authorization.wrong_tenant',
    'authorization.insufficient_role'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS staff_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  name text NOT NULL,
  email text,
  phone_number text,
  role staff_role NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE SET NULL,
  actor_staff_member_id uuid REFERENCES staff_members(id) ON DELETE SET NULL,
  actor_roles jsonb NOT NULL DEFAULT '[]'::jsonb,
  action tenant_action_type NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS staff_members_restaurant_idx ON staff_members(restaurant_id);
CREATE INDEX IF NOT EXISTS staff_members_email_idx ON staff_members(email);
CREATE INDEX IF NOT EXISTS audit_logs_restaurant_idx ON audit_logs(restaurant_id);
CREATE INDEX IF NOT EXISTS audit_logs_actor_idx ON audit_logs(actor_staff_member_id);

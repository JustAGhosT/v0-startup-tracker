-- Create shared_searches table
CREATE TABLE IF NOT EXISTS shared_searches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  query TEXT NOT NULL,
  provider TEXT NOT NULL,
  filters JSONB,
  results JSONB NOT NULL,
  name TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_shared_searches_team_id ON shared_searches(team_id);
CREATE INDEX IF NOT EXISTS idx_shared_searches_user_id ON shared_searches(user_id);
CREATE INDEX IF NOT EXISTS idx_shared_searches_created_at ON shared_searches(created_at);

-- Add RLS policies
ALTER TABLE shared_searches ENABLE ROW LEVEL SECURITY;

-- Policy for team members to view shared searches
CREATE POLICY shared_searches_team_select ON shared_searches
  FOR SELECT
  USING (
    team_id IN (
      SELECT team_id FROM team_members WHERE user_id = auth.uid()
    )
  );

-- Policy for users to insert their own shared searches
CREATE POLICY shared_searches_insert ON shared_searches
  FOR INSERT
  WITH CHECK (
    auth.uid() = user_id AND
    team_id IN (
      SELECT team_id FROM team_members WHERE user_id = auth.uid()
    )
  );

-- Policy for users to update their own shared searches
CREATE POLICY shared_searches_update ON shared_searches
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy for users to delete their own shared searches
CREATE POLICY shared_searches_delete ON shared_searches
  FOR DELETE
  USING (auth.uid() = user_id);

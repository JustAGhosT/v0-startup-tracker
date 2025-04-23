export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      teams: {
        Row: {
          id: string
          name: string
          description: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      team_members: {
        Row: {
          id: string
          team_id: string
          user_id: string
          role: string
          created_at: string
        }
        Insert: {
          id?: string
          team_id: string
          user_id: string
          role: string
          created_at?: string
        }
        Update: {
          id?: string
          team_id?: string
          user_id?: string
          role?: string
          created_at?: string
        }
      }
      programs: {
        Row: {
          id: string
          team_id: string
          name: string
          provider: string
          description: string | null
          category: string
          benefits: string | null
          application_url: string | null
          deadline: string | null
          status: string
          notes: string | null
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          team_id: string
          name: string
          provider: string
          description?: string | null
          category: string
          benefits?: string | null
          application_url?: string | null
          deadline?: string | null
          status: string
          notes?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          team_id?: string
          name?: string
          provider?: string
          description?: string | null
          category?: string
          benefits?: string | null
          application_url?: string | null
          deadline?: string | null
          status?: string
          notes?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      program_activities: {
        Row: {
          id: string
          program_id: string
          user_id: string | null
          action: string
          details: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          program_id: string
          user_id?: string | null
          action: string
          details?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          program_id?: string
          user_id?: string | null
          action?: string
          details?: Json | null
          created_at?: string
        }
      }
    }
  }
}

export type ProgramCategory = "CLOUD_CREDITS" | "ACCELERATOR" | "INCUBATOR" | "GRANT" | "VENTURE"
export type ProgramStatus = "NOT_STARTED" | "IN_PROGRESS" | "SUBMITTED" | "ACCEPTED" | "REJECTED"
export type TeamRole = "owner" | "admin" | "member"

export type Profile = Database["public"]["Tables"]["profiles"]["Row"]
export type Team = Database["public"]["Tables"]["teams"]["Row"]
export type TeamMember = Database["public"]["Tables"]["team_members"]["Row"]
export type Program = Database["public"]["Tables"]["programs"]["Row"]
export type ProgramActivity = Database["public"]["Tables"]["program_activities"]["Row"]

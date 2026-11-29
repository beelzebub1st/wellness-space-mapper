export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      investor_access_log: {
        Row: {
          email: string
          id: string
          name: string
          signed_in_at: string
        }
        Insert: {
          email: string
          id?: string
          name: string
          signed_in_at?: string
        }
        Update: {
          email?: string
          id?: string
          name?: string
          signed_in_at?: string
        }
        Relationships: []
      }
      investor_accounts: {
        Row: {
          active: boolean
          company: string
          created_at: string
          email: string
          id: string
          investor_type: string
          job_title: string
          last_sign_in_at: string | null
          name: string
          password_hash: string
          phone: string
          preferred_contact: string
        }
        Insert: {
          active?: boolean
          company?: string
          created_at?: string
          email: string
          id?: string
          investor_type?: string
          job_title?: string
          last_sign_in_at?: string | null
          name: string
          password_hash: string
          phone?: string
          preferred_contact?: string
        }
        Update: {
          active?: boolean
          company?: string
          created_at?: string
          email?: string
          id?: string
          investor_type?: string
          job_title?: string
          last_sign_in_at?: string | null
          name?: string
          password_hash?: string
          phone?: string
          preferred_contact?: string
        }
        Relationships: []
      }
      investor_activity: {
        Row: {
          account_id: string
          action: string
          created_at: string
          detail: string
          id: string
        }
        Insert: {
          account_id: string
          action: string
          created_at?: string
          detail?: string
          id?: string
        }
        Update: {
          account_id?: string
          action?: string
          created_at?: string
          detail?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "investor_activity_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "investor_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      investor_documents: {
        Row: {
          created_at: string
          description: string
          file_name: string
          id: string
          path: string
          size_bytes: number
          title: string
        }
        Insert: {
          created_at?: string
          description?: string
          file_name: string
          id?: string
          path: string
          size_bytes?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          file_name?: string
          id?: string
          path?: string
          size_bytes?: number
          title?: string
        }
        Relationships: []
      }
      investor_funding: {
        Row: {
          goal: number
          id: number
          investor_count: number
          raised: number
          updated_at: string
        }
        Insert: {
          goal?: number
          id?: number
          investor_count?: number
          raised?: number
          updated_at?: string
        }
        Update: {
          goal?: number
          id?: number
          investor_count?: number
          raised?: number
          updated_at?: string
        }
        Relationships: []
      }
      investor_meetings: {
        Row: {
          account_id: string
          admin_note: string
          alternate_at: string | null
          created_at: string
          format: string
          id: string
          preferred_at: string
          status: string
          topic: string
        }
        Insert: {
          account_id: string
          admin_note?: string
          alternate_at?: string | null
          created_at?: string
          format?: string
          id?: string
          preferred_at: string
          status?: string
          topic: string
        }
        Update: {
          account_id?: string
          admin_note?: string
          alternate_at?: string | null
          created_at?: string
          format?: string
          id?: string
          preferred_at?: string
          status?: string
          topic?: string
        }
        Relationships: [
          {
            foreignKeyName: "investor_meetings_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "investor_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      investor_messages: {
        Row: {
          account_id: string | null
          created_at: string
          direction: string
          email: string
          id: string
          message: string
          name: string
          read_at: string | null
          subject: string
        }
        Insert: {
          account_id?: string | null
          created_at?: string
          direction?: string
          email: string
          id?: string
          message: string
          name: string
          read_at?: string | null
          subject: string
        }
        Update: {
          account_id?: string | null
          created_at?: string
          direction?: string
          email?: string
          id?: string
          message?: string
          name?: string
          read_at?: string | null
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "investor_messages_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "investor_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      investor_questions: {
        Row: {
          account_id: string
          answer: string
          created_at: string
          id: string
          question: string
        }
        Insert: {
          account_id: string
          answer: string
          created_at?: string
          id?: string
          question: string
        }
        Update: {
          account_id?: string
          answer?: string
          created_at?: string
          id?: string
          question?: string
        }
        Relationships: [
          {
            foreignKeyName: "investor_questions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "investor_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      investor_uploads: {
        Row: {
          account_id: string
          created_at: string
          file_name: string
          id: string
          note: string
          path: string
          size_bytes: number
          title: string
        }
        Insert: {
          account_id: string
          created_at?: string
          file_name: string
          id?: string
          note?: string
          path: string
          size_bytes?: number
          title: string
        }
        Update: {
          account_id?: string
          created_at?: string
          file_name?: string
          id?: string
          note?: string
          path?: string
          size_bytes?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "investor_uploads_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "investor_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      site_visitor_log: {
        Row: {
          created_at: string
          device: string
          event: string
          id: string
          path: string
          visitor_id: string
        }
        Insert: {
          created_at?: string
          device?: string
          event: string
          id?: string
          path?: string
          visitor_id: string
        }
        Update: {
          created_at?: string
          device?: string
          event?: string
          id?: string
          path?: string
          visitor_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

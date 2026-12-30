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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      admin_allowlist: {
        Row: {
          created_at: string
          email: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
        }
        Update: {
          created_at?: string
          email?: string
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          admin_email: string | null
          created_at: string
          detail: string | null
          id: string
          record_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_email?: string | null
          created_at?: string
          detail?: string | null
          id?: string
          record_id?: string | null
        }
        Update: {
          action?: string
          admin_email?: string | null
          created_at?: string
          detail?: string | null
          id?: string
          record_id?: string | null
        }
        Relationships: []
      }
      coupons: {
        Row: {
          code: string
          created_at: string
          discount_type: string
          discount_value: number
          expires_at: string | null
          id: string
          is_active: boolean
          min_order_total: number
          times_used: number
          usage_limit: number | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          discount_type?: string
          discount_value?: number
          expires_at?: string | null
          id?: string
          is_active?: boolean
          min_order_total?: number
          times_used?: number
          usage_limit?: number | null
        }
        Update: {
          code?: string
          created_at?: string
          discount_type?: string
          discount_value?: number
          expires_at?: string | null
          id?: string
          is_active?: boolean
          min_order_total?: number
          times_used?: number
          usage_limit?: number | null
        }
        Relationships: []
      }
      custom_orders: {
        Row: {
          admin_note: string | null
          colour: string | null
          created_at: string
          customer_email: string | null
          customer_name: string
          customer_phone: string
          details: string
          id: string
          quantity: number
          quoted_price: number | null
          reference_image_url: string | null
          size: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          colour?: string | null
          created_at?: string
          customer_email?: string | null
          customer_name: string
          customer_phone: string
          details: string
          id?: string
          quantity?: number
          quoted_price?: number | null
          reference_image_url?: string | null
          size?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_note?: string | null
          colour?: string | null
          created_at?: string
          customer_email?: string | null
          customer_name?: string
          customer_phone?: string
          details?: string
          id?: string
          quantity?: number
          quoted_price?: number | null
          reference_image_url?: string | null
          size?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          city: string | null
          created_at: string
          created_by_admin: boolean
          customer_email: string | null
          customer_name: string
          customer_phone: string
          id: string
          items: NonNullable<Json>
          order_number: string
          paid_at: string | null
          payment_channel: string | null
          payment_method: string
          payment_reference: string | null
          payment_status: string
          shipping_address: string | null
          state: string | null
          status: string
          total: number
          tracking_note: string | null
          tracking_number: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          created_at?: string
          created_by_admin?: boolean
          customer_email?: string | null
          customer_name: string
          customer_phone: string
          id?: string
          items?: NonNullable<Json>
          order_number?: string
          paid_at?: string | null
          payment_channel?: string | null
          payment_method?: string
          payment_reference?: string | null
          payment_status?: string
          shipping_address?: string | null
          state?: string | null
          status?: string
          total?: number
          tracking_note?: string | null
          tracking_number?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          city?: string | null
          created_at?: string
          created_by_admin?: boolean
          customer_email?: string | null
          customer_name?: string
          customer_phone?: string
          id?: string
          items?: NonNullable<Json>
          order_number?: string
          paid_at?: string | null
          payment_channel?: string | null
          payment_method?: string
          payment_reference?: string | null
          payment_status?: string
          shipping_address?: string | null
          state?: string | null
          status?: string
          total?: number
          tracking_note?: string | null
          tracking_number?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      products: {
        Row: {
          category: string
          colors: string[]
          compare_at_price: number | null
          created_at: string
          description: string | null
          featured: boolean
          id: string
          image_url: string | null
          is_active: boolean
          low_stock_threshold: number
          name: string
          price: number
          sizes: string[]
          sort_order: number
          stock_quantity: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          colors?: string[]
          compare_at_price?: number | null
          created_at?: string
          description?: string | null
          featured?: boolean
          id?: string
          image_url?: string | null
          is_active?: boolean
          low_stock_threshold?: number
          name: string
          price?: number
          sizes?: string[]
          sort_order?: number
          stock_quantity?: number
          updated_at?: string
        }
        Update: {
          category?: string
          colors?: string[]
          compare_at_price?: number | null
          created_at?: string
          description?: string | null
          featured?: boolean
          id?: string
          image_url?: string | null
          is_active?: boolean
          low_stock_threshold?: number
          name?: string
          price?: number
          sizes?: string[]
          sort_order?: number
          stock_quantity?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          comment: string | null
          created_at: string
          customer_name: string
          id: string
          is_approved: boolean
          product_id: string | null
          rating: number
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          customer_name: string
          id?: string
          is_approved?: boolean
          product_id?: string | null
          rating: number
        }
        Update: {
          comment?: string | null
          created_at?: string
          customer_name?: string
          id?: string
          is_approved?: boolean
          product_id?: string | null
          rating?: number
        }
        Relationships: [
          {
            foreignKeyName: "reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value?: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      support_conversations: {
        Row: {
          access_token: string
          ai_assisted: boolean
          assigned_to: string | null
          created_at: string
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          first_response_at: string | null
          id: string
          is_demo: boolean
          last_message_at: string
          priority: string
          resolved_at: string | null
          status: string
          subject: string | null
          tags: string[]
        }
        ComputedFields: never
        Insert: {
          access_token?: string
          ai_assisted?: boolean
          assigned_to?: string | null
          created_at?: string
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          first_response_at?: string | null
          id?: string
          is_demo?: boolean
          last_message_at?: string
          priority?: string
          resolved_at?: string | null
          status?: string
          subject?: string | null
          tags?: string[]
        }
        Update: {
          access_token?: string
          ai_assisted?: boolean
          assigned_to?: string | null
          created_at?: string
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          first_response_at?: string | null
          id?: string
          is_demo?: boolean
          last_message_at?: string
          priority?: string
          resolved_at?: string | null
          status?: string
          subject?: string | null
          tags?: string[]
        }
        Relationships: []
      }
      support_kb_articles: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          is_published: boolean
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          content: string
          created_at?: string
          id?: string
          is_published?: boolean
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          is_published?: boolean
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      support_messages: {
        Row: {
          ai_drafted: boolean
          author: string | null
          content: string
          conversation_id: string
          created_at: string
          id: string
          sender: string
        }
        ComputedFields: never
        Insert: {
          ai_drafted?: boolean
          author?: string | null
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          sender: string
        }
        Update: {
          ai_drafted?: boolean
          author?: string | null
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          sender?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "support_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      support_notes: {
        Row: {
          author: string
          content: string
          conversation_id: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          author: string
          content: string
          conversation_id: string
          created_at?: string
          id?: string
        }
        Update: {
          author?: string
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_notes_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "support_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      list_admin_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          full_name: string
          is_registered: boolean
          last_login: string
        }[]
      }
      support_analytics_summary: {
        Args: Record<PropertyKey, never>
        Returns: {
          ai_assisted_resolutions: number
          avg_first_response_min: number
          escalated: number
          open: number
          resolution_rate: number
          resolved: number
          total: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const

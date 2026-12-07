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
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      barang: {
        Row: {
          id: string
          nama: string
          posko_id: string
          satuan: string
          stok_minimum: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          nama: string
          posko_id: string
          satuan: string
          stok_minimum?: number
        }
        Update: {
          id?: string
          nama?: string
          posko_id?: string
          satuan?: string
          stok_minimum?: number
        }
        Relationships: [
          {
            foreignKeyName: "barang_posko_id_fkey"
            columns: ["posko_id"]
            isOneToOne: false
            referencedRelation: "posko"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "barang_posko_id_fkey"
            columns: ["posko_id"]
            isOneToOne: false
            referencedRelation: "posko_publik"
            referencedColumns: ["id"]
          },
        ]
      }
      donasi: {
        Row: {
          dibuat: string
          donatur_id: string
          estimasi_kirim: string | null
          id: string
          jumlah: number
          kebutuhan_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          dibuat?: string
          donatur_id: string
          estimasi_kirim?: string | null
          id?: string
          jumlah: number
          kebutuhan_id: string
          status?: string
        }
        Update: {
          dibuat?: string
          donatur_id?: string
          estimasi_kirim?: string | null
          id?: string
          jumlah?: number
          kebutuhan_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "donasi_donatur_id_fkey"
            columns: ["donatur_id"]
            isOneToOne: false
            referencedRelation: "profil"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "donasi_kebutuhan_id_fkey"
            columns: ["kebutuhan_id"]
            isOneToOne: false
            referencedRelation: "kebutuhan"
            referencedColumns: ["id"]
          },
        ]
      }
      kebutuhan: {
        Row: {
          id: string
          jumlah_dibutuhkan: number
          jumlah_terpenuhi: number
          nama_barang: string
          posko_id: string
          satuan: string
          urgensi: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          jumlah_dibutuhkan: number
          jumlah_terpenuhi?: number
          nama_barang: string
          posko_id: string
          satuan: string
          urgensi?: string
        }
        Update: {
          id?: string
          jumlah_dibutuhkan?: number
          jumlah_terpenuhi?: number
          nama_barang?: string
          posko_id?: string
          satuan?: string
          urgensi?: string
        }
        Relationships: [
          {
            foreignKeyName: "kebutuhan_posko_id_fkey"
            columns: ["posko_id"]
            isOneToOne: false
            referencedRelation: "posko"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kebutuhan_posko_id_fkey"
            columns: ["posko_id"]
            isOneToOne: false
            referencedRelation: "posko_publik"
            referencedColumns: ["id"]
          },
        ]
      }
      pengungsi: {
        Row: {
          id: string
          jenis_kelamin: string
          kebutuhan_khusus: string[]
          keluar_pada: string | null
          masuk_pada: string
          nama: string
          posko_id: string
          umur: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          jenis_kelamin: string
          kebutuhan_khusus?: string[]
          keluar_pada?: string | null
          masuk_pada?: string
          nama: string
          posko_id: string
          umur: number
        }
        Update: {
          id?: string
          jenis_kelamin?: string
          kebutuhan_khusus?: string[]
          keluar_pada?: string | null
          masuk_pada?: string
          nama?: string
          posko_id?: string
          umur?: number
        }
        Relationships: [
          {
            foreignKeyName: "pengungsi_posko_id_fkey"
            columns: ["posko_id"]
            isOneToOne: false
            referencedRelation: "posko"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pengungsi_posko_id_fkey"
            columns: ["posko_id"]
            isOneToOne: false
            referencedRelation: "posko_publik"
            referencedColumns: ["id"]
          },
        ]
      }
      posko: {
        Row: {
          alamat: string
          dibuat: string
          id: string
          kapasitas: number
          kontak: string | null
          lat: number
          lng: number
          nama: string
          status: string
        }
        ComputedFields: never
        Insert: {
          alamat: string
          dibuat?: string
          id?: string
          kapasitas: number
          kontak?: string | null
          lat: number
          lng: number
          nama: string
          status?: string
        }
        Update: {
          alamat?: string
          dibuat?: string
          id?: string
          kapasitas?: number
          kontak?: string | null
          lat?: number
          lng?: number
          nama?: string
          status?: string
        }
        Relationships: []
      }
      profil: {
        Row: {
          dibuat: string
          email: string | null
          id: string
          nama: string
          peran: Database["public"]["Enums"]["peran"]
          posko_id: string | null
        }
        ComputedFields: never
        Insert: {
          dibuat?: string
          email?: string | null
          id: string
          nama: string
          peran?: Database["public"]["Enums"]["peran"]
          posko_id?: string | null
        }
        Update: {
          dibuat?: string
          email?: string | null
          id?: string
          nama?: string
          peran?: Database["public"]["Enums"]["peran"]
          posko_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profil_posko_id_fkey"
            columns: ["posko_id"]
            isOneToOne: false
            referencedRelation: "posko"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profil_posko_id_fkey"
            columns: ["posko_id"]
            isOneToOne: false
            referencedRelation: "posko_publik"
            referencedColumns: ["id"]
          },
        ]
      }
      transaksi_stok: {
        Row: {
          barang_id: string
          catatan: string | null
          dibuat: string
          id: string
          jenis: string
          jumlah: number
          oleh: string | null
        }
        ComputedFields: never
        Insert: {
          barang_id: string
          catatan?: string | null
          dibuat?: string
          id?: string
          jenis: string
          jumlah: number
          oleh?: string | null
        }
        Update: {
          barang_id?: string
          catatan?: string | null
          dibuat?: string
          id?: string
          jenis?: string
          jumlah?: number
          oleh?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transaksi_stok_barang_id_fkey"
            columns: ["barang_id"]
            isOneToOne: false
            referencedRelation: "barang"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transaksi_stok_barang_id_fkey"
            columns: ["barang_id"]
            isOneToOne: false
            referencedRelation: "stok_barang"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transaksi_stok_oleh_fkey"
            columns: ["oleh"]
            isOneToOne: false
            referencedRelation: "profil"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      posko_publik: {
        Row: {
          alamat: string | null
          dibuat: string | null
          id: string | null
          kapasitas: number | null
          kontak: string | null
          lat: number | null
          lng: number | null
          nama: string | null
          status: string | null
          terisi: number | null
        }
        ComputedFields: never
        Insert: {
          alamat?: string | null
          dibuat?: string | null
          id?: string | null
          kapasitas?: number | null
          kontak?: string | null
          lat?: number | null
          lng?: number | null
          nama?: string | null
          status?: string | null
          terisi?: never
        }
        Update: {
          alamat?: string | null
          dibuat?: string | null
          id?: string | null
          kapasitas?: number | null
          kontak?: string | null
          lat?: number | null
          lng?: number | null
          nama?: string | null
          status?: string | null
          terisi?: never
        }
        Relationships: []
      }
      stok_barang: {
        Row: {
          id: string | null
          nama: string | null
          posko_id: string | null
          satuan: string | null
          stok: number | null
          stok_minimum: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "barang_posko_id_fkey"
            columns: ["posko_id"]
            isOneToOne: false
            referencedRelation: "posko"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "barang_posko_id_fkey"
            columns: ["posko_id"]
            isOneToOne: false
            referencedRelation: "posko_publik"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      bisa_kelola: { Args: { p: string }; Returns: boolean }
      cari_pengungsi: {
        Args: { kata: string }
        Returns: {
          aktif: boolean
          nama: string
          posko_id: string
          posko_nama: string
        }[]
      }
      konfirmasi_donasi: { Args: { p_id: string }; Returns: undefined }
      peran_saya: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["peran"]
      }
    }
    Enums: {
      peran: "admin" | "petugas" | "donatur"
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
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      peran: ["admin", "petugas", "donatur"],
    },
  },
} as const

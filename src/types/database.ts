/**
 * Database type definitions matching the PostgreSQL schema in Supabase.
 * Generated from supabase/migrations/20261130000001_initial_schema.sql
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      venues: {
        Row: {
          id: string;
          name: string;
          address: string;
          city: string;
          maps_link: string | null;
          contact_person: string | null;
          contact_phone: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          address: string;
          city: string;
          maps_link?: string | null;
          contact_person?: string | null;
          contact_phone?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          address?: string;
          city?: string;
          maps_link?: string | null;
          contact_person?: string | null;
          contact_phone?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      experiences: {
        Row: {
          id: string;
          category_id: string;
          title: string;
          slug: string;
          short_description: string;
          description: string;
          poster_url: string | null;
          gallery_urls: Json;
          inclusions: Json;
          age_guidelines: string;
          faqs: Json;
          cancellation_policy: string;
          seo_title: string;
          seo_description: string;
          status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category_id: string;
          title: string;
          slug: string;
          short_description: string;
          description: string;
          poster_url?: string | null;
          gallery_urls?: Json;
          inclusions?: Json;
          age_guidelines?: string;
          faqs?: Json;
          cancellation_policy?: string;
          seo_title?: string;
          seo_description?: string;
          status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          category_id?: string;
          title?: string;
          slug?: string;
          short_description?: string;
          description?: string;
          poster_url?: string | null;
          gallery_urls?: Json;
          inclusions?: Json;
          age_guidelines?: string;
          faqs?: Json;
          cancellation_policy?: string;
          seo_title?: string;
          seo_description?: string;
          status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
          created_at?: string;
          updated_at?: string;
        };
      };
      sessions: {
        Row: {
          id: string;
          experience_id: string;
          venue_id: string;
          session_date: string;
          start_time: string;
          end_time: string;
          price_in_paise: number;
          max_participants: number;
          confirmed_seats: number;
          reserved_seats: number;
          max_seats_per_booking: number;
          booking_opens_at: string | null;
          booking_closes_at: string | null;
          status:
            | "DRAFT"
            | "PUBLISHED"
            | "BOOKING_OPEN"
            | "BOOKING_CLOSED"
            | "SOLD_OUT"
            | "CANCELLED"
            | "COMPLETED";
          internal_notes: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          experience_id: string;
          venue_id: string;
          session_date: string;
          start_time: string;
          end_time: string;
          price_in_paise: number;
          max_participants: number;
          confirmed_seats?: number;
          reserved_seats?: number;
          max_seats_per_booking?: number;
          booking_opens_at?: string | null;
          booking_closes_at?: string | null;
          status?:
            | "DRAFT"
            | "PUBLISHED"
            | "BOOKING_OPEN"
            | "BOOKING_CLOSED"
            | "SOLD_OUT"
            | "CANCELLED"
            | "COMPLETED";
          internal_notes?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          experience_id?: string;
          venue_id?: string;
          session_date?: string;
          start_time?: string;
          end_time?: string;
          price_in_paise?: number;
          max_participants?: number;
          confirmed_seats?: number;
          reserved_seats?: number;
          max_seats_per_booking?: number;
          booking_opens_at?: string | null;
          booking_closes_at?: string | null;
          status?:
            | "DRAFT"
            | "PUBLISHED"
            | "BOOKING_OPEN"
            | "BOOKING_CLOSED"
            | "SOLD_OUT"
            | "CANCELLED"
            | "COMPLETED";
          internal_notes?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          booking_ref: string;
          access_token: string;
          session_id: string;
          customer_name: string;
          customer_phone: string;
          customer_email: string;
          quantity: number;
          unit_price_in_paise: number;
          total_amount_in_paise: number;
          special_requirements: string;
          marketing_consent: boolean;
          status:
            | "PENDING_PAYMENT"
            | "CONFIRMED"
            | "EXPIRED"
            | "CANCELLED"
            | "COMPLETED"
            | "REVIEW_REQUIRED";
          reservation_expires_at: string | null;
          confirmed_at: string | null;
          cancelled_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          booking_ref: string;
          access_token: string;
          session_id: string;
          customer_name: string;
          customer_phone: string;
          customer_email: string;
          quantity: number;
          unit_price_in_paise: number;
          total_amount_in_paise: number;
          special_requirements?: string;
          marketing_consent?: boolean;
          status?:
            | "PENDING_PAYMENT"
            | "CONFIRMED"
            | "EXPIRED"
            | "CANCELLED"
            | "COMPLETED"
            | "REVIEW_REQUIRED";
          reservation_expires_at?: string | null;
          confirmed_at?: string | null;
          cancelled_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          booking_ref?: string;
          access_token?: string;
          session_id?: string;
          customer_name?: string;
          customer_phone?: string;
          customer_email?: string;
          quantity?: number;
          unit_price_in_paise?: number;
          total_amount_in_paise?: number;
          special_requirements?: string;
          marketing_consent?: boolean;
          status?:
            | "PENDING_PAYMENT"
            | "CONFIRMED"
            | "EXPIRED"
            | "CANCELLED"
            | "COMPLETED"
            | "REVIEW_REQUIRED";
          reservation_expires_at?: string | null;
          confirmed_at?: string | null;
          cancelled_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      payment_orders: {
        Row: {
          id: string;
          booking_id: string;
          razorpay_order_id: string;
          amount_in_paise: number;
          currency: string;
          status: "CREATED" | "ATTEMPTED" | "PAID";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          booking_id: string;
          razorpay_order_id: string;
          amount_in_paise: number;
          currency?: string;
          status?: "CREATED" | "ATTEMPTED" | "PAID";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          booking_id?: string;
          razorpay_order_id?: string;
          amount_in_paise?: number;
          currency?: string;
          status?: "CREATED" | "ATTEMPTED" | "PAID";
          created_at?: string;
          updated_at?: string;
        };
      };
      payments: {
        Row: {
          id: string;
          booking_id: string;
          payment_order_id: string | null;
          razorpay_payment_id: string | null;
          razorpay_order_id: string | null;
          amount_in_paise: number;
          currency: string;
          status:
            | "CREATED"
            | "AUTHORIZED"
            | "CAPTURED"
            | "FAILED"
            | "REFUND_INITIATED"
            | "REFUNDED"
            | "PARTIALLY_REFUNDED";
          method: string | null;
          bank: string | null;
          wallet: string | null;
          vpa: string | null;
          error_code: string | null;
          error_description: string | null;
          captured_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          booking_id: string;
          payment_order_id?: string | null;
          razorpay_payment_id?: string | null;
          razorpay_order_id?: string | null;
          amount_in_paise: number;
          currency?: string;
          status?:
            | "CREATED"
            | "AUTHORIZED"
            | "CAPTURED"
            | "FAILED"
            | "REFUND_INITIATED"
            | "REFUNDED"
            | "PARTIALLY_REFUNDED";
          method?: string | null;
          bank?: string | null;
          wallet?: string | null;
          vpa?: string | null;
          error_code?: string | null;
          error_description?: string | null;
          captured_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          booking_id?: string;
          payment_order_id?: string | null;
          razorpay_payment_id?: string | null;
          razorpay_order_id?: string | null;
          amount_in_paise?: number;
          currency?: string;
          status?:
            | "CREATED"
            | "AUTHORIZED"
            | "CAPTURED"
            | "FAILED"
            | "REFUND_INITIATED"
            | "REFUNDED"
            | "PARTIALLY_REFUNDED";
          method?: string | null;
          bank?: string | null;
          wallet?: string | null;
          vpa?: string | null;
          error_code?: string | null;
          error_description?: string | null;
          captured_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      refunds: {
        Row: {
          id: string;
          payment_id: string;
          booking_id: string;
          razorpay_refund_id: string | null;
          amount_in_paise: number;
          reason: string;
          status: "REQUESTED" | "PROCESSING" | "PROCESSED" | "FAILED" | "UNKNOWN";
          initiated_by: string | null;
          processed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          payment_id: string;
          booking_id: string;
          razorpay_refund_id?: string | null;
          amount_in_paise: number;
          reason: string;
          status?: "REQUESTED" | "PROCESSING" | "PROCESSED" | "FAILED" | "UNKNOWN";
          initiated_by?: string | null;
          processed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          payment_id?: string;
          booking_id?: string;
          razorpay_refund_id?: string | null;
          amount_in_paise?: number;
          reason?: string;
          status?: "REQUESTED" | "PROCESSING" | "PROCESSED" | "FAILED" | "UNKNOWN";
          initiated_by?: string | null;
          processed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      admin_profiles: {
        Row: {
          id: string;
          display_name: string;
          role: "SUPER_ADMIN" | "ADMIN" | "VIEWER";
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          role?: "SUPER_ADMIN" | "ADMIN" | "VIEWER";
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string;
          role?: "SUPER_ADMIN" | "ADMIN" | "VIEWER";
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      private_enquiries: {
        Row: {
          id: string;
          name: string;
          phone: string;
          email: string;
          event_type: string;
          city: string;
          preferred_date: string | null;
          estimated_participants: number | null;
          additional_requirements: string;
          status: "NEW" | "CONTACTED" | "CONFIRMED" | "DECLINED";
          internal_notes: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          phone: string;
          email: string;
          event_type: string;
          city: string;
          preferred_date?: string | null;
          estimated_participants?: number | null;
          additional_requirements?: string;
          status?: "NEW" | "CONTACTED" | "CONFIRMED" | "DECLINED";
          internal_notes?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          phone?: string;
          email?: string;
          event_type?: string;
          city?: string;
          preferred_date?: string | null;
          estimated_participants?: number | null;
          additional_requirements?: string;
          status?: "NEW" | "CONTACTED" | "CONFIRMED" | "DECLINED";
          internal_notes?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      check_ins: {
        Row: {
          id: string;
          booking_id: string;
          checked_in_count: number;
          notes: string;
          checked_in_by: string | null;
          checked_in_at: string;
        };
        Insert: {
          id?: string;
          booking_id: string;
          checked_in_count?: number;
          notes?: string;
          checked_in_by?: string | null;
          checked_in_at?: string;
        };
        Update: {
          id?: string;
          booking_id?: string;
          checked_in_count?: number;
          notes?: string;
          checked_in_by?: string | null;
          checked_in_at?: string;
        };
      };
      webhook_events: {
        Row: {
          id: string;
          event_id: string;
          event_type: string;
          payload: Json;
          processed: boolean;
          processed_at: string | null;
          error: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          event_id: string;
          event_type: string;
          payload: Json;
          processed?: boolean;
          processed_at?: string | null;
          error?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          event_id?: string;
          event_type?: string;
          payload?: Json;
          processed?: boolean;
          processed_at?: string | null;
          error?: string | null;
          created_at?: string;
        };
      };
      audit_logs: {
        Row: {
          id: string;
          actor_id: string | null;
          action: string;
          entity_type: string;
          entity_id: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          actor_id?: string | null;
          action: string;
          entity_type: string;
          entity_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          actor_id?: string | null;
          action?: string;
          entity_type?: string;
          entity_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
      };
      app_settings: {
        Row: {
          id: string;
          key: string;
          value: Json;
          description: string;
          updated_by: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          value: Json;
          description?: string;
          updated_by?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          key?: string;
          value?: Json;
          description?: string;
          updated_by?: string | null;
          updated_at?: string;
        };
      };
    };
    Functions: {
      reserve_seats: {
        Args: {
          p_session_id: string;
          p_quantity: number;
          p_customer_name: string;
          p_customer_phone: string;
          p_customer_email: string;
          p_booking_ref: string;
          p_access_token: string;
          p_special_requirements?: string;
          p_marketing_consent?: boolean;
          p_reservation_duration_minutes?: number;
        };
        Returns: Json;
      };
      confirm_booking_payment: {
        Args: {
          p_booking_id: string;
          p_razorpay_payment_id: string;
          p_razorpay_order_id: string;
          p_amount_in_paise: number;
          p_payment_method?: string;
        };
        Returns: Json;
      };
      release_expired_reservations: {
        Args: Record<string, never>;
        Returns: number;
      };
      cancel_booking: {
        Args: {
          p_booking_id: string;
          p_reason?: string;
        };
        Returns: Json;
      };
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
  };
}

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type QuestionType = "multiple_choice" | "text_input";
export type QuizLevel = "basic" | "intermediate" | "advanced";
export type UserRole = "student" | "teacher";

export interface Database {
  public: {
    Tables: {
      Topics: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          icon: string | null;
          color: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          icon?: string | null;
          color?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          icon?: string | null;
          color?: string | null;
          created_at?: string;
        };
      };
      Quizzes: {
        Row: {
          id: string;
          topic_id: string;
          title: string;
          description: string | null;
          level: QuizLevel;
          created_at: string;
        };
        Insert: {
          id?: string;
          topic_id: string;
          title: string;
          description?: string | null;
          level: QuizLevel;
          created_at?: string;
        };
        Update: {
          id?: string;
          topic_id?: string;
          title?: string;
          description?: string | null;
          level?: QuizLevel;
          created_at?: string;
        };
      };
      Questions: {
        Row: {
          id: string;
          quiz_id: string;
          question_type: QuestionType;
          question_text: string;
          image_url: string | null;
          options: string[] | null;
          correct_answer: string;
          timer: number;
          points: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          quiz_id: string;
          question_type: QuestionType;
          question_text: string;
          image_url?: string | null;
          options?: string[] | null;
          correct_answer: string;
          timer?: number;
          points?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          quiz_id?: string;
          question_type?: QuestionType;
          question_text?: string;
          image_url?: string | null;
          options?: string[] | null;
          correct_answer?: string;
          timer?: number;
          points?: number;
          created_at?: string;
        };
      };
      Users: {
        Row: {
          id: string;
          first_name: string | null;
          last_name: string | null;
          nickname: string | null;
          avatar_url: string | null;
          birth_date: string | null;
          role: UserRole;
          points: number;
          created_at: string;
        };
        Insert: {
          id: string;
          first_name?: string | null;
          last_name?: string | null;
          nickname?: string | null;
          avatar_url?: string | null;
          birth_date?: string | null;
          role?: UserRole;
          points?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          first_name?: string | null;
          last_name?: string | null;
          nickname?: string | null;
          avatar_url?: string | null;
          birth_date?: string | null;
          role?: UserRole;
          points?: number;
          created_at?: string;
        };
      };
      Results: {
        Row: {
          id: string;
          user_id: string;
          quiz_id: string;
          score: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          quiz_id: string;
          score: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          quiz_id?: string;
          score?: number;
          created_at?: string;
        };
      };
    };
    Enums: {
      question_type: QuestionType;
      quiz_level: QuizLevel;
      user_role: UserRole;
    };
  };
}

// Helper types
export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type InsertTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];

// Convenience exports
export type Topic = Tables<"Topics">;
export type Quiz = Tables<"Quizzes">;
export type Question = Tables<"Questions">;
export type User = Tables<"Users">;
export type Result = Tables<"Results">;

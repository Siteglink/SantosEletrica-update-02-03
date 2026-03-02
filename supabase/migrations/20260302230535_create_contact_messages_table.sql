/*
  # Create contact messages table

  1. New Tables
    - `contact_messages`
      - `id` (uuid, primary key)
      - `nome` (text)
      - `empresa` (text)
      - `telefone` (text)
      - `email` (text)
      - `mensagem` (text)
      - `created_at` (timestamp)
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  empresa text NOT NULL,
  telefone text NOT NULL,
  email text NOT NULL,
  mensagem text NOT NULL,
  created_at timestamptz DEFAULT now()
);
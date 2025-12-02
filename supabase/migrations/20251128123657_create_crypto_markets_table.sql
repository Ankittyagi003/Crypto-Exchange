/*
  # Create Crypto Markets Table

  1. New Tables
    - `crypto_markets`
      - `id` (uuid, primary key)
      - `symbol` (text) - Trading pair symbol (e.g., ETH/USDT)
      - `name` (text) - Crypto name
      - `icon_url` (text) - URL for crypto icon
      - `price` (numeric) - Current price
      - `change_24h` (numeric) - 24h price change percentage
      - `volume_24h` (numeric) - 24h trading volume
      - `market_cap` (numeric) - Market capitalization
      - `high_low` (text) - 24h high/low range
      - `is_trending` (boolean) - Is in trending list
      - `is_top_gainer` (boolean) - Is in top gainers list
      - `is_new_listing` (boolean) - Is a new listing
      - `sort_order` (integer) - Display order
      - `updated_at` (timestamptz) - Last update timestamp
      - `created_at` (timestamptz) - Creation timestamp

  2. Security
    - Enable RLS on `crypto_markets` table
    - Add policy for public read access (market data is public)
    - Add policy for authenticated users to insert/update (for admin purposes)
*/

CREATE TABLE IF NOT EXISTS crypto_markets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  symbol text NOT NULL,
  name text NOT NULL,
  icon_url text DEFAULT '',
  price numeric NOT NULL DEFAULT 0,
  change_24h numeric NOT NULL DEFAULT 0,
  volume_24h numeric NOT NULL DEFAULT 0,
  market_cap numeric NOT NULL DEFAULT 0,
  high_low text DEFAULT '',
  is_trending boolean DEFAULT false,
  is_top_gainer boolean DEFAULT false,
  is_new_listing boolean DEFAULT false,
  sort_order integer DEFAULT 0,
  updated_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE crypto_markets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view crypto markets"
  ON crypto_markets
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert market data"
  ON crypto_markets
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update market data"
  ON crypto_markets
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_crypto_markets_sort ON crypto_markets(sort_order);
CREATE INDEX IF NOT EXISTS idx_crypto_markets_trending ON crypto_markets(is_trending) WHERE is_trending = true;
CREATE INDEX IF NOT EXISTS idx_crypto_markets_top_gainers ON crypto_markets(is_top_gainer) WHERE is_top_gainer = true;
CREATE INDEX IF NOT EXISTS idx_crypto_markets_new_listing ON crypto_markets(is_new_listing) WHERE is_new_listing = true;
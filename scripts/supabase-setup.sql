-- Supabase Tabellen erstellen
CREATE TABLE IF NOT EXISTS ingredients (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  type VARCHAR(100) NOT NULL,
  protein DECIMAL(5,2) DEFAULT 0,
  fat DECIMAL(5,2) DEFAULT 0,
  fiber DECIMAL(5,2) DEFAULT 0,
  ash DECIMAL(5,2) DEFAULT 0,
  moisture DECIMAL(5,2) DEFAULT 0,
  energy DECIMAL(8,2) DEFAULT 0,
  price DECIMAL(8,2) DEFAULT 0,
  supplier VARCHAR(255),
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Beispieldaten einfügen
INSERT INTO ingredients (name, category, type, protein, fat, fiber, ash, moisture, energy, price, supplier) VALUES
('Weizen', 'Kohlenhydratquelle', 'Einzelfuttermittel', 12.0, 2.0, 3.0, 1.8, 12.0, 3200, 0.28, 'Agrar GmbH'),
('Mais', 'Kohlenhydratquelle', 'Einzelfuttermittel', 9.0, 4.0, 2.5, 1.5, 13.0, 3300, 0.26, 'Agrar GmbH'),
('Sojaschrot', 'Proteinquelle', 'Einzelfuttermittel', 48.0, 2.0, 4.0, 6.0, 12.0, 3500, 0.45, 'Protein AG'),
('Hühnerfleischmehl', 'Proteinquelle', 'Einzelfuttermittel', 65.0, 12.0, 2.5, 15.0, 8.0, 4200, 2.45, 'B.Ehmer'),
('Rapsöl', 'Fettquelle', 'Einzelfuttermittel', 0.5, 99.0, 0.0, 0.1, 0.2, 9000, 1.85, 'Öl AG');

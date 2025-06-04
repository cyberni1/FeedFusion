-- Beispiel-Rohstoffe einfügen
INSERT INTO ingredients (name, category, type, protein, fat, fiber, ash, moisture, energy, price, supplier, status) VALUES
('Weizen', 'Getreide', 'Einzelfuttermittel', 12.0, 2.0, 3.0, 1.8, 12.0, 3200, 0.28, 'Agrar GmbH', 'active'),
('Mais', 'Getreide', 'Einzelfuttermittel', 9.0, 4.0, 2.5, 1.5, 13.0, 3300, 0.26, 'Agrar GmbH', 'active'),
('Sojaschrot', 'Eiweißfuttermittel', 'Einzelfuttermittel', 48.0, 2.0, 4.0, 6.0, 12.0, 3500, 0.45, 'Protein AG', 'active'),
('Gerste', 'Getreide', 'Einzelfuttermittel', 11.5, 2.3, 5.0, 2.8, 12.0, 3100, 0.25, 'Agrar GmbH', 'active'),
('Rapsschrot', 'Eiweißfuttermittel', 'Einzelfuttermittel', 38.0, 3.5, 12.0, 7.0, 12.0, 2800, 0.35, 'Protein AG', 'active'),
('Weizenkleie', 'Nebenprodukte', 'Einzelfuttermittel', 16.0, 4.0, 11.0, 5.5, 12.0, 2600, 0.22, 'Mühle Nord', 'active')
ON CONFLICT (name) DO NOTHING;

-- Beispiel-Rezeptur einfügen
INSERT INTO recipes (name, animal_type, life_stage, status, version) VALUES
('Schweinemast Standard', 'Schwein', 'Mast', 'active', '1.0'),
('Legehennen Basis', 'Geflügel', 'Legeperiode', 'active', '1.0')
ON CONFLICT DO NOTHING;

-- Beispiel-Rezeptur-Zutaten (für Schweinemast)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, percentage) VALUES
(1, 1, 35.0), -- Weizen 35%
(1, 2, 30.0), -- Mais 30%
(1, 3, 20.0), -- Sojaschrot 20%
(1, 4, 10.0), -- Gerste 10%
(1, 6, 5.0)   -- Weizenkleie 5%
ON CONFLICT (recipe_id, ingredient_id) DO UPDATE SET percentage = EXCLUDED.percentage;

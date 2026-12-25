CREATE TABLE products (
  id TEXT PRIMARY KEY,
  name_en TEXT NOT NULL CHECK(length(trim(name_en)) BETWEEN 1 AND 160),
  name_hi TEXT,
  category TEXT,
  description_en TEXT,
  description_hi TEXT,
  price_paise INTEGER CHECK(price_paise IS NULL OR price_paise >= 0),
  servings REAL CHECK(servings IS NULL OR servings > 0),
  protein_g REAL CHECK(protein_g IS NULL OR protein_g >= 0),
  source_note TEXT,
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK(verification_status IN ('pending','verified')),
  published INTEGER NOT NULL DEFAULT 0 CHECK(published IN (0,1)),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(published = 0 OR (verification_status = 'verified' AND length(trim(coalesce(source_note,''))) > 0))
  );

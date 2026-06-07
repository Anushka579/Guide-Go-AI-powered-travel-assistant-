# SQL Queries Guide for GuideGo

Complete reference for all SQL queries needed to set up and manage your Supabase database.

## Table of Contents
1. [Setup Instructions](#setup-instructions)
2. [Table Schemas](#table-schemas)
3. [Common Operations](#common-operations)
4. [Advanced Queries](#advanced-queries)
5. [RLS Policies](#rls-policies)
6. [Best Practices](#best-practices)

---

## Setup Instructions

### Step 1: Create Tables
1. Open Supabase Dashboard → SQL Editor
2. Copy all queries from `sql_queries.sql` section "1. TABLE CREATION QUERIES"
3. Run each query in order

### Step 2: Create Indexes
Copy and run all queries from section "2. INDEX CREATION FOR PERFORMANCE"

### Step 3: Enable RLS
Copy and run all queries from section "3. ROW LEVEL SECURITY POLICIES"

### Step 4: Insert Sample Data
Copy and run queries from section "4. BASIC INSERT QUERIES"

---

## Table Schemas

### 1. Profiles Table
Stores user profile information

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY,              -- Supabase Auth User ID
  email TEXT UNIQUE,                -- User email
  full_name TEXT,                   -- Full name
  avatar_url TEXT,                  -- Profile picture
  bio TEXT,                          -- User bio
  country TEXT,                      -- Country
  city TEXT,                         -- City
  created_at TIMESTAMP,              -- Account creation date
  updated_at TIMESTAMP               -- Last update
);
```

**Example:**
```sql
SELECT * FROM profiles WHERE email = 'user@example.com';
```

### 2. Destinations Table
Main destinations/attractions

```sql
CREATE TABLE destinations (
  id UUID PRIMARY KEY,
  name TEXT,                        -- Destination name
  slug TEXT UNIQUE,                 -- URL-friendly slug
  description TEXT,                 -- Short description
  category VARCHAR(50),             -- Category (Historical, Beach, etc)
  image_url TEXT,                   -- Main image
  latitude DECIMAL(10, 8),          -- Latitude
  longitude DECIMAL(11, 8),         -- Longitude
  rating DECIMAL(3, 2),             -- Average rating (0-5)
  review_count INTEGER,             -- Number of reviews
  entry_fee DECIMAL(10, 2),         -- Entry fee
  is_featured BOOLEAN,              -- Featured destination?
  created_at TIMESTAMP
);
```

**Example:**
```sql
SELECT * FROM destinations 
WHERE category = 'Historical' AND rating >= 4.0
ORDER BY rating DESC;
```

### 3. Hotels Table
Hotels and accommodation

```sql
CREATE TABLE hotels (
  id UUID PRIMARY KEY,
  destination_id UUID,              -- Associated destination
  name TEXT,                        -- Hotel name
  star_rating DECIMAL(3, 1),        -- Star rating (1-5)
  price_per_night DECIMAL(15, 2),   -- Nightly rate
  address TEXT,                     -- Hotel address
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  phone TEXT,
  email TEXT,
  rating DECIMAL(3, 2),             -- User rating
  created_at TIMESTAMP
);
```

**Example:**
```sql
SELECT * FROM hotels 
WHERE destination_id = '...' AND star_rating >= 4
ORDER BY price_per_night ASC;
```

### 4. Restaurants Table
Restaurants and dining

```sql
CREATE TABLE restaurants (
  id UUID PRIMARY KEY,
  destination_id UUID,              -- Associated destination
  name TEXT,                        -- Restaurant name
  cuisine_type VARCHAR(100),        -- Cuisine type
  price_range VARCHAR(10),          -- Price range (₹-₹₹₹₹)
  address TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  rating DECIMAL(3, 2),
  created_at TIMESTAMP
);
```

### 5. Reviews Table
User reviews for destinations

```sql
CREATE TABLE reviews (
  id UUID PRIMARY KEY,
  user_id UUID,                     -- Reviewer
  destination_id UUID,              -- Destination being reviewed
  rating INTEGER,                   -- Rating (1-5)
  title TEXT,                       -- Review title
  content TEXT,                     -- Review content
  visit_date DATE,                  -- When user visited
  helpful_count INTEGER,            -- Times marked as helpful
  created_at TIMESTAMP
);
```

**Example:**
```sql
SELECT * FROM reviews 
WHERE destination_id = '...'
ORDER BY helpful_count DESC;
```

### 6. Favorites Table
User's saved favorites

```sql
CREATE TABLE favorites (
  id UUID PRIMARY KEY,
  user_id UUID,                     -- User who saved
  destination_id UUID,              -- Saved destination
  list_name VARCHAR(50),            -- List name (e.g., "Beach Trips")
  created_at TIMESTAMP,
  UNIQUE(user_id, destination_id)   -- Can't favorite same destination twice
);
```

### 7. Itineraries Table
User-created trip plans

```sql
CREATE TABLE itineraries (
  id UUID PRIMARY KEY,
  user_id UUID,                     -- Creator
  title TEXT,                       -- Itinerary title
  duration_days INTEGER,            -- Trip duration
  start_date DATE,
  end_date DATE,
  total_budget DECIMAL(15, 2),      -- Total budget
  status VARCHAR(20),               -- draft, published, completed
  is_public BOOLEAN,                -- Shareable?
  created_at TIMESTAMP
);
```

### 8. Bookings Table
Hotel and activity bookings

```sql
CREATE TABLE bookings (
  id UUID PRIMARY KEY,
  user_id UUID,                     -- User making booking
  destination_id UUID,              -- Destination
  hotel_id UUID,                    -- Hotel (if booking hotel)
  check_in_date DATE,
  check_out_date DATE,
  total_cost DECIMAL(15, 2),
  status VARCHAR(20),               -- pending, confirmed, cancelled
  payment_status VARCHAR(20),       -- unpaid, paid, refunded
  booking_reference VARCHAR(50),    -- Reference ID
  created_at TIMESTAMP
);
```

---

## Common Operations

### Get All Destinations
```sql
SELECT * FROM destinations 
WHERE is_active = true
ORDER BY rating DESC;
```

### Search Destinations
```sql
SELECT * FROM destinations 
WHERE name ILIKE '%mumbai%' 
   OR description ILIKE '%beach%'
ORDER BY rating DESC;
```

### Get Top Rated Destinations
```sql
SELECT id, name, rating, review_count, category
FROM destinations
WHERE is_active = true AND review_count > 10
ORDER BY rating DESC
LIMIT 10;
```

### Get User's Favorites
```sql
SELECT d.id, d.name, d.rating, d.image_url, d.category
FROM favorites f
JOIN destinations d ON f.destination_id = d.id
WHERE f.user_id = 'USER_ID'
ORDER BY f.created_at DESC;
```

### Get Reviews for a Destination
```sql
SELECT 
  r.id, r.title, r.content, r.rating,
  p.full_name, p.avatar_url,
  r.created_at
FROM reviews r
JOIN profiles p ON r.user_id = p.id
WHERE r.destination_id = 'DESTINATION_ID'
ORDER BY r.helpful_count DESC;
```

### Get Hotels in a Destination
```sql
SELECT id, name, star_rating, price_per_night, rating
FROM hotels
WHERE destination_id = 'DESTINATION_ID'
ORDER BY rating DESC;
```

### Get User's Bookings
```sql
SELECT 
  b.id, b.booking_reference, 
  d.name as destination, h.name as hotel,
  b.check_in_date, b.check_out_date,
  b.total_cost, b.status
FROM bookings b
LEFT JOIN destinations d ON b.destination_id = d.id
LEFT JOIN hotels h ON b.hotel_id = h.id
WHERE b.user_id = 'USER_ID'
ORDER BY b.created_at DESC;
```

---

## Advanced Queries

### Get Destinations with Aggregated Stats
```sql
SELECT 
  d.id, d.name, d.category,
  COUNT(DISTINCT r.id) as review_count,
  AVG(r.rating)::DECIMAL(3,2) as avg_rating,
  COUNT(DISTINCT h.id) as hotel_count
FROM destinations d
LEFT JOIN reviews r ON d.id = r.destination_id
LEFT JOIN hotels h ON d.id = h.destination_id
GROUP BY d.id
ORDER BY avg_rating DESC;
```

### Get User's Activity Summary
```sql
SELECT
  p.full_name,
  COUNT(DISTINCT f.id) as favorites,
  COUNT(DISTINCT r.id) as reviews,
  COUNT(DISTINCT i.id) as itineraries,
  COUNT(DISTINCT b.id) as bookings
FROM profiles p
LEFT JOIN favorites f ON p.id = f.user_id
LEFT JOIN reviews r ON p.id = r.user_id
LEFT JOIN itineraries i ON p.id = i.user_id
LEFT JOIN bookings b ON p.id = b.user_id
WHERE p.id = 'USER_ID'
GROUP BY p.id;
```

### Get Trending Destinations
```sql
SELECT 
  d.id, d.name, 
  COUNT(b.id) as booking_count,
  SUM(b.total_cost) as total_revenue
FROM destinations d
LEFT JOIN bookings b ON d.id = b.destination_id
  AND b.created_at >= DATE_TRUNC('month', CURRENT_DATE)
GROUP BY d.id
ORDER BY booking_count DESC
LIMIT 10;
```

### Get Popular Restaurants Near Destination
```sql
SELECT 
  r.id, r.name, r.cuisine_type,
  r.price_range, r.rating, r.address
FROM restaurants r
WHERE r.destination_id = 'DESTINATION_ID'
ORDER BY r.rating DESC;
```

---

## RLS (Row Level Security) Policies

RLS ensures users can only access their own data.

### Enable RLS
```sql
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE itineraries ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
```

### Allow Users to View Own Data
```sql
CREATE POLICY "Users can view their own data" ON profiles
  FOR SELECT USING (auth.uid() = id);
```

### Allow Authenticated Users to Create
```sql
CREATE POLICY "Users can create" ON itineraries
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

### Allow Users to Update Own Data
```sql
CREATE POLICY "Users can update their own data" ON profiles
  FOR UPDATE USING (auth.uid() = id);
```

---

## Insert Examples

### Add a New Destination
```sql
INSERT INTO destinations (
  name, slug, description, category, image_url,
  latitude, longitude, address, state, country,
  entry_fee, rating, is_featured
) VALUES (
  'Taj Mahal',
  'taj-mahal',
  'World famous marble mausoleum',
  'Historical',
  'https://example.com/taj-mahal.jpg',
  27.1751, 78.0421,
  'Dharmapuri, Agra',
  'Uttar Pradesh',
  'India',
  500,
  4.8,
  true
);
```

### Add a Review
```sql
INSERT INTO reviews (
  user_id, destination_id, rating, title, content, visit_date
) VALUES (
  'USER_ID',
  'DESTINATION_ID',
  5,
  'Amazing Experience!',
  'Had a wonderful time. Highly recommended.',
  '2026-02-08'
);
```

### Add to Favorites
```sql
INSERT INTO favorites (user_id, destination_id, list_name)
VALUES ('USER_ID', 'DESTINATION_ID', 'My Dream Destinations');
```

### Create a Booking
```sql
INSERT INTO bookings (
  user_id, hotel_id, destination_id,
  check_in_date, check_out_date,
  number_of_guests, total_cost, status
) VALUES (
  'USER_ID',
  'HOTEL_ID',
  'DESTINATION_ID',
  '2026-03-15',
  '2026-03-20',
  2,
  50000,
  'pending'
);
```

---

## Update Examples

### Update User Profile
```sql
UPDATE profiles
SET full_name = 'John Doe', bio = 'Travel enthusiast'
WHERE id = 'USER_ID';
```

### Update Review
```sql
UPDATE reviews
SET rating = 4, content = 'Updated content'
WHERE id = 'REVIEW_ID' AND user_id = 'USER_ID';
```

### Mark Booking as Confirmed
```sql
UPDATE bookings
SET status = 'confirmed', payment_status = 'paid'
WHERE id = 'BOOKING_ID';
```

---

## Delete Examples

### Delete a Review
```sql
DELETE FROM reviews
WHERE id = 'REVIEW_ID' AND user_id = 'USER_ID';
```

### Remove from Favorites
```sql
DELETE FROM favorites
WHERE user_id = 'USER_ID' AND destination_id = 'DESTINATION_ID';
```

### Cancel Booking
```sql
DELETE FROM bookings
WHERE id = 'BOOKING_ID' AND user_id = 'USER_ID';
```

---

## Best Practices

### 1. Use Parameterized Queries in Code
```typescript
// Instead of string concatenation, use parameterized queries
const { data, error } = await supabase
  .from("destinations")
  .select("*")
  .eq("id", destinationId);
```

### 2. Index Frequently Searched Columns
```sql
CREATE INDEX idx_destinations_category ON destinations(category);
CREATE INDEX idx_destinations_rating ON destinations(rating);
```

### 3. Use LIMIT on Large Result Sets
```sql
SELECT * FROM reviews WHERE destination_id = 'X' LIMIT 20;
```

### 4. Use JOINs Efficiently
```sql
-- Good: Join only needed tables
SELECT d.name, AVG(r.rating)
FROM destinations d
LEFT JOIN reviews r ON d.id = r.destination_id
GROUP BY d.id;
```

### 5. Monitor Query Performance
Use Supabase Dashboard → Database → Slow Queries to identify bottlenecks.

### 6. Handle NULL Values
```sql
SELECT id, name, COALESCE(bio, 'No bio') as bio
FROM profiles;
```

### 7. Use Transactions for Multiple Operations
```sql
BEGIN;
INSERT INTO bookings (...) VALUES (...);
UPDATE hotels SET rooms_available = rooms_available - 1;
COMMIT;
```

### 8. Archive Instead of Delete
```sql
-- Add is_deleted column
ALTER TABLE destinations ADD COLUMN is_deleted BOOLEAN DEFAULT false;

-- "Delete" by marking as deleted
UPDATE destinations SET is_deleted = true WHERE id = 'X';

-- Filter in queries
SELECT * FROM destinations WHERE is_deleted = false;
```

---

## Useful Utilities

### Get Current User ID in Code
```typescript
const { data: { user } } = await supabase.auth.getUser();
const userId = user?.id;
```

### Format Decimal Numbers
```sql
SELECT rating::DECIMAL(3,1) FROM destinations;
```

### Get Count of Records
```sql
SELECT COUNT(*) as total FROM destinations;
```

### Get Records from Last N Days
```sql
SELECT * FROM reviews 
WHERE created_at >= NOW() - INTERVAL '30 days';
```

### Get Distinct Categories
```sql
SELECT DISTINCT category FROM destinations ORDER BY category;
```

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "RLS violation" | Check RLS policies and ensure correct user ID |
| "Unique constraint violation" | Check for duplicate entries |
| "Foreign key violation" | Ensure referenced record exists |
| "Slow queries" | Add indexes on frequently searched columns |
| "Connection timeout" | Check Supabase status and network connection |

---

## Resources

- [Supabase SQL Guide](https://supabase.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Query Performance Tips](https://supabase.com/docs/guides/database/optimizing-queries)

-- Birchwood & Bay Realty schema.
-- No auth: every table is readable/writable per the policies below using
-- the anon key only. Inquiries are insert-only for anon (no public select),
-- so submissions stay visible only via the Supabase dashboard.

create table agents (
  id text primary key,
  name text not null,
  title text not null,
  specialty text not null,
  phone text not null,
  email text not null,
  photo text not null,
  bio text not null
);

create table listings (
  slug text primary key,
  address text not null,
  neighborhood text not null,
  city text not null,
  state text not null,
  price numeric not null,
  beds numeric not null,
  baths numeric not null,
  sqft integer not null,
  lot_sqft integer,
  year_built integer not null,
  type text not null,
  status text not null,
  description text not null,
  amenities text[] not null default '{}',
  images text[] not null default '{}',
  agent_id text not null references agents (id),
  lat double precision not null,
  lng double precision not null
);

create table testimonials (
  id text primary key,
  quote text not null,
  author text not null,
  context text not null
);

create table inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  inquiry_type text not null default 'other',
  message text not null,
  context text
);

alter table agents enable row level security;
alter table listings enable row level security;
alter table testimonials enable row level security;
alter table inquiries enable row level security;

create policy "Public read access" on agents for select using (true);
create policy "Public read access" on listings for select using (true);
create policy "Public read access" on testimonials for select using (true);
create policy "Public insert access" on inquiries for insert with check (true);

-- Seed data (mirrors data/agents.ts, data/listings.ts, data/testimonials.ts)

insert into agents (id, name, title, specialty, phone, email, photo, bio) values
  ('mara-lindqvist', 'Mara Lindqvist', 'Founder & Principal Broker', 'Waterfront & legacy homes', '(206) 555-0142', 'mara@birchwoodandbay.com', 'https://i.pravatar.cc/400?img=47', 'Mara started Birchwood & Bay after a decade brokering waterfront estates across the Sound. She still takes the calls personally.'),
  ('devon-okafor', 'Devon Okafor', 'Senior Agent', 'Waterfront specialist', '(206) 555-0187', 'devon@birchwoodandbay.com', 'https://i.pravatar.cc/400?img=12', 'Devon grew up sailing the Sound and knows which lots flood, which decks catch the sunset, and which docks hold a real boat.'),
  ('priya-castellano', 'Priya Castellano', 'Agent', 'First-time buyers', '(206) 555-0119', 'priya@birchwoodandbay.com', 'https://i.pravatar.cc/400?img=32', 'Priya spends as much time explaining inspection reports as she does showing houses — first offers go in with confidence, not guesswork.'),
  ('theo-marsh', 'Theo Marsh', 'Agent', 'New construction', '(206) 555-0163', 'theo@birchwoodandbay.com', 'https://i.pravatar.cc/400?img=51', 'Theo tracks every permit filed north of the cut, often before the sign goes up — ask him what''s breaking ground this quarter.');

insert into listings (slug, address, neighborhood, city, state, price, beds, baths, sqft, lot_sqft, year_built, type, status, description, amenities, images, agent_id, lat, lng) values
  ('1421-aurora-crest', '1421 Aurora Crest', 'Queen Anne', 'Seattle', 'WA', 1250000, 4, 3, 2840, 5200, 1932, 'Single Family', 'New',
    'A 1932 Craftsman on the quiet side of the hill, restored without losing its bones — original fir floors, leaded glass, and a kitchen rebuilt around a view of the skyline instead of away from it.',
    array['Skyline view','Restored fir floors','Detached studio','Gas fireplace','Two-car garage','South-facing garden'],
    array['https://picsum.photos/seed/aurora-crest-1/1200/800','https://picsum.photos/seed/aurora-crest-2/1200/800','https://picsum.photos/seed/aurora-crest-3/1200/800','https://picsum.photos/seed/aurora-crest-4/1200/800'],
    'mara-lindqvist', 47.6364, -122.3567),

  ('88-harbor-view-terrace', '88 Harbor View Terrace', 'Magnolia', 'Seattle', 'WA', 2975000, 5, 4.5, 4120, 8900, 2008, 'Waterfront Estate', 'For Sale',
    'Private beach access and 60 feet of waterfront below a house built to disappear behind it — floor-to-ceiling glass on the water side, board-formed concrete on the street side.',
    array['60 ft of waterfront','Private beach access','Boat lift','Heated floors','Wine cellar','Guest cottage'],
    array['https://picsum.photos/seed/harbor-view-1/1200/800','https://picsum.photos/seed/harbor-view-2/1200/800','https://picsum.photos/seed/harbor-view-3/1200/800','https://picsum.photos/seed/harbor-view-4/1200/800'],
    'devon-okafor', 47.6438, -122.4006),

  ('562-ballard-ave-loft-3b', '562 Ballard Ave, Loft 3B', 'Ballard', 'Seattle', 'WA', 645000, 2, 2, 1180, null, 1998, 'Condo', 'For Sale',
    'A top-floor loft in a converted net-mending warehouse, two blocks from the locks — exposed brick, 11-foot ceilings, and a roof deck shared with five other units.',
    array['Exposed brick & timber','11 ft ceilings','Shared roof deck','In-unit laundry','Bike storage','Walk to the locks'],
    array['https://picsum.photos/seed/ballard-loft-1/1200/800','https://picsum.photos/seed/ballard-loft-2/1200/800','https://picsum.photos/seed/ballard-loft-3/1200/800'],
    'priya-castellano', 47.6684, -122.3838),

  ('209-madison-park-lane', '209 Madison Park Lane', 'Madison Park', 'Seattle', 'WA', 3450000, 5, 5, 5300, 7400, 2015, 'Single Family', 'Sold',
    'Closed in eleven days. A clean-lined 2015 build two blocks from the beach, with a kitchen built for a caterer and a primary suite that takes up most of the third floor.',
    array['Two blocks to the beach','Caterer''s kitchen','Elevator','Home theater','Smart home system','Four-car garage'],
    array['https://picsum.photos/seed/madison-park-1/1200/800','https://picsum.photos/seed/madison-park-2/1200/800','https://picsum.photos/seed/madison-park-3/1200/800'],
    'mara-lindqvist', 47.6354, -122.2776),

  ('77-capitol-hill-row', '77 Capitol Hill Row', 'Capitol Hill', 'Seattle', 'WA', 899000, 3, 2, 1640, 1900, 2019, 'Townhouse', 'New',
    'One of four townhomes on a dead-end row, built in 2019 and still under transferable warranty — a rooftop deck looks straight down 15th Ave.',
    array['Rooftop deck','Builder warranty remaining','Attached garage','Quartz counters','EV charging','No HOA'],
    array['https://picsum.photos/seed/capitol-hill-1/1200/800','https://picsum.photos/seed/capitol-hill-2/1200/800','https://picsum.photos/seed/capitol-hill-3/1200/800'],
    'theo-marsh', 47.6231, -122.3214),

  ('14-west-seattle-bluff-road', '14 West Seattle Bluff Road', 'West Seattle', 'Seattle', 'WA', 1675000, 4, 3, 3020, 6100, 1971, 'Single Family', 'For Sale',
    'A 1971 split-level on the bluff, gut-renovated in 2022 for the view it already had — Olympics on one side, downtown and the ferries on the other.',
    array['Olympic Mountain view','Ferry view','Renovated 2022','Heat pump','Wraparound deck','Finished basement'],
    array['https://picsum.photos/seed/west-seattle-1/1200/800','https://picsum.photos/seed/west-seattle-2/1200/800','https://picsum.photos/seed/west-seattle-3/1200/800'],
    'devon-okafor', 47.5707, -122.3863),

  ('350-fremont-canal-walk', '350 Fremont Canal Walk', 'Fremont', 'Seattle', 'WA', 720000, 2, 2, 1290, null, 2005, 'Condo', 'For Sale',
    'Ground-floor canal frontage with a private patio at water level — paddleboard out the back door, walk to the Sunday market out the front.',
    array['Canal frontage','Private patio','Kayak/paddleboard storage','Gas range','Assigned parking','Pet-friendly'],
    array['https://picsum.photos/seed/fremont-canal-1/1200/800','https://picsum.photos/seed/fremont-canal-2/1200/800','https://picsum.photos/seed/fremont-canal-3/1200/800'],
    'priya-castellano', 47.651, -122.3501),

  ('19-laurelhurst-point', '19 Laurelhurst Point', 'Laurelhurst', 'Seattle', 'WA', 4150000, 6, 6, 6480, 12200, 1998, 'Waterfront Estate', 'New',
    'A point lot with water on three sides and a dock rated for a 50-foot boat — the kind of listing that doesn''t make it to the internet before it''s under contract.',
    array['Point lot, water on 3 sides','Private dock, 50 ft rated','Indoor pool','Guest house','Generator','Gated entry'],
    array['https://picsum.photos/seed/laurelhurst-1/1200/800','https://picsum.photos/seed/laurelhurst-2/1200/800','https://picsum.photos/seed/laurelhurst-3/1200/800','https://picsum.photos/seed/laurelhurst-4/1200/800'],
    'mara-lindqvist', 47.6614, -122.2783);

insert into testimonials (id, quote, author, context) values
  ('t1', 'Devon told us the truth about the seawall before we ever made an offer. We bought anyway, eyes open, and we''d do it again.', 'Renee & Pete Sorensen', 'Buyers, Magnolia waterfront'),
  ('t2', 'Priya walked us through three inspection reports like they were nothing. First house we offered on, we got.', 'Jamal Whitfield', 'First-time buyer, Fremont'),
  ('t3', 'Mara had our house priced, photographed, and under contract in eleven days. No staging gimmicks, just a fair number.', 'The Okonkwo Family', 'Sellers, Madison Park');

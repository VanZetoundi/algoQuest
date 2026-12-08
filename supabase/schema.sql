-- ALGO QUEST — schéma Supabase. À exécuter dans : Dashboard > SQL Editor > New query > Run.
create table if not exists profiles (
  matricule  text primary key,
  pseudo     text unique not null,
  nom        text,
  prenom     text,
  points     numeric default 0,
  validated  int     default 0,
  grade      text,
  updated_at timestamptz default now()
);
create table if not exists attempts (
  id         text primary key,                      -- matricule:ex_id:n° de tentative
  matricule  text references profiles(matricule) on delete cascade,
  ex_id      text not null,
  attempt_no int  not null,
  verdict    text not null,
  points     numeric default 0,
  ts         timestamptz default now()
);
create index if not exists attempts_mat on attempts(matricule);

alter table profiles enable row level security;
alter table attempts enable row level security;

-- Lecture publique (classement) + écriture anonyme : MODE DÉMO / classe de confiance.
-- Voir README (section Sécurité) pour passer à Supabase Auth.
drop policy if exists "read profiles"  on profiles;
drop policy if exists "write profiles" on profiles;
drop policy if exists "upd profiles"   on profiles;
drop policy if exists "read attempts"  on attempts;
drop policy if exists "write attempts" on attempts;
drop policy if exists "upd attempts"   on attempts;
create policy "read profiles"  on profiles for select using (true);
create policy "write profiles" on profiles for insert with check (true);
create policy "upd profiles"   on profiles for update using (true) with check (true);
create policy "read attempts"  on attempts for select using (true);
create policy "write attempts" on attempts for insert with check (true);
create policy "upd attempts"   on attempts for update using (true) with check (true);

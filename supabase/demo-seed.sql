-- Resets the demo account (example@example.com) to a fresh set of fake data.
create or replace function public.reset_demo_data()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  demo_id uuid;
  start_date date := (date_trunc('month', current_date) - interval '2 months')::date;
begin
  select id into demo_id from auth.users where email = 'example@example.com';
  if demo_id is null then
    raise exception 'Demo user not found';
  end if;

  delete from public.expenses where user_id = demo_id;
  delete from public.categories where user_id = demo_id;

  insert into public.categories (user_id, name, color) values
    (demo_id, 'Rent',          '#A855F7'),
    (demo_id, 'Groceries',     '#22C55E'),
    (demo_id, 'Eating out',    '#F97316'),
    (demo_id, 'Transport',     '#3B82F6'),
    (demo_id, 'Subscriptions', '#EC4899'),
    (demo_id, 'Entertainment', '#EAB308'),
    (demo_id, 'Health',        '#14B8A6');

  insert into public.expenses (user_id, category_id, amount_cents, spent_on, note)
  select demo_id, c.id, e.amount_cents, e.spent_on, e.note
  from (
    -- Monthly fixed costs
    select 'Rent' as category, 65000 as amount_cents, m::date as spent_on, 'Monthly rent' as note
      from generate_series(start_date, current_date, interval '1 month') m
    union all
    select 'Subscriptions', 1299, (m + interval '4 days')::date, 'Netflix'
      from generate_series(start_date, current_date, interval '1 month') m
    union all
    select 'Subscriptions', 999, (m + interval '11 days')::date, 'Spotify'
      from generate_series(start_date, current_date, interval '1 month') m
    union all
    select 'Health', 3500, (m + interval '2 days')::date, 'Gym membership'
      from generate_series(start_date, current_date, interval '1 month') m
    union all
    -- Frequent spending with varied amounts
    select 'Groceries', 2500 + (extract(doy from d)::int * 173) % 5000, d::date,
           (array['Supermarket', 'Weekly shopping', 'Fruit and vegetables'])[1 + extract(doy from d)::int % 3]
      from generate_series(start_date + 1, current_date, interval '4 days') d
    union all
    select 'Eating out', 1200 + (extract(doy from d)::int * 291) % 3500, d::date,
           (array['Lunch with coworkers', 'Pizza night', 'Coffee and croissant', 'Sushi', 'Burger'])[1 + extract(doy from d)::int % 5]
      from generate_series(start_date + 2, current_date, interval '5 days') d
    union all
    select 'Transport', 2000, d::date, 'Metro card top-up'
      from generate_series(start_date + 3, current_date, interval '10 days') d
    union all
    select 'Transport', 4500 + (extract(doy from d)::int * 97) % 1500, d::date, 'Fuel'
      from generate_series(start_date + 6, current_date, interval '14 days') d
    union all
    select 'Entertainment', 900 + (extract(doy from d)::int * 211) % 4000, d::date,
           (array['Cinema', 'Concert tickets', 'Board game', 'Bowling'])[1 + extract(doy from d)::int % 4]
      from generate_series(start_date + 8, current_date, interval '12 days') d
    union all
    select 'Health', 1450, (start_date + 20), 'Pharmacy'
  ) e
  join public.categories c on c.user_id = demo_id and c.name = e.category
  where e.spent_on <= current_date;
end;
$$;

-- Nobody can call it from the app; only the database itself (and the cron job).
revoke execute on function public.reset_demo_data() from public, anon, authenticated;

-- Fill the demo account now.
select public.reset_demo_data();

select cron.schedule('reset-demo-data', '0 4 * * *', 'select public.reset_demo_data()');
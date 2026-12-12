# Opener auditions

A website where singers audition to open a concert. They type their name, upload 3 videos of themselves singing 3 original songs (dancing is optional), and get an audition code. A judge logs in, scores each singer on 10 categories (1–10 each, 100 total), and sends the scores back. Singers see their scores by entering their code, and everyone sees a results board.

- `index.html`: the singer page (Audition and Results tabs)
- `judge.html`: the judge's desk (login needed)
- `config.js`: the Supabase connection (the anon key is meant to be public)
- `setup.sql`: the database setup (already run)

Hosted on GitHub Pages. Videos and scores are stored on Supabase (project `opener-auditions`).

## Adding another judge
1. In Supabase, go to **Authentication → Users → Add user → Create new user**. Enter their email and a password, and tick Auto Confirm.
2. In **SQL Editor**, run:
   ```sql
   insert into public.judges (user_id) select id from auth.users where email = 'THEIR-EMAIL';
   ```

## Good to know
- Each video can be up to 50 MB. The free Supabase plan holds about 1 GB of videos in total.
- Only judges can watch the videos. The results board shows names and totals. Full scores and notes are shown only to someone who has that singer's code.
- Free Supabase projects pause after a week with no activity. If that happens, open the Supabase dashboard and click **Restore**.

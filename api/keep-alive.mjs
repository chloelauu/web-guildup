export default async () => {
  const key = process.env.SUPABASE_ANON_KEY;
  const res = await fetch(`${process.env.SUPABASE_URL}/rest/v1/teams?select=id&limit=1`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  console.log("Supabase ping:", res.status);
};

export const config = { schedule: "0 3 */3 * *" }; // every 3 days

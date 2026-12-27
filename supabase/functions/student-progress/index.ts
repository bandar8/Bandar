import { createClient } from '@supabase/supabase-js';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json; charset=utf-8'
};

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const db = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } });

function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders });
}
function cleanText(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}
function validUuid(value: unknown) {
  return typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
function clampProgress(value: unknown) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 0;
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (request.method !== 'POST') return reply({ error: 'method_not_allowed' }, 405);
  try {
    const body = await request.json();
    const action = cleanText(body?.action, 20);
    if (action === 'start') {
      const studentName = cleanText(body?.student_name, 120);
      if (!studentName) return reply({ error: 'student_name_required' }, 400);
      const { data, error } = await db.from('student_sessions').insert({ student_name: studentName }).select('id, started_at, last_activity_at').single();
      if (error) return reply({ error: 'database_error' }, 500);
      return reply({ session: data });
    }
    if (!validUuid(body?.session_id)) return reply({ error: 'session_id_required' }, 400);
    const sessionId = body.session_id;
    if (action === 'activity') {
      const activityType = cleanText(body?.activity_type, 20);
      const activityKey = cleanText(body?.activity_key, 160);
      const activityTitle = cleanText(body?.activity_title, 200);
      if (!['lab', 'resource', 'madar'].includes(activityType) || !activityKey || !activityTitle) return reply({ error: 'invalid_activity' }, 400);
      const progress = clampProgress(body?.progress_percent);
      const duration = body?.duration_seconds == null ? null : Math.max(0, Math.min(86400, Math.round(Number(body.duration_seconds) || 0)));
      const metadata = body?.metadata && typeof body.metadata === 'object' && !Array.isArray(body.metadata) ? body.metadata : {};
      const { error: eventError } = await db.from('student_activity_events').insert({ session_id: sessionId, activity_type: activityType, activity_key: activityKey, activity_title: activityTitle, duration_seconds: duration, metadata });
      if (eventError) return reply({ error: 'database_error' }, 500);
      const { data: current } = await db.from('student_sessions').select('opened_activity_count').eq('id', sessionId).limit(1).maybeSingle();
      const nextCount = Number(current?.opened_activity_count || 0) + 1;
      const { error: sessionError } = await db.from('student_sessions').update({ last_activity_at: new Date().toISOString(), progress_percent: progress, opened_activity_count: nextCount }).eq('id', sessionId);
      if (sessionError) return reply({ error: 'database_error' }, 500);
      return reply({ ok: true });
    }
    if (action === 'end') {
      const { error } = await db.from('student_sessions').update({ ended_at: new Date().toISOString(), last_activity_at: new Date().toISOString(), progress_percent: clampProgress(body?.progress_percent) }).eq('id', sessionId);
      if (error) return reply({ error: 'database_error' }, 500);
      return reply({ ok: true });
    }
    return reply({ error: 'unknown_action' }, 400);
  } catch (_) {
    return reply({ error: 'invalid_request' }, 400);
  }
});

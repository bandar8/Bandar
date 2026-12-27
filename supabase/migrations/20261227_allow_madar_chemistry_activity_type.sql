-- توسيع أنواع نشاط تقارير الطلاب لتشمل منصة مدار الكيمياء.
alter table public.student_activity_events
  drop constraint if exists student_activity_events_activity_type_check;

alter table public.student_activity_events
  add constraint student_activity_events_activity_type_check
  check (activity_type = any (array['lab'::text, 'resource'::text, 'madar'::text]));

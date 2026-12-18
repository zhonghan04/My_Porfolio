-- 在 Supabase Storage 建好 project-images bucket（设为 Public）后执行

create policy "auth users can upload images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'project-images');

create policy "auth users can update images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'project-images');

create policy "auth users can delete images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'project-images');

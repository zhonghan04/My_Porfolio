-- 把这段贴进 Supabase SQL Editor 执行
-- 注意：要先在 Supabase Auth 建好账号，关闭公开注册后才执行

-- ============================
-- 授权 authenticated 角色写入权限
-- ============================

grant all on projects       to authenticated;
grant all on project_images to authenticated;
grant all on tags            to authenticated;
grant all on project_tags    to authenticated;

-- ============================
-- 已登录用户可以读取所有项目（包括草稿）
-- ============================

create policy "auth users read all projects"
  on projects for select
  to authenticated
  using (true);

create policy "auth users read all images"
  on project_images for select
  to authenticated
  using (true);

-- ============================
-- 已登录用户可以新增、修改、删除
-- （公开注册已关闭，所以只有你自己能登录）
-- ============================

create policy "auth users insert projects"
  on projects for insert
  to authenticated
  with check (true);

create policy "auth users update projects"
  on projects for update
  to authenticated
  using (true);

create policy "auth users delete projects"
  on projects for delete
  to authenticated
  using (true);

create policy "auth users manage project_images"
  on project_images for all
  to authenticated
  using (true)
  with check (true);

create policy "auth users manage tags"
  on tags for all
  to authenticated
  using (true)
  with check (true);

create policy "auth users manage project_tags"
  on project_tags for all
  to authenticated
  using (true)
  with check (true);

-- 把这整段贴进 Supabase 面板的 SQL Editor 执行

-- ============================
-- 建立 4 张表
-- ============================

create table projects (
  id            uuid        primary key default gen_random_uuid(),
  title         text        not null,
  slug          text        not null unique,
  summary       text,
  description   text,
  cover_image_url text,
  github_url    text,
  demo_url      text,
  is_featured   boolean     default false,
  status        text        default 'draft' check (status in ('draft', 'published')),
  sort_order    integer     default 0,
  created_at    timestamptz default now()
);

create table project_images (
  id          uuid    primary key default gen_random_uuid(),
  project_id  uuid    not null references projects(id) on delete cascade,
  image_url   text    not null,
  caption     text,
  sort_order  integer default 0
);

create table tags (
  id    uuid  primary key default gen_random_uuid(),
  name  text  not null unique
);

create table project_tags (
  project_id  uuid  not null references projects(id) on delete cascade,
  tag_id      uuid  not null references tags(id)     on delete cascade,
  primary key (project_id, tag_id)
);

-- ============================
-- 开启 Row Level Security
-- ============================

alter table projects       enable row level security;
alter table project_images enable row level security;
alter table tags            enable row level security;
alter table project_tags    enable row level security;

-- ============================
-- 公开读取规则（只能读 published 的项目）
-- ============================

create policy "public read published projects"
  on projects for select
  using (status = 'published');

create policy "public read images of published projects"
  on project_images for select
  using (
    exists (
      select 1 from projects
      where projects.id = project_images.project_id
        and projects.status = 'published'
    )
  );

-- tags 本身是公开的（标签名不敏感）
create policy "public read tags"
  on tags for select
  using (true);

create policy "public read project_tags of published projects"
  on project_tags for select
  using (
    exists (
      select 1 from projects
      where projects.id = project_tags.project_id
        and projects.status = 'published'
    )
  );

-- ============================
-- 授权 anon 读取权限（RLS 本身不够，还需要 GRANT）
-- ============================

grant usage on schema public to anon;
grant select on projects       to anon;
grant select on project_images to anon;
grant select on tags            to anon;
grant select on project_tags    to anon;

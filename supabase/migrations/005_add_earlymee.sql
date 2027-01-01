-- 新增 EarlyMee 项目。在 portfolio 的 Supabase SQL Editor 执行一次。
-- 封面图之后在 /admin 上传（保存时会同时刷新前台缓存）。

INSERT INTO projects (title, slug, summary, description, github_url, demo_url, cover_image_url, is_featured, status, sort_order)
VALUES (
  'EarlyMee Café Website',
  'earlymee-cafe-website',
  'A live bilingual website for a two-branch breakfast café in Johor, with an admin dashboard for updating events, menus, photos and job openings.',
  $txt$A real-world client project — a website for EarlyMee 早點食麵, a breakfast café with two branches in Johor. Visitors can browse in English or Chinese, and the café can update its own content without touching code.

Features:
- English / Chinese language switch across the public site
- Events, menu pages, photo wall and job openings managed from a private dashboard
- Tap-to-zoom viewer for menus and posters
- Branch pages with maps, opening hours and WhatsApp links
- Image upload with automatic resizing, plus show / hide and reordering

Technical highlights:
- Row Level Security: visitors read only visible content, only admins can write
- Last loaded content is cached in the browser, so repeat visits show content immediately while fresh data loads
- SEO setup with sitemap, canonical URLs and schema.org restaurant data generated from the database
- Automatic deployment to a custom domain on every push

Stack: HTML, CSS, JavaScript, Supabase (Postgres + Auth + Storage), Cloudflare Workers.$txt$,
  '',                      -- repo 是私人的，不放链接
  'https://earlymee.com',
  '',
  true,
  'published',
  0                        -- 排在最前面
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO tags (name) VALUES
  ('JavaScript'), ('HTML'), ('CSS'), ('Supabase'), ('Cloudflare')
ON CONFLICT (name) DO NOTHING;

INSERT INTO project_tags (project_id, tag_id)
SELECT p.id, t.id FROM projects p, tags t
WHERE p.slug = 'earlymee-cafe-website'
  AND t.name IN ('JavaScript', 'HTML', 'CSS', 'Supabase', 'Cloudflare')
ON CONFLICT DO NOTHING;

-- 在 Supabase SQL Editor 执行这段 SQL
-- 1. 先把现有的旧项目删掉（slug 是乱的那个）
DELETE FROM projects WHERE slug NOT IN (
  'my-portfolio-website',
  'customer-lucky-draw-system',
  'library-management-system',
  'student-information-system',
  'aeon-shopping-system'
);

-- 2. 新增 / 更新项目（如果已存在就跳过）
INSERT INTO projects (title, slug, summary, description, github_url, demo_url, cover_image_url, is_featured, status, sort_order)
VALUES

-- Portfolio Website（精选，放首页）
(
  'My Portfolio Website',
  'my-portfolio-website',
  'A full-stack portfolio with a private admin dashboard, built with Next.js, TypeScript, and Supabase.',
  'Built this portfolio from scratch as a full-stack project to demonstrate real-world engineering skills. The public site shows projects, skills and contact info. The private /admin dashboard lets me create, edit, delete and publish projects with image uploads — all protected by Supabase Auth and Row Level Security.

Tech challenges solved:
- Infinite redirect loop in admin login — fixed with Next.js route groups
- SSR cookies not available during static build — solved by using two separate Supabase clients
- Image upload size/type validation on the client before hitting storage

Stack: Next.js 16 App Router, TypeScript, Tailwind CSS v4, Supabase (Postgres + Auth + Storage), Vercel.',
  'https://github.com/zhonghan04/My_Porfolio',
  'https://my-porfolio-wongteam.vercel.app',
  '',
  true,
  'published',
  1
),

-- Lucky Draw System
(
  'Customer Receipt Lucky Draw System',
  'customer-lucky-draw-system',
  'Web-based customer registration and receipt upload system for a real-world promotional lucky draw campaign.',
  'A real-world client project — a web application for a promotional lucky draw campaign. Customers register personal details and upload purchase receipts to enter the draw.

My contributions:
- Designed the database schema with Primary/Foreign Keys
- Implemented customer data validation (IC number, phone, email format)
- Built receipt file upload validation (type and size checks)
- Performed QA testing and bug fixing across the full flow

Stack: ASP.NET Web Forms, VB.NET, SQL Server.',
  '',
  '',
  '',
  false,
  'published',
  2
),

-- Library Management System
(
  'Library Management System',
  'library-management-system',
  'Desktop app built with Java Swing to automate book borrowing, returning, fine calculation and user management.',
  'Final Year Project — a fully functional library management desktop application developed individually from requirement analysis through to testing.

Features built:
- Book borrowing and returning with availability tracking
- Automatic fine calculation engine for overdue books
- Role-based access control: Admin vs regular User
- Full CRUD for book catalogue and member records
- UML system design (use case, class, sequence diagrams)

Stack: Java, Java Swing GUI, NetBeans IDE, File-based Data Storage.',
  '',
  '',
  '',
  false,
  'published',
  3
),

-- Student Information System
(
  'Student Information Management System',
  'student-information-system',
  'Relational database solution for managing student records, course enrollments, grades and attendance.',
  'A database design project demonstrating proper relational database architecture and normalization principles.

What I built:
- Full database schema normalized to Third Normal Form (3NF)
- Primary and Foreign Key relationships across student, course, enrollment and attendance tables
- Validation rules to enforce data integrity
- Multi-table queries for grade and attendance reporting
- Team coordination and documentation

Stack: Microsoft Access, SQL, Database Normalization (1NF → 3NF), Referential Integrity.',
  '',
  '',
  '',
  false,
  'published',
  4
),

-- AEON Shopping System
(
  'AEON Online Shopping System',
  'aeon-shopping-system',
  'Console-based e-commerce platform in C++ with member login, product browsing, cart management and checkout.',
  'A C++ console application simulating an e-commerce platform, focusing on data structures, file I/O and modular programming.

Features:
- Member registration and login with file-based persistence (.txt)
- Product catalogue browsing with categories
- Shopping cart management with price calculations
- Checkout and order summary
- Comprehensive input validation

My role focused on thorough testing and debugging across all modules, ensuring edge cases were handled correctly.

Stack: C++, Structs for member storage, File Handling, Control Flow, Modular Functions.',
  '',
  '',
  '',
  false,
  'published',
  5
)
ON CONFLICT (slug) DO NOTHING;

-- 3. 确保 tags 存在
INSERT INTO tags (name) VALUES
  ('Next.js'), ('TypeScript'), ('React'), ('Supabase'), ('Tailwind CSS'),
  ('ASP.NET'), ('VB.NET'), ('SQL Server'),
  ('Java'), ('Java Swing'),
  ('Microsoft Access'), ('SQL'),
  ('C++')
ON CONFLICT (name) DO NOTHING;

-- 4. 给 Portfolio 项目加标签
INSERT INTO project_tags (project_id, tag_id)
SELECT p.id, t.id FROM projects p, tags t
WHERE p.slug = 'my-portfolio-website'
  AND t.name IN ('Next.js', 'TypeScript', 'React', 'Supabase', 'Tailwind CSS')
ON CONFLICT DO NOTHING;

-- 给 Lucky Draw 加标签
INSERT INTO project_tags (project_id, tag_id)
SELECT p.id, t.id FROM projects p, tags t
WHERE p.slug = 'customer-lucky-draw-system'
  AND t.name IN ('ASP.NET', 'VB.NET', 'SQL Server')
ON CONFLICT DO NOTHING;

-- 给 Library Management 加标签
INSERT INTO project_tags (project_id, tag_id)
SELECT p.id, t.id FROM projects p, tags t
WHERE p.slug = 'library-management-system'
  AND t.name IN ('Java', 'Java Swing')
ON CONFLICT DO NOTHING;

-- 给 Student Info 加标签
INSERT INTO project_tags (project_id, tag_id)
SELECT p.id, t.id FROM projects p, tags t
WHERE p.slug = 'student-information-system'
  AND t.name IN ('Microsoft Access', 'SQL')
ON CONFLICT DO NOTHING;

-- 给 AEON Shopping 加标签
INSERT INTO project_tags (project_id, tag_id)
SELECT p.id, t.id FROM projects p, tags t
WHERE p.slug = 'aeon-shopping-system'
  AND t.name IN ('C++')
ON CONFLICT DO NOTHING;

# tenban-site

Web cá nhân song ngữ (Tiếng Việt / English) dựng bằng [Astro](https://astro.build), giao diện theo mockup đã chốt.
Repo này vừa là web, vừa là một project trong portfolio: nhà tuyển dụng có thể đọc code, xem pipeline CI và lịch sử commit.

Làm lần lượt từng bước bên dưới. Mỗi bước có phần **Bạn học được** để biết mình vừa luyện kỹ năng gì.

## Bước 0: Cài công cụ (làm một lần)

| Công cụ | Tải ở đâu | Kiểm tra đã cài |
|---|---|---|
| Git | <https://git-scm.com> | `git --version` |
| Node.js 22 LTS | <https://nodejs.org> | `node -v` (ra `v22.x`) |
| VS Code | <https://code.visualstudio.com> | Mở VS Code, cài các extension được gợi ý khi mở thư mục này |

Trên Windows, chạy lệnh trong **PowerShell** hoặc **Git Bash**. Trên Mac, dùng **Terminal**. Các lệnh dưới đây giống nhau trên cả hai.

Khai báo tên và email cho Git (email nên trùng với email tài khoản GitHub):

```bash
git config --global user.name "Tên Của Bạn"  #toan.vo
git config --global user.email "you@example.com" #blux1409@gmail.com
```

## Bước 1: Chạy web trên máy

```bash
cd tenban-site
npm install
npm run dev
```

Mở <http://localhost:4321/vi/> trên trình duyệt. Sửa file nào, trình duyệt tự tải lại. Dừng server: bấm `Ctrl + C`.

`npm install` tạo ra file `package-lock.json`. **Phải commit file này**, vì CI dùng `npm ci` và cần nó để cài đúng phiên bản.

Bạn học được: Node.js, npm, dev server, package lock.

## Bước 2: Điền thông tin của bạn

1. Mở `src/site.config.ts` và sửa tên, handle, email, GitHub, LinkedIn.
2. Mở `src/i18n/ui.ts` và sửa câu giới thiệu (`hero.intro`) cùng vị trí bạn tìm (`cta.title`) cho cả `vi` và `en`.
3. Mở `src/pages/[lang]/about.astro` và thay các chỗ `[...]` bằng kinh nghiệm thật.
4. Đặt CV vào `public/cv/` với tên `cv-vi.pdf` và `cv-en.pdf`. Sau đó xóa dòng `--exclude 'cv-(vi|en)\.pdf'` trong `.github/workflows/ci.yml`.

Không đưa số điện thoại, địa chỉ nhà hay bất kỳ thông tin nội bộ nào của công ty lên web.

## Bước 3: Viết bài mới

Tạo file Markdown trong `src/content/blog/vi/` (bài tiếng Việt) hoặc `src/content/blog/en/` (bài tiếng Anh). Tên file chính là đường dẫn của bài: `vlan-lab.md` sẽ thành `/vi/blog/vlan-lab/`.

```markdown
---
title: "Lab VLAN đầu tiên trên MikroTik"
description: "Chia mạng nhà thành 3 VLAN: máy chính, IoT, khách."
date: 2027-01-05
lang: vi
category: network        # network | system | devops | helpdesk
tags: [network, homelab] # chữ thường, không dấu cách
translationKey: vlan-lab # đặt giống nhau ở bản vi và en để nút VI/EN tìm được nhau
draft: false             # true = chỉ hiện khi chạy dev, chưa xuất bản
---

## Bối cảnh

Nội dung bài...
```

Gợi ý khung một bài kỹ thuật: **Bối cảnh → Cách hoạt động → Các bước → Kiểm tra → Mình học được gì**. Xem bài mẫu `src/content/blog/vi/cloudflare-tunnel.md`.

Có thể viết bài chỉ bằng một ngôn ngữ. Nút VI/EN sẽ đưa người đọc về trang Blog của ngôn ngữ kia.

Bạn học được: Markdown, frontmatter, schema dữ liệu (xem `src/content.config.ts`).

## Bước 4: Đưa code lên GitHub

1. Tạo repo mới trên GitHub, đặt tên `tenban-site`. Để trống, không tick "Add a README".
2. Chạy:

```bash
git init
git add .
git commit -m "Khởi tạo web cá nhân bằng Astro"
git branch -M main
git remote add origin https://github.com/<tên-github>/tenban-site.git
git push -u origin main
```

Vào tab **Actions** của repo để xem workflow **CI** chạy. Có dấu tick xanh là đạt: Markdown đúng chuẩn, build thành công, không có link chết.

Bạn học được: Git, GitHub, GitHub Actions (đọc `.github/workflows/ci.yml`, mỗi bước đều có chú thích).

## Bước 5: Deploy lên Cloudflare Pages

1. Tạo tài khoản miễn phí tại <https://dash.cloudflare.com>.
2. Vào **Workers & Pages → Create application → Pages → Connect to Git**, rồi chọn repo `tenban-site`.
3. Build settings:
   - Framework preset: `Astro`
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22`
4. Bấm **Save and Deploy**. Vài phút sau web chạy ở địa chỉ `https://<tên-project>.pages.dev`.

Từ đây, mỗi lần `git push` lên `main`, Cloudflare tự build và deploy bản mới. Mở Pull Request thì có thêm một bản preview riêng.

Giao diện Cloudflare thay đổi theo thời gian và có thể gợi ý dùng Workers. Với web tĩnh như này, chọn Pages là đủ. Nếu tên nút khác đi, xem hướng dẫn mới nhất ở <https://developers.cloudflare.com/pages/framework-guides/astro/>.

Bạn học được: CD, build/output, biến môi trường, preview deployment.

## Bước 6: Gắn domain riêng

1. Mua domain, ví dụ qua Cloudflare Registrar ngay trong dashboard.
2. Vào Pages project, mở **Custom domains → Set up a custom domain**. HTTPS được cấp tự động.
3. Sửa `site` trong `astro.config.mjs` thành domain thật, rồi commit và push.

Bạn học được: DNS, chứng chỉ TLS.

## Cấu trúc thư mục

```text
tenban-site/
├── .github/workflows/ci.yml     # CI: lint Markdown → build → check link
├── public/                      # file tĩnh: favicon, CV, ảnh (public/images/)
├── src/
│   ├── site.config.ts           # thông tin cá nhân
│   ├── content.config.ts        # khuôn (schema) cho bài viết và project
│   ├── content/
│   │   ├── blog/vi/*.md         # bài tiếng Việt
│   │   ├── blog/en/*.md         # bài tiếng Anh
│   │   └── projects.json        # danh sách project (song ngữ)
│   ├── i18n/ui.ts               # chữ cố định của giao diện, vi + en
│   ├── lib/posts.ts             # hàm dùng chung: lấy bài, tạo link, thời gian đọc
│   ├── styles/global.css        # màu, font, style chung (sửa màu ở :root)
│   ├── layouts/BaseLayout.astro # khung trang: head, header, footer
│   ├── components/              # Header, Footer, PostRow, ProjectCard
│   └── pages/
│       ├── 404.astro
│       └── [lang]/              # mọi trang đều có bản /vi/ và /en/
│           ├── index.astro      # trang chủ
│           ├── about.astro      # About + CV
│           ├── projects.astro
│           ├── blog/index.astro # danh sách bài
│           ├── blog/[...slug].astro # trang một bài
│           └── tags/[tag].astro # bài theo tag, chuyên mục, homelab
└── astro.config.mjs             # cấu hình Astro (domain, redirect / → /vi/)
```

## Lỗi hay gặp

| Triệu chứng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| Build báo lỗi frontmatter, ví dụ `date: Expected date` | Thiếu trường hoặc sai định dạng trong đầu bài | So với khuôn ở Bước 3, ngày viết dạng `YYYY-MM-DD` |
| CI đỏ ở bước `npm ci` | Chưa commit `package-lock.json` | Chạy `npm install`, commit file lock, push lại |
| CI đỏ ở bước Lint Markdown | Sai chuẩn Markdown, ví dụ thiếu dòng trống quanh tiêu đề | Chạy `npm run lint:md` trên máy để xem dòng lỗi |
| CI đỏ ở bước Check links | Link nội bộ trỏ tới trang không tồn tại | Đọc log để biết link nào, sửa lại đường dẫn |
| Bài mới không hiện trên web | Bài để `draft: true` | Đổi thành `draft: false` |

## Việc tiếp theo

- [ ] Viết 3 bài đầu (network, system, helpdesk) và 2 project homelab.
- [ ] Thêm ảnh sơ đồ cho project: đặt vào `public/images/` rồi khai báo `"image": "/images/ten-anh.png"` trong `projects.json`.
- [ ] Giai đoạn homelab: chạy bản mirror bằng Docker + Caddy trên PC ở nhà, đưa ra Internet qua Cloudflare Tunnel.

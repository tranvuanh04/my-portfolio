# 🚀 Portfolio — Trần Vũ Anh | Full-stack Developer

Portfolio cá nhân được xây dựng với **Next.js 15**, phong cách **Dark Glassmorphism + Gradient Neon**.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![CSS Modules](https://img.shields.io/badge/CSS-Modules-blue?style=flat-square&logo=css3)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-purple?style=flat-square)

---

## ✨ Tính năng

- 🌙 **Dark mode** chủ đạo với hiệu ứng Glassmorphism
- 🌈 **Gradient Neon** trên text, borders, và buttons
- 🌐 **Song ngữ VI/EN** — chuyển đổi ngôn ngữ liền mạch
- 📱 **Responsive** — mobile, tablet, desktop
- ⚡ **Animations mượt mà** với Framer Motion
- 🔍 **SEO tối ưu** — metadata, Open Graph, semantic HTML
- 📂 **Data-driven** — dữ liệu tách riêng trong `/data`, dễ cập nhật
- 🏷️ **Tech Stack Badges** tự động phân màu theo category
- 🗂️ **Project Filter** — lọc theo Frontend / Full-stack / Mobile
- 📄 **Load More** — không giới hạn số lượng projects
- 📊 **Case Study style** — mỗi project có vai trò, kết quả đạt được
- ⏰ **Timeline** cho Experience & Education

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| UI | React 19 |
| Styling | CSS Modules (Vanilla CSS) |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Inter + JetBrains Mono (Google Fonts) |

---

## 📁 Cấu trúc dự án

```
portfolio/
├── app/
│   ├── layout.js          # Root layout + SEO + LanguageProvider
│   ├── page.js             # Trang chính (ghép tất cả sections)
│   └── globals.css          # Design System (tokens, utilities, animations)
├── components/
│   ├── Navbar.js            # Navigation bar (glassmorphism, mobile menu)
│   ├── Footer.js            # Footer (copyright, back to top)
│   ├── SectionHeading.js    # Tiêu đề section (gradient text)
│   ├── TechBadge.js         # Badge công nghệ (auto color-code)
│   ├── ProjectCard.js       # Card dự án (thumbnail, tags, links)
│   └── sections/
│       ├── HeroSection.js       # Hero (tên, role, CTA)
│       ├── AboutSection.js      # Giới thiệu bản thân
│       ├── SkillsSection.js     # Kỹ năng (grid categorized)
│       ├── ProjectsSection.js   # Dự án (filter + load more)
│       ├── ExperienceSection.js # Kinh nghiệm (timeline)
│       └── ContactSection.js    # Liên hệ (form + info)
├── context/
│   └── LanguageContext.js   # Context chuyển đổi ngôn ngữ VI/EN
├── data/
│   ├── personal.js          # Thông tin cá nhân (tên, email, socials)
│   ├── skills.js            # Danh sách kỹ năng
│   ├── projects.js          # Danh sách dự án
│   ├── experience.js        # Kinh nghiệm & học vấn
│   └── translations.js     # Bản dịch VI/EN
└── public/
    ├── projects/            # Ảnh screenshot dự án
    ├── avatar.jpg           # Ảnh đại diện
    └── resume.pdf           # File CV
```

---

## 🚀 Hướng dẫn chạy

### Yêu cầu
- Node.js >= 18
- npm >= 9

### Cài đặt & chạy

```bash
# Clone repository
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem kết quả.

### Build production

```bash
npm run build
npm start
```

---

## 📝 Cách cập nhật nội dung

### Thêm project mới

Mở file `data/projects.js` và thêm object mới vào mảng `projects`:

```javascript
{
  id: "my-new-project",
  title: "Tên Project",
  shortDescription: {
    vi: "Mô tả tiếng Việt",
    en: "English description",
  },
  role: "Full-stack Developer",
  category: "fullstack",  // fullstack | frontend | mobile
  featured: true,
  year: "2025",
  thumbnail: "/projects/my-project.png",
  techStack: ["React", "Node.js", "PostgreSQL"],
  liveUrl: "https://my-project.vercel.app",
  githubUrl: "https://github.com/username/my-project",
  results: {
    vi: ["Kết quả 1", "Kết quả 2"],
    en: ["Result 1", "Result 2"],
  },
}
```

### Cập nhật thông tin cá nhân

Chỉnh sửa file `data/personal.js` — tên, email, socials, stats.

### Thêm ảnh đại diện

Thay file `public/avatar.jpg` bằng ảnh của bạn.

### Thêm CV

Đặt file CV vào `public/resume.pdf`.

---

## 🎨 Design System

### Color Palette

| Color | Hex | Dùng cho |
|-------|-----|----------|
| Background | `#06060b` | Nền chính |
| Surface | `#0d0d16` | Card, section |
| Cyan | `#00f5d4` | Primary accent |
| Purple | `#7b2ff7` | Secondary accent |
| Pink | `#f72585` | Tertiary accent |
| Text | `#f0f0f5` | Text chính |
| Muted | `#8888a0` | Text phụ |

### Glassmorphism

```css
background: rgba(255, 255, 255, 0.025);
backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.06);
```

---

## 📄 License

MIT License — Tự do sử dụng và chỉnh sửa.

---

## 📬 Liên hệ

- **Email**: your.email@example.com
- **GitHub**: [github.com/yourusername](https://github.com/yourusername)
- **LinkedIn**: [linkedin.com/in/yourusername](https://linkedin.com/in/yourusername)

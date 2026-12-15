// Mọi câu chữ cố định của giao diện, theo từng ngôn ngữ.
// Thêm một chuỗi mới: thêm cùng một key vào cả "vi" và "en".
export const languages = { vi: 'Tiếng Việt', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'vi';

export const ui = {
  vi: {
    'nav.blog': 'Blog',
    'nav.projects': 'Projects',
    'nav.homelab': 'Homelab',
    'nav.about': 'About',
    'nav.label': 'Menu chính',
    'lang.label': 'Ngôn ngữ',
    'hero.greeting': 'Xin chào, mình là',
    'hero.intro':
      'Mình làm IT Support và đang học lên System, Network và DevOps. Ở đây mình ghi lại từng bài lab, từng sự cố đã xử lý và những gì rút ra được.',
    'hero.cv': 'Về mình',
    'hero.blog': 'Đọc blog →',
    'topics.title': 'Mình viết về',
    'topics.more': 'Xem bài →',
    'topic.network': 'VLAN, VPN, firewall, Wi‑Fi: từ bài lab đến sự cố thật.',
    'topic.system': 'Linux, Windows Server, ảo hóa, backup và giám sát.',
    'topic.devops': 'Git, Docker, CI/CD, IaC: tự động hóa việc lặp lại.',
    'topic.helpdesk': 'Hỗ trợ user, ghi ticket, viết hướng dẫn dễ hiểu.',
    'posts.latest': 'Bài mới nhất',
    'posts.all': 'Tất cả bài →',
    'posts.empty': 'Chưa có bài nào.',
    'projects.title': 'Projects',
    'projects.repo': 'Repo',
    'projects.post': 'Bài viết',
    'cta.title': 'Cùng trao đổi nhé',
    'cta.text':
      'Bạn cũng đang làm hoặc đang học IT, network, system hay DevOps? Cứ nhắn mình qua email hoặc LinkedIn để trao đổi kinh nghiệm.',
    'cta.cv': 'Tải CV (PDF)',
    'post.readTime': 'phút đọc',
    'post.toc': 'TRONG BÀI',
    'post.otherLang': 'Read in English →',
    'post.prev': '← Bài trước',
    'post.next': 'Bài sau →',
    'post.edit': 'Thấy sai? Sửa bài này trên GitHub →',
    'blog.title': 'Blog',
    'blog.intro': 'Ghi chép trong quá trình học network, system, DevOps và helpdesk.',
    'tag.title': 'Bài có tag',
    'about.title': 'Về mình',
  },
  en: {
    'nav.blog': 'Blog',
    'nav.projects': 'Projects',
    'nav.homelab': 'Homelab',
    'nav.about': 'About',
    'nav.label': 'Main menu',
    'lang.label': 'Language',
    'hero.greeting': "Hi, I'm",
    'hero.intro':
      'I work in IT Support and I am growing into System, Network and DevOps. I write down every lab, every incident I handle and what I learn from it.',
    'hero.cv': 'About me',
    'hero.blog': 'Read the blog →',
    'topics.title': 'What I write about',
    'topics.more': 'Read posts →',
    'topic.network': 'VLAN, VPN, firewall, Wi‑Fi: from lab to real incidents.',
    'topic.system': 'Linux, Windows Server, virtualization, backup, monitoring.',
    'topic.devops': 'Git, Docker, CI/CD, IaC: automating the boring parts.',
    'topic.helpdesk': 'Supporting users, ticketing, writing clear how-tos.',
    'posts.latest': 'Latest posts',
    'posts.all': 'All posts →',
    'posts.empty': 'No posts yet.',
    'projects.title': 'Projects',
    'projects.repo': 'Repo',
    'projects.post': 'Write-up',
    'cta.title': "Let's connect",
    'cta.text':
      'Working on or learning IT, networking, systems or DevOps too? Drop me a line by email or LinkedIn to swap notes.',
    'cta.cv': 'Download CV (PDF)',
    'post.readTime': 'min read',
    'post.toc': 'ON THIS PAGE',
    'post.otherLang': 'Đọc bản tiếng Việt →',
    'post.prev': '← Previous',
    'post.next': 'Next →',
    'post.edit': 'Spotted a mistake? Edit this post on GitHub →',
    'blog.title': 'Blog',
    'blog.intro': 'Notes from learning network, system, DevOps and helpdesk.',
    'tag.title': 'Posts tagged',
    'about.title': 'About me',
  },
} as const;

export type UiKey = keyof (typeof ui)['vi'];

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'vi' ? 'en' : 'vi';
}

/** "/vi/blog/" -> "/en/blog/" */
export function switchLangPath(pathname: string, to: Lang): string {
  return pathname.replace(/^\/(vi|en)(?=\/|$)/, `/${to}`);
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}
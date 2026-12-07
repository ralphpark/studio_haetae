const EMAIL = "hello@haetae.studio";
const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/studiohaetae/" },
  { label: "Threads", href: "https://www.threads.com/@studiohaetae" },
];

export function Footer() {
  // 아래 여백(pb-32)은 우하단 채팅 버튼에 메일 주소가 가리지 않게
  return (
    <footer className="w-full pt-12 pb-32 px-6 border-t border-white/10 mt-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-2 items-center md:items-start">
          <span className="text-xl font-bold tracking-tighter text-white">
            STUDIO HAETAE
          </span>
          <span className="text-sm text-white/50">
            Guardians of Innovation, Architects of Scale.
          </span>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-6 text-sm font-medium text-white/60">
          {SOCIAL.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              {s.label}
            </a>
          ))}
          <a href={`mailto:${EMAIL}`} className="font-mono hover:text-white transition-colors">
            {EMAIL}
          </a>
        </div>
      </div>
    </footer>
  );
}

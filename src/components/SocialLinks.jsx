import { Instagram, MessageCircle, Send } from 'lucide-react';

const socialLinks = [
  {
    label: 'WhatsApp',
    href: 'https://wa.me/77479059465',
    Icon: MessageCircle,
  },
  {
    label: 'Telegram',
    href: 'tg://resolve?phone=77479059465',
    Icon: Send,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/asiljin/',
    Icon: Instagram,
  },
];

export default function SocialLinks({ compact = false, iconOnly = false }) {
  if (iconOnly) {
    return (
      <div className="flex items-center justify-center gap-2">
        {socialLinks.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white/60 text-ink/55 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-ink/15 hover:bg-white hover:text-ink focus:outline-none focus:ring-4 focus:ring-[#ead2d8]"
            aria-label={label}
          >
            <Icon size={17} strokeWidth={1.8} />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`grid gap-3 ${compact ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1'}`}>
      {socialLinks.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="soft-button"
          aria-label={label}
        >
          <Icon size={20} strokeWidth={1.8} />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}

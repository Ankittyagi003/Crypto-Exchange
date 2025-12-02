import { Twitter, Youtube, Send, MessageCircle, Github, Linkedin } from 'lucide-react';

export default function CommunitySection() {
  const socials = [
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: MessageCircle, label: 'Discord', href: '#' },
    { icon: Send, label: 'Telegram', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
    { icon: Github, label: 'GitHub', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
          Join Our Community
        </h2>
        <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12">
          Connect with millions of traders and crypto enthusiasts around the world
        </p>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                className="flex items-center justify-center w-16 h-16 rounded-full border-2 border-gray-300 hover:border-emerald-500 hover:text-emerald-500 transition-colors"
                title={social.label}
              >
                <Icon size={24} />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
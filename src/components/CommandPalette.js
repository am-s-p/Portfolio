import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  CornerDownLeft,
  Briefcase,
  Code2,
  Cpu,
  GraduationCap,
  Mail,
  Sun,
  Moon,
  Github,
  Linkedin,
  ExternalLink,
  Copy,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function CommandPalette({
  isOpen,
  onClose,
  isDark,
  onToggleTheme,
  onCopyEmail,
  onSelectSkill,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = [
    {
      id: 'nav-projects',
      title: 'Jump to Projects',
      subtitle: 'ForgeAI, Blockchain Voting, Natter, Advocates of Hyderabad',
      category: 'Navigation',
      icon: Code2,
      run: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'nav-experience',
      title: 'Jump to Experience',
      subtitle: 'Cognizant (Platform Developer) & NATIVEDEFENCE',
      category: 'Navigation',
      icon: Briefcase,
      run: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'nav-skills',
      title: 'Jump to Interactive Skills',
      subtitle: 'Filter projects & experience by clicking any technology',
      category: 'Navigation',
      icon: Cpu,
      run: () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'nav-education',
      title: 'Jump to Education',
      subtitle: 'Vellore Institute of Technology (B.Tech CS)',
      category: 'Navigation',
      icon: GraduationCap,
      run: () => {
        document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'nav-contact',
      title: 'Hire Me / Dispatch Message',
      subtitle: 'Open contact section & message packet form',
      category: 'Navigation',
      icon: Mail,
      run: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'act-theme',
      title: `Switch to ${isDark ? 'Light' : 'Dark'} Mode`,
      subtitle: 'Toggle Neo-Brutalist color scheme',
      category: 'Quick Actions',
      icon: isDark ? Sun : Moon,
      run: () => onToggleTheme(),
    },
    {
      id: 'act-email',
      title: `Copy Email (${PORTFOLIO_DATA.profile.email})`,
      subtitle: 'Copy email address to clipboard',
      category: 'Quick Actions',
      icon: Copy,
      run: () => onCopyEmail(),
    },
    {
      id: 'act-filter-java',
      title: 'Highlight Skill: Java & Spring Boot',
      subtitle: 'Cross-highlight all Java projects & experience',
      category: 'Skill Spotlight',
      icon: Cpu,
      run: () => {
        onSelectSkill('Java');
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'act-filter-react',
      title: 'Highlight Skill: React.js',
      subtitle: 'Cross-highlight all React full-stack projects',
      category: 'Skill Spotlight',
      icon: Cpu,
      run: () => {
        onSelectSkill('React.js');
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'ext-github',
      title: 'Open GitHub (@am-s-p)',
      subtitle: PORTFOLIO_DATA.profile.github,
      category: 'External Links',
      icon: Github,
      run: () => window.open(PORTFOLIO_DATA.profile.github, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'ext-linkedin',
      title: 'Open LinkedIn Profile',
      subtitle: PORTFOLIO_DATA.profile.linkedin,
      category: 'External Links',
      icon: Linkedin,
      run: () => window.open(PORTFOLIO_DATA.profile.linkedin, '_blank', 'noopener,noreferrer'),
    },
    ...PORTFOLIO_DATA.projects.map((p) => ({
      id: `prj-${p.id}`,
      title: `Project: ${p.title}`,
      subtitle: p.tech.join(' • '),
      category: 'Projects',
      icon: ExternalLink,
      run: () => {
        window.open(p.live || p.github, '_blank', 'noopener,noreferrer');
      },
    })),
  ];

  const filtered = actions.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-zinc-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl border-2 border-zinc-900 dark:border-zinc-200 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-[8px_8px_0px_0px_#10b981] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center px-4 py-3 border-b-2 border-zinc-900 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950">
          <Search className="w-4 h-4 text-emerald-500 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search projects, skills, links..."
            className="w-full bg-transparent font-mono text-sm focus:outline-none placeholder-zinc-500"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action Results */}
        <div className="max-h-80 overflow-y-auto divide-y divide-zinc-200 dark:divide-zinc-800">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-zinc-500">
              No matching commands found for "{query}".
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors ${isSelected
                      ? 'bg-emerald-400 text-zinc-950'
                      : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                    }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 border ${isSelected
                          ? 'border-zinc-950 bg-zinc-950 text-emerald-400'
                          : 'border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800'
                        }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <div className="font-mono text-xs sm:text-sm font-bold truncate">
                        {item.title}
                      </div>
                      <div
                        className={`font-mono text-[11px] truncate ${isSelected ? 'text-zinc-800' : 'text-zinc-500 dark:text-zinc-400'
                          }`}
                      >
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase border ${isSelected
                          ? 'border-zinc-950 bg-amber-300 text-zinc-950'
                          : 'border-zinc-300 dark:border-zinc-700 text-zinc-500'
                        }`}
                    >
                      {item.category}
                    </span>
                    <CornerDownLeft className="w-3.5 h-3.5 opacity-75" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hint */}
        <div className="px-4 py-2 border-t-2 border-zinc-900 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 flex items-center justify-between font-mono text-[11px] text-zinc-500">
          <span>↑↓ to navigate • ENTER to execute</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}


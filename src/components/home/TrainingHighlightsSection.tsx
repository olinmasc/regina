'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  GraduationCap,
  Handshake,
  Heart,
  Laptop,
  Lightbulb,
  Quote,
  Shirt,
  Users,
  Utensils,
  Wrench,
} from 'lucide-react';
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
  TabPillGlide,
} from '@/components/motion';

type TrainingTab = 'communication' | 'workplace' | 'format';

const FOCUS_AREAS = [
  {
    title: 'Campus to Corporate',
    icon: GraduationCap,
  },
  {
    title: 'Interview Readiness',
    icon: Briefcase,
  },
  {
    title: 'Professional Etiquette',
    icon: Handshake,
  },
  {
    title: 'Fine Dining Etiquette for Business Meetings',
    icon: Utensils,
  },
  {
    title: 'Wardrobe Auditing & Capsule Wardrobe for Professionals',
    icon: Shirt,
  },
  {
    title: 'Raising Self-Esteem',
    icon: Heart,
  },
];

const COMMUNICATION_TOPICS = [
  'Positive first impressions & the 7-second rule',
  'Executive presence',
  'Body language & non-verbal communication',
  'Vocal communication',
  'Presentation skills & public speaking',
  'Building a powerful personal brand',
  'Corporate grooming & hygiene standards',
  'Corporate dress code & policy',
  'Fine dining etiquette',
];

const WORKPLACE_TOPICS = [
  'Business & workplace etiquette',
  'Leadership & effective team management',
  'Managing conflict at the workplace',
  'Emotional intelligence & empathy',
  'Interpersonal skills',
  'Goal setting & decision making',
  'Time & stress management',
  'The art of saying no',
  'Selling skills, customer service & excellence',
];

const FORMAT_DETAILS = [
  { icon: Clock, text: 'Half-day or 1-day workshop' },
  { icon: Laptop, text: 'In person or online' },
  { icon: Users, text: 'Small groups to 150+ online' },
];

const APPROACH_PILLARS = [
  { icon: Wrench, title: 'Practical application' },
  { icon: Lightbulb, title: 'Reflection' },
  { icon: Handshake, title: 'Participation' },
];

const TAILORED_FOR = [
  'Corporate teams',
  'Managers',
  'Client-facing professionals',
  'Campus-to-corporate audiences',
];

const PARTICIPANT_QUOTES = [
  'Superb session, Regina!',
  'Good session Regina!! Wonderfully done.',
  'Very well done Regina... good session!!!',
  'Thank you Regina, wonderful session.',
];

export function TrainingHighlightsSection() {
  const [activeTab, setActiveTab] = useState<TrainingTab>('communication');

  return (
    <section
      aria-label="Training areas and participant feedback"
      className="border-b border-line bg-cream"
    >
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 md:py-16">
        {/* 1. Image, Etiquette & Career Readiness */}
        <div>
          <FadeUp>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
              What Regina Teaches
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-ink sm:text-4xl">
              Image, etiquette &amp; career readiness
            </h2>
          </FadeUp>

          <StaggerContainer
            stagger={0.05}
            className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {FOCUS_AREAS.map(({ title, icon: Icon }) => (
              <StaggerItem key={title}>
                <div className="flex h-full items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/45">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-blush text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="font-serif text-lg font-medium leading-snug text-ink sm:text-xl">
                    {title}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* 2. Corporate Training Curriculum & Format Tabs */}
        <div className="rounded-3xl border border-line bg-surface p-5 sm:p-8">
          <FadeUp>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                  For Teams, Banks &amp; Institutions
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-medium text-ink sm:text-3xl">
                  Corporate training: key areas &amp; format
                </h2>
              </div>

              <TabPillGlide<TrainingTab>
                layoutId="home-training-tabs"
                size="sm"
                ariaLabel="Corporate training topics"
                value={activeTab}
                onChange={setActiveTab}
                options={[
                  { id: 'communication', label: 'Communication & Presence' },
                  { id: 'workplace', label: 'Workplace & People Skills' },
                  { id: 'format', label: 'Format & Approach' },
                ]}
              />
            </div>
          </FadeUp>

          <div className="mt-6 border-t border-line pt-6">
            {activeTab === 'communication' && (
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {COMMUNICATION_TOPICS.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2.5 rounded-xl bg-cream/70 px-4 py-3 text-sm text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'workplace' && (
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {WORKPLACE_TOPICS.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2.5 rounded-xl bg-cream/70 px-4 py-3 text-sm text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'format' && (
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <h3 className="font-serif text-xl font-medium text-ink">
                    Executive Presence for Client-Facing Teams
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    Designed for banks, wealth managers and financial services
                    teams — tailored to your audience and goals.
                  </p>
                  <div className="space-y-2.5">
                    {FORMAT_DETAILS.map(({ icon: Icon, text }) => (
                      <div
                        key={text}
                        className="flex items-center gap-3 rounded-xl bg-blush/40 px-4 py-2.5 text-sm font-medium text-ink"
                      >
                        <Icon className="h-4 w-4 flex-shrink-0 text-accent" />
                        <span>{text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-serif text-xl font-medium text-ink">
                    Training approach
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {APPROACH_PILLARS.map(({ icon: Icon, title }) => (
                      <span
                        key={title}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3.5 py-1.5 text-xs font-medium text-ink"
                      >
                        <Icon className="h-3.5 w-3.5 text-accent" />
                        <span>{title}</span>
                      </span>
                    ))}
                  </div>
                  <div className="pt-1">
                    <p className="text-xs font-medium uppercase tracking-wider text-muted">
                      Programs tailored for
                    </p>
                    <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {TAILORED_FOR.map((aud) => (
                        <li
                          key={aud}
                          className="flex items-center gap-2 text-sm text-ink"
                        >
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-accent" />
                          <span>{aud}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3. Real Participant Feedback (Edelweiss Mutual Fund Chat) */}
        <div className="rounded-3xl border border-line bg-blush/35 p-6 sm:p-8">
          <FadeUp>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                  What participants say
                </p>
                <h2 className="mt-1 font-serif text-2xl font-medium text-ink sm:text-3xl">
                  First Impression session
                </h2>
              </div>
              <p className="text-sm text-muted">
                Edelweiss Mutual Fund · 160 participants online
              </p>
            </div>
          </FadeUp>

          <StaggerContainer
            stagger={0.05}
            className="mt-6 grid gap-3.5 sm:grid-cols-2"
          >
            {PARTICIPANT_QUOTES.map((quote) => (
              <StaggerItem key={quote}>
                <blockquote className="flex h-full items-start gap-3 rounded-2xl border border-line bg-surface p-4 sm:p-5">
                  <Quote className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent/70" />
                  <p className="font-serif text-lg italic leading-snug text-ink sm:text-xl">
                    {quote}
                  </p>
                </blockquote>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <p className="mt-4 text-xs text-muted">
            Feedback from the live session chat
          </p>
        </div>
      </div>
    </section>
  );
}

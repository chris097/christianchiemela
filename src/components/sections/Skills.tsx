import React from 'react';
import Reveal from '@/components/Reveal';
import { skills } from '@/helpers/data';

const Skills = () => (
  <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
    {skills.map((group, i) => (
      <Reveal key={group.group} delay={i * 80} className="bg-ink p-6 md:p-8">
        <h3 className="eyebrow !text-zinc-400">{group.group}</h3>
        <ul className="mt-5 flex flex-wrap gap-2">
          {group.items.map((item) => (
            <li key={item} className="chip text-sm">
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    ))}
  </div>
);

export default Skills;

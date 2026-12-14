import React, { ReactNode } from 'react';
import Reveal from '@/components/Reveal';

type Props = {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  id?: string;
};

const SectionHeading = ({ index, eyebrow, title, description, action, id }: Props) => (
  <Reveal className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
    <div className="max-w-2xl">
      <p className="eyebrow">
        {index && <span className="mr-3 text-accent">{index}</span>}
        {eyebrow}
      </p>
      <h2 id={id} className="mt-4 text-3xl font-medium tracking-tight md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed md:text-lg">{description}</p>}
    </div>
    {action}
  </Reveal>
);

export default SectionHeading;

import React from 'react';
import type { Section } from '../types.js';

export function SectionCard({
  section,
  onClick,
}: {
  section: Section;
  onClick?: (section: Section) => void;
}) {
  return (
    <div
      className={`section ${section.layer}`}
      style={{
        position: 'absolute',
        left: section.position.x,
        top: section.position.y,
      }}
      onClick={onClick ? () => onClick(section) : undefined}
    >
      <h2>{section.title}</h2>
      {section.subtitle && <div className="subtitle">{section.subtitle}</div>}
      <pre dangerouslySetInnerHTML={{ __html: section.contentHtml }} />
    </div>
  );
}

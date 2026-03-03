import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { extractSections, inferLayer } from '../src/extractor.js';

function fixture(name: string): string {
  return readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf-8');
}

describe('extractSections', () => {
  it('extracts sections from sample markdown', () => {
    const sections = extractSections(fixture('sample.md'));
    expect(sections).toHaveLength(3);
  });

  it('captures heading as title', () => {
    const sections = extractSections(fixture('sample.md'));
    expect(sections[0].title).toBe('1. The Big Picture');
    expect(sections[1].title).toBe('2. Message Lifecycle');
    expect(sections[2].title).toBe('3. Security Model');
  });

  it('captures subtitle from text between heading and code block', () => {
    const sections = extractSections(fixture('sample.md'));
    expect(sections[0].subtitle).toBe('How all layers work together.');
    expect(sections[1].subtitle).toBe('The harness processes messages.');
  });

  it('preserves raw content from code blocks', () => {
    const sections = extractSections(fixture('sample.md'));
    expect(sections[0].content).toContain('╔═════════════════════════╗');
    expect(sections[0].content).toContain('LAYER 1');
    expect(sections[1].content).toContain('WhatsApp');
  });

  it('generates contentHtml with syntax highlighting', () => {
    const sections = extractSections(fixture('sample.md'));
    expect(sections[0].contentHtml).toContain('<span');
    expect(sections[0].contentHtml).toContain('class="b"');
  });

  it('assigns layer tags from heading', () => {
    const sections = extractSections(fixture('sample.md'));
    expect(sections[0].layer).toBe('layer-all');
    expect(sections[1].layer).toBe('layer2');
    expect(sections[2].layer).toBe('security');
  });

  it('generates unique IDs', () => {
    const sections = extractSections(fixture('sample.md'));
    const ids = sections.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('handles orphan code block with no heading', () => {
    const md = '```\nsome code\n```';
    const sections = extractSections(md);
    expect(sections).toHaveLength(1);
    expect(sections[0].title).toBe('Section 1');
  });

  it('handles empty markdown', () => {
    const sections = extractSections('');
    expect(sections).toHaveLength(0);
  });

  it('handles markdown with only text (no code blocks)', () => {
    const sections = extractSections('# Hello\n\nJust text, no diagrams.');
    expect(sections).toHaveLength(0);
  });

  it('handles multiple code blocks under different headings', () => {
    const md = '## A\n```\nfirst\n```\n## B\n```\nsecond\n```';
    const sections = extractSections(md);
    expect(sections).toHaveLength(2);
    expect(sections[0].title).toBe('A');
    expect(sections[1].title).toBe('B');
  });
});

describe('inferLayer', () => {
  it('infers layer-all from "Big Picture"', () => {
    expect(inferLayer('The Big Picture')).toBe('layer-all');
  });

  it('infers layer1 from orchestrator headings', () => {
    expect(inferLayer('Layer 1 - Orchestrator')).toBe('layer1');
  });

  it('infers layer2 from harness/lifecycle headings', () => {
    expect(inferLayer('Message Lifecycle')).toBe('layer2');
    expect(inferLayer('IPC Communication')).toBe('layer2');
  });

  it('infers security from failure/security headings', () => {
    expect(inferLayer('Failure Handling')).toBe('security');
    expect(inferLayer('Container Isolation')).toBe('security');
  });

  it('infers hardware from deployment headings', () => {
    expect(inferLayer('Hardware Deployment Map')).toBe('hardware');
  });

  it('infers applied from trading headings', () => {
    expect(inferLayer('Trading Intelligence Platform')).toBe('applied');
  });

  it('returns default for unknown headings', () => {
    expect(inferLayer('Miscellaneous Notes')).toBe('default');
  });
});

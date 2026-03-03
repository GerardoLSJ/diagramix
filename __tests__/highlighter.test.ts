import { describe, it, expect } from 'vitest';
import { highlightContent } from '../src/highlighter.js';

describe('highlightContent', () => {
  it('highlights box-drawing characters', () => {
    const html = highlightContent('┌───┐');
    expect(html).toContain('class="b"');
    expect(html).toContain('┌───┐');
  });

  it('highlights arrows', () => {
    const html = highlightContent('───▶');
    expect(html).toContain('class="b"');
  });

  it('highlights ALL CAPS header lines', () => {
    const html = highlightContent('LAYER 2: HARNESS');
    expect(html).toContain('class="h"');
  });

  it('highlights error tokens', () => {
    const html = highlightContent('status: FAILED');
    expect(html).toContain('class="e"');
    expect(html).toContain('FAILED');
  });

  it('highlights success checkmarks', () => {
    const html = highlightContent('✓ Mount allowed');
    expect(html).toContain('class="s"');
  });

  it('escapes HTML special characters', () => {
    const html = highlightContent('<script>alert("xss")</script>');
    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toContain('<script>');
  });

  it('handles empty string', () => {
    expect(highlightContent('')).toBe('');
  });

  it('preserves whitespace', () => {
    const html = highlightContent('  ┌──┐');
    expect(html).toMatch(/^\s\s/);
  });

  it('handles multi-line content', () => {
    const html = highlightContent('line1\nline2\nline3');
    expect(html.split('\n')).toHaveLength(3);
  });

  it('highlights quoted strings', () => {
    const html = highlightContent('name: "hello world"');
    expect(html).toContain('class="s"');
  });
});

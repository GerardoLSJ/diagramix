import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { generateHtml } from '../src/html-generator.js';

function fixture(name: string): string {
  return readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf-8');
}

describe('generateHtml', () => {
  it('produces valid HTML structure', () => {
    const html = generateHtml(fixture('sample.md'));
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('<html');
    expect(html).toContain('<head>');
    expect(html).toContain('<body>');
    expect(html).toContain('</html>');
  });

  it('contains all section titles in nav pills', () => {
    const html = generateHtml(fixture('sample.md'));
    expect(html).toContain('Big Picture');
    expect(html).toContain('Message Lifecycle');
    expect(html).toContain('Security Model');
  });

  it('contains section content in pre blocks', () => {
    const html = generateHtml(fixture('sample.md'));
    expect(html).toContain('<pre>');
    expect(html).toContain('LAYER 1');
    expect(html).toContain('WhatsApp');
  });

  it('inlines CSS in style tag', () => {
    const html = generateHtml(fixture('sample.md'));
    expect(html).toContain('<style>');
    expect(html).toContain('.section');
    expect(html).toContain('.toolbar');
  });

  it('inlines JS in script tag', () => {
    const html = generateHtml(fixture('sample.md'));
    expect(html).toContain('<script>');
    expect(html).toContain('panX');
    expect(html).toContain('zoom');
  });

  it('applies layer classes to section divs', () => {
    const html = generateHtml(fixture('sample.md'));
    expect(html).toContain('class="section layer-all"');
    expect(html).toContain('class="section layer2"');
    expect(html).toContain('class="section security"');
  });

  it('uses custom title from options', () => {
    const html = generateHtml(fixture('sample.md'), {
      title: 'My Custom Title',
    });
    expect(html).toContain('My Custom Title');
  });

  it('extracts document title from first H1', () => {
    const html = generateHtml(fixture('sample.md'));
    expect(html).toContain('Architecture Overview');
  });

  it('works with empty markdown', () => {
    const html = generateHtml('');
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('</html>');
  });

  it('includes minimap', () => {
    const html = generateHtml(fixture('sample.md'));
    expect(html).toContain('minimap');
    expect(html).toContain('minimap-viewport');
  });

  it('includes help tooltip', () => {
    const html = generateHtml(fixture('sample.md'));
    expect(html).toContain('class="help"');
    expect(html).toContain('Drag');
  });

  it('escapes HTML in titles', () => {
    const md = '## <script>evil</script>\n```\ncode\n```';
    const html = generateHtml(md);
    expect(html).not.toContain('<script>evil');
    expect(html).toContain('&lt;script&gt;');
  });
});

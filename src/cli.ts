#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, basename, dirname } from 'node:path';
import { generateHtml } from './html-generator.js';
import { exec } from 'node:child_process';

const args = process.argv.slice(2);

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(`Usage: diagramix <input.md> [output.html] [--open]

  Generates an interactive HTML viewer from a markdown file with ASCII diagrams.

  Arguments:
    input.md      Path to markdown file containing ASCII diagrams in code blocks
    output.html   Output path (default: same name as input with .html extension)

  Options:
    --open, -o    Open the generated file in the default browser
    --title, -t   Custom title for the viewer
    --help, -h    Show this help message`);
  process.exit(0);
}

// Parse args
let inputPath: string | undefined;
let outputPath: string | undefined;
let shouldOpen = false;
let title: string | undefined;

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--open' || arg === '-o') {
    shouldOpen = true;
  } else if (arg === '--title' || arg === '-t') {
    title = args[++i];
  } else if (!inputPath) {
    inputPath = arg;
  } else if (!outputPath) {
    outputPath = arg;
  }
}

if (!inputPath) {
  console.error('Error: No input file specified');
  process.exit(1);
}

const resolvedInput = resolve(inputPath);

let markdown: string = '';
try {
  markdown = readFileSync(resolvedInput, 'utf-8');
} catch {
  console.error(`Error: Cannot read file "${inputPath}"`);
  process.exit(1);
}

// Default output: same directory, same name, .html extension
if (!outputPath) {
  const dir = dirname(resolvedInput);
  const name = basename(resolvedInput).replace(/\.[^.]+$/, '');
  outputPath = resolve(dir, `${name}.html`);
}

const resolvedOutput = resolve(outputPath);

const html = generateHtml(markdown, { title });
writeFileSync(resolvedOutput, html);

const sizeKb = Math.round(html.length / 1024);
console.log(`Generated: ${resolvedOutput} (${sizeKb} KB)`);

if (shouldOpen) {
  const cmd =
    process.platform === 'darwin'
      ? 'open'
      : process.platform === 'win32'
        ? 'start'
        : 'xdg-open';
  exec(`${cmd} "${resolvedOutput}"`);
}

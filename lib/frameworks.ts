import fs from 'fs';
import path from 'path';
import { Framework } from './types';

const frameworksDir = path.join(process.cwd(), 'lib', 'frameworks');

export async function loadFrameworks(): Promise<Framework[]> {
  try {
    const files = fs.readdirSync(frameworksDir).filter(f => f.endsWith('.md'));

    const frameworks: Framework[] = files.map(file => {
      const filePath = path.join(frameworksDir, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const framework = parseFrameworkMarkdown(content, file);
      return framework;
    });

    return frameworks;
  } catch (error) {
    console.error('Error loading frameworks:', error);
    return [];
  }
}

export async function loadFramework(name: string): Promise<Framework | null> {
  try {
    // Use just the lowercase name (e.g., "addiction" instead of "Addiction Framework")
    const normalizedName = name.toLowerCase();
    const filePath = path.join(frameworksDir, `${normalizedName}.md`);
    const content = fs.readFileSync(filePath, 'utf-8');
    return parseFrameworkMarkdown(content, name);
  } catch (error) {
    console.error(`Error loading framework ${name}:`, error);
    return null;
  }
}

function parseFrameworkMarkdown(content: string, filename: string): Framework {
  const lines = content.split('\n');

  let name = '';
  let description = '';
  let rules: string[] = [];
  let tone = '';
  let structure = '';
  let prompt = '';

  let section = '';
  let currentContent: string[] = [];

  for (const line of lines) {
    if (line.startsWith('# ')) {
      const fullName = line.replace('# ', '').trim();
      // Extract just the first word (e.g., "Addiction" from "Addiction Framework")
      name = fullName.split(' ')[0];
    } else if (line.startsWith('## ')) {
      section = line.replace('## ', '').toLowerCase().trim();
      currentContent = [];
    } else if (line && !line.startsWith('#')) {
      if (section === 'description') {
        description = line;
      } else if (section === 'writing rules') {
        if (line.startsWith('- ')) {
          rules.push(line.replace('- ', '').trim());
        }
      } else if (section === 'tone') {
        tone = line;
      } else if (section === 'structure') {
        if (line.match(/^\d+\./)) {
          structure += (structure ? '\n' : '') + line;
        }
      } else if (section === 'prompt template') {
        prompt += (prompt ? '\n' : '') + line;
      }
    }
  }

  return {
    name: name || filename.replace('.md', ''),
    description,
    rules: rules.length > 0 ? rules : [],
    tone,
    structure,
    prompt,
  };
}

import fs from 'node:fs';
import path from 'node:path';

function fail(message) {
  console.error(message);
  process.exit(1);
}

const inputPath = process.argv[2];

if (!inputPath) {
  fail('Usage: npm run story:generate -- src/components/YourComponent.tsx');
}

const normalizedPath = inputPath.replace(/\\/g, '/');

if (!normalizedPath.startsWith('src/components/')) {
  fail('The component path must be inside src/components.');
}

if (!normalizedPath.endsWith('.tsx') || normalizedPath.includes('.stories.')) {
  fail('The input file must be a component .tsx file, not a story file.');
}

const absoluteComponentPath = path.resolve(process.cwd(), normalizedPath);

if (!fs.existsSync(absoluteComponentPath)) {
  fail(`Component file not found: ${normalizedPath}`);
}

const componentName = path.basename(normalizedPath, '.tsx');
const storyPath = normalizedPath.replace(/\.tsx$/, '.stories.tsx');
const absoluteStoryPath = path.resolve(process.cwd(), storyPath);

if (fs.existsSync(absoluteStoryPath)) {
  fail(`Story already exists: ${storyPath}`);
}

const importPath = `@/${normalizedPath.replace(/^src\//, '').replace(/\.tsx$/, '')}`;
const titlePath = normalizedPath.replace(/^src\/components\//, '').replace(/\.tsx$/, '');

const content = `import type { Meta, StoryObj } from '@storybook/react';
import { ${componentName} } from '${importPath}';

const meta = {
  title: 'Components/${titlePath}',
  component: ${componentName},
  tags: ['autodocs']
} satisfies Meta<typeof ${componentName}>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
`;

fs.writeFileSync(absoluteStoryPath, content, 'utf8');
console.log(`Generated story: ${storyPath}`);

import { Tool } from '@/types';

export const tools: Tool[] = [
  {
    id: 'essay-writer',
    title: 'Essay Writer',
    description: 'Generate comprehensive essays',
    icon: '📚',
    category: 'student',
  },
  {
    id: 'paragraph-writer',
    title: 'Paragraph Writer',
    description: 'Write structured paragraphs',
    icon: '¶',
    category: 'student',
  },
  {
    id: 'letter-writer',
    title: 'Letter Writer',
    description: 'Write formal and informal letters',
    icon: '✉️',
    category: 'student',
  },
  {
    id: 'grammar-corrector',
    title: 'Grammar Corrector',
    description: 'Fix grammar and spelling',
    icon: '✓',
    category: 'student',
  },
  {
    id: 'ai-humanizer',
    title: 'AI Humanizer',
    description: 'Make AI text sound natural',
    icon: '🧠',
    category: 'student',
  },
  {
    id: 'ai-math-solver',
    title: 'Math Solver',
    description: 'Solve math problems',
    icon: '🔢',
    category: 'student',
  },
  {
    id: 'ai-content-writer',
    title: 'Content Writer',
    description: 'Create multi-format content',
    icon: '✍️',
    category: 'writer',
  },
  {
    id: 'image-generator',
    title: 'AI Image Generator',
    description: 'Generate images from text',
    icon: '🖼️',
    category: 'image',
  },
];

export const categories = {
  student: 'Student Tools',
  writer: 'Writing Tools',
  image: 'Image Tools',
  utility: 'Utilities',
};

export const wordLimitOptions = {
  essay: [
    { value: '200', label: '200 words' },
    { value: '250', label: '250 words' },
    { value: '300', label: '300 words' },
    { value: '350', label: '350 words' },
    { value: '500', label: '500 words' },
    { value: '800', label: '800 words' },
    { value: 'custom', label: 'Custom' },
  ],
  paragraph: [
    { value: '100', label: '100 words' },
    { value: '200', label: '200 words' },
    { value: '250', label: '250 words' },
    { value: '300', label: '300 words' },
    { value: '500', label: '500 words' },
    { value: 'custom', label: 'Custom' },
  ],
};

export const toneOptions = [
  { value: 'friendly', label: 'Friendly' },
  { value: 'professional', label: 'Professional' },
  { value: 'casual', label: 'Casual' },
  { value: 'natural', label: 'Natural' },
  { value: 'conversational', label: 'Conversational' },
];

export const contentFormats = [
  'Blog post',
  'Article',
  'Marketing copy',
  'Email',
  'Product description',
  'Social media post',
  'Script',
  'Caption',
  'Story',
];

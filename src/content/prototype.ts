import { strands, pathways } from './training';

export const sample = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae neque sed erat ullamcorper facilisis.';
export const sampleLong = sample + ' Sed consequat, sapien eget fermentum gravida, urna lacus tincidunt justo, eget lacinia augue velit sit amet justo.';
const slugs = ['ai-literacy', 'agentic-systems', 'governance-and-ethics', 'observability'];
const codes = ['AIL', 'AMS', 'GEP', 'OTD'];
export const strandPages = strands.map(({ title }, index) => ({
  title, slug: slugs[index], href: '/training-strands/' + slugs[index] + '/',
}));
export const courses = strandPages.flatMap((strand, index) => pathways.map(({ title: level }, position) => {
  const code = codes[index] + '-' + (position + 1) + '01';
  return {
    title: 'Sample course: ' + strand.title, strand, level, code,
    href: '/course-catalogue/' + code.toLowerCase() + '/',
    duration: ['1 day', '2 weeks', '4 weeks'][position],
    delivery: ['Live online', 'Blended', 'In person'][position],
  };
}));
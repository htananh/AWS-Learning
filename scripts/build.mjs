import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

const root = process.cwd();
const output = path.join(root, 'dist');
const courses = [
  { id: 'sap', folder: 'AWS-SAP-VN', code: 'SAP-C02', name: 'Solutions Architect', label: 'Architect Professional', color: 'blue' },
  { id: 'dop', folder: 'AWS-DOP-VN', code: 'DOP-C02', name: 'DevOps Engineer', label: 'DevOps Professional', color: 'orange' },
];

await rm(output, { recursive: true, force: true });
await mkdir(path.join(output, 'data', 'lessons'), { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js']) {
  await copyFile(path.join(root, 'site', file), path.join(output, file));
}

const index = { courses: [], lessons: [] };
for (const course of courses) {
  const directory = path.join(root, course.folder);
  const files = (await readdir(directory)).filter((file) => /^\d+-.+\.md$/.test(file) && !file.startsWith('00-')).sort();
  const chapters = [];
  for (const file of files) {
    const markdown = (await readFile(path.join(directory, file), 'utf8')).replace(/^\uFEFF/, '');
    const chapterTitle = markdown.match(/^# (.+)$/m)?.[1];
    if (!chapterTitle) throw new Error(`Missing chapter heading: ${course.folder}/${file}`);
    const chapterId = file.replace(/\.md$/, '');
    const sections = [...markdown.matchAll(/^## (.+)$/gm)];
    if (!sections.length) throw new Error(`No lessons found: ${course.folder}/${file}`);
    const chapter = { id: chapterId, title: chapterTitle, lessons: 0, slides: 0 };
    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      const content = markdown.slice(section.index, sections[i + 1]?.index ?? markdown.length);
      const title = section[1].replace(/^Bài(?:\s+\d+\s*[–-]|:)\s*/, '');
      const slug = title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      if (!slug) throw new Error(`Cannot create lesson ID: ${course.folder}/${file}: ${title}`);
      const id = `${course.id}-${chapterId}-${slug}`;
      if (index.lessons.some((lesson) => lesson.id === id)) throw new Error(`Duplicate lesson ID: ${id}`);
      const images = [...content.matchAll(/!\[[^\]]*\]\(images\/([^)]+)\)/g)];
      const rewritten = content.replace(/(!\[[^\]]*\]\()images\//g, `$1/assets/${course.id}/`);
      const html = sanitizeHtml(marked.parse(rewritten), {
        allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'h1', 'h2', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'del'],
        allowedAttributes: { a: ['href', 'name', 'target', 'rel'], img: ['src', 'alt', 'title'], '*': ['id'] },
        allowedSchemes: ['http', 'https', 'mailto'],
      });
      await writeFile(path.join(output, 'data', 'lessons', `${id}.json`), JSON.stringify({ html }));
      const text = sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, ' ').trim();
      index.lessons.push({ id, course: course.id, chapter: chapterId, title, slides: images.length, text });
      chapter.lessons++;
      chapter.slides += images.length;
      for (const image of images) {
        const destination = path.join(output, 'assets', course.id, image[1]);
        await mkdir(path.dirname(destination), { recursive: true });
        await copyFile(path.join(directory, 'images', image[1]), destination);
      }
    }
    chapters.push(chapter);
  }
  index.courses.push({ ...course, chapters });
}
await writeFile(path.join(output, 'data', 'index.json'), JSON.stringify(index));
console.log(`Built ${index.courses.length} courses, ${index.courses.reduce((n, c) => n + c.chapters.length, 0)} chapters and ${index.lessons.length} lessons.`);

import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';

test('built index includes every source lesson and working slide references', async () => {
  const index = JSON.parse(await readFile('dist/data/index.json', 'utf8'));
  assert.equal(index.courses.length, 2);
  assert.equal(new Set(index.lessons.map((lesson) => lesson.id)).size, index.lessons.length);
  for (const course of index.courses) {
    for (const chapter of course.chapters) {
      const source = (await readFile(path.join(course.folder, `${chapter.id}.md`), 'utf8')).replace(/^\uFEFF/, '');
      const lessonCount = [...source.matchAll(/^## (.+)$/gm)].length;
      const lessons = index.lessons.filter((lesson) => lesson.course === course.id && lesson.chapter === chapter.id);
      assert.equal(lessons.length, lessonCount, chapter.id);
      for (const lesson of lessons) {
        const { html } = JSON.parse(await readFile(path.join('dist', 'data', 'lessons', `${lesson.id}.json`), 'utf8'));
        const images = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)];
        assert.equal(images.length, lesson.slides, lesson.id);
        for (const image of images) await access(path.join('dist', image[1]));
      }
    }
  }
});

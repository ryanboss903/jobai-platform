// Resilient sweep: fix options format across ALL quizzes + exams with minimal queries
const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

const LETTERS = ['a', 'b', 'c', 'd', 'e', 'f'];

function parseOptions(raw) {
  if (raw === null || raw === undefined) return null;
  let opts = raw;
  if (typeof opts === 'string') {
    try { opts = JSON.parse(opts); } catch { return null; }
  }
  if (!Array.isArray(opts) || opts.length === 0) return null;
  return opts;
}

function needsFix(opts, correctOption) {
  const isObjectFormat = typeof opts[0] === 'object' && opts[0] !== null && opts[0].id && opts[0].text;
  const isLowercase = correctOption && correctOption === correctOption.toLowerCase();
  return !(isObjectFormat && isLowercase);
}

function convert(opts) {
  return opts.map((o, i) =>
    typeof o === 'object' && o !== null && o.id && o.text
      ? o
      : { id: LETTERS[i] || String(i), text: String(o) }
  );
}

async function fixAll(modelName, label) {
  const questions = await p[modelName].findMany({ where: { type: 'MC' } });
  let fixed = 0;
  for (const q of questions) {
    const opts = parseOptions(q.options);
    if (!opts) continue;
    if (!needsFix(opts, q.correctOption)) continue;
    try {
      await p[modelName].update({
        where: { id: q.id },
        data: {
          options: JSON.stringify(convert(opts)),
          correctOption: (q.correctOption || '').toLowerCase(),
        },
      });
      fixed++;
    } catch (e) {
      console.error(`  skip ${q.id}: ${e.message.substring(0, 80)}`);
    }
  }
  console.log(`${label}: ${questions.length} MC questions checked, ${fixed} fixed`);
  return fixed;
}

async function main() {
  console.log('=== RESILIENT OPTIONS SWEEP ===');
  await fixAll('quizQuestion', 'Quizzes');
  await fixAll('finalExamQuestion', 'Final Exams');
  console.log('=== SWEEP COMPLETE ===');
  await p.$disconnect();
}

async function runWithRetry() {
  for (let i = 1; i <= 5; i++) {
    try { await main(); return; }
    catch (e) {
      console.error(`Attempt ${i} failed: ${e.message.substring(0, 100)}`);
      if (i < 5) { await new Promise(r => setTimeout(r, 10000)); } else { process.exit(1); }
    }
  }
}

runWithRetry();

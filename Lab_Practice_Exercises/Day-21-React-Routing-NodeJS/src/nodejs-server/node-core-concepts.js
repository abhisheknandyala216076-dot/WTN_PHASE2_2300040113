/**
 * Day 21 — Node.js Core Concepts Demonstration
 * Covers: built-in modules (path, os, fs), Buffers, and Streams.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');

console.log('=== 1. Built-in Modules (os & path) ===');
console.log('Platform:', os.platform(), '| Arch:', os.arch());
console.log('Node Version:', process.version);
const demoDir = path.join(__dirname, 'temp-demo');
const sourceFile = path.join(demoDir, 'student-log.txt');
const copiedFile = path.join(demoDir, 'student-log-copy.txt');
console.log('Resolved demo file path:', sourceFile);

console.log('\n=== 2. Buffers ===');
const messageBuffer = Buffer.from('Wipro TalentNext - Node.js Buffer Demo', 'utf8');
console.log('Buffer length (bytes):', messageBuffer.length);
console.log('Buffer hex preview:', messageBuffer.subarray(0, 12).toString('hex'));
console.log('Buffer decoded UTF-8:', messageBuffer.toString('utf8'));

console.log('\n=== 3. File System (fs) ===');
fs.mkdirSync(demoDir, { recursive: true });
const content = [
  'Student Log Entry 1: Aarav Sharma - CSE',
  'Student Log Entry 2: Priya Nair - IT',
  'Student Log Entry 3: Sneha Kulkarni - CSE',
  `Generated at: ${new Date().toISOString()}`,
].join('\n');

fs.writeFileSync(sourceFile, content, 'utf8');
console.log('Wrote file:', path.basename(sourceFile));

const fileText = fs.readFileSync(sourceFile, 'utf8');
console.log('Read file contents:\n' + fileText);

console.log('\n=== 4. Streams (Readable -> Writable pipe) ===');
const readStream = fs.createReadStream(sourceFile, { encoding: 'utf8', highWaterMark: 32 });
const writeStream = fs.createWriteStream(copiedFile, { encoding: 'utf8' });

let chunkCount = 0;
readStream.on('data', (chunk) => {
  chunkCount += 1;
  console.log(`Chunk #${chunkCount} (${chunk.length} chars): ${JSON.stringify(chunk)}`);
});

readStream.pipe(writeStream);

writeStream.on('finish', () => {
  console.log(`Stream copy complete -> ${path.basename(copiedFile)}`);
  const copiedStats = fs.statSync(copiedFile);
  console.log('Copied file size (bytes):', copiedStats.size);

  // Clean up temporary files created by this demo
  fs.rmSync(demoDir, { recursive: true, force: true });
  console.log('Cleaned up temporary demo directory.');
});

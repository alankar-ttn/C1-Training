const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const backendRoot = path.resolve(__dirname, '..');
const resultsPath = path.resolve(backendRoot, '../test-results.md');
const jsonOutputPath = path.resolve(backendRoot, 'test-output.json');

let verboseOutput = '';
let jsonReport = null;
let exitCode = 0;

try {
  verboseOutput = execSync('npx jest --verbose --runInBand --ci', {
    cwd: backendRoot,
    encoding: 'utf8',
    env: process.env,
  });
} catch (error) {
  exitCode = error.status || 1;
  verboseOutput = `${error.stdout || ''}${error.stderr || ''}`.trim() || error.message;
}

try {
  execSync(`npx jest --runInBand --json --outputFile=${jsonOutputPath}`, {
    cwd: backendRoot,
    encoding: 'utf8',
    env: process.env,
    stdio: 'pipe',
  });
} catch (error) {
  exitCode = error.status || 1;
}

if (fs.existsSync(jsonOutputPath)) {
  jsonReport = JSON.parse(fs.readFileSync(jsonOutputPath, 'utf8'));
  fs.unlinkSync(jsonOutputPath);
}

const testSummary = jsonReport
  ? jsonReport.testResults
      .flatMap((suite) =>
        suite.assertionResults.map((test) => `- ${test.status === 'passed' ? 'PASS' : 'FAIL'} ${test.fullName}`)
      )
      .join('\n')
  : 'Summary unavailable.';

const markdown = `# Test Results

**Generated:** ${new Date().toISOString()}
**Status:** ${exitCode === 0 ? 'PASSED' : 'FAILED'}
**Test Suites:** ${jsonReport?.numPassedTestSuites ?? 0} passed, ${jsonReport?.numFailedTestSuites ?? 0} failed
**Tests:** ${jsonReport?.numPassedTests ?? 0} passed, ${jsonReport?.numFailedTests ?? 0} failed

## Test Summary

${testSummary}

## Execution Log

\`\`\`
${verboseOutput.trim()}
\`\`\`
`;

fs.writeFileSync(resultsPath, markdown);
console.log(`Test results exported to ${resultsPath}`);

process.exit(exitCode);

import React, { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';

const availableLanguages = {
  javascript: 'JavaScript',
  python: 'Python',
  java: 'Java',
  cpp: 'C++',
  typescript: 'TypeScript',
  go: 'Go',
  rust: 'Rust',
  csharp: 'C#'
};

const defaultTemplates = {
  python: (title) => `# ${title || 'Problem Name'}
def solve(input):
    # Write your solution here
    return result

# Example:
# print(solve([1, 2, 3]))
`,
  javascript: (title) => `// ${title || 'Problem Name'}
function solve(input) {
  // Write your solution here
  return result;
}

// Example:
// console.log(solve([1, 2, 3]));
`,
  java: (title) => `public class Solution {
    public static void main(String[] args) {
        // ${title || 'Problem Name'}
        int[] input = {1, 2, 3};
        System.out.println(solve(input));
    }

    static int solve(int[] nums) {
        // Write your solution here
        return 0;
    }
}
`,
  cpp: (title) => `#include <bits/stdc++.h>
using namespace std;

int solve(vector<int>& nums) {
    // Write your solution here
    return 0;
}

int main() {
    vector<int> input = {1, 2, 3};
    cout << solve(input) << endl;
    return 0;
}
`
};

export default function CodeEditor({
  problemTitle,
  language = 'python',
  readOnly = false,
  testCases,
  onSubmit,
  className = '',
  onRunCode
}) {
  const editorRef = useRef(null);
  const [code, setCode] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState('');
  const [result, setResult] = useState(null);

  // Initialize code on mount or when problem title changes
  useEffect(() => {
    const templateFn = defaultTemplates[language];
    const template = typeof templateFn === 'function' 
      ? templateFn(problemTitle || 'Problem') 
      : templateFn.replace('${problemTitle || \'Problem Name\'}', problemTitle || 'Problem');
    setCode(template);
  }, [problemTitle, language]);

  const handleEditorResize = () => {
    if (editorRef.current) {
      editorRef.current.layout();
    }
  };

  // Listen for window resize
  useEffect(() => {
    window.addEventListener('resize', handleEditorResize);
    return () => window.removeEventListener('resize', handleEditorResize);
  }, []);

  const runCode = async () => {
    if (!onRunCode) return;

    setIsRunning(true);
    setOutput('');
    setResult(null);

    try {
      const res = await onRunCode(code, language);
      setResult(res);
      setOutput(res.output || 'No output');
    } catch (error) {
      setOutput(error.message || 'Error running code');
      setResult({ success: false });
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit(code);
    }
  };

  return (
    <div className={`flex flex-col lg:flex-row gap-4 ${className}`}>
      {/* Code Editor Panel */}
      <div className="flex-1">
        {/* Language Selector */}
        <div className="flex gap-2 mb-3">
          <select
            value={language}
            onChange={(e) => {
              const newLang = e.target.value;
              const templateFn = defaultTemplates[newLang];
              const template = typeof templateFn === 'function'
                ? templateFn(problemTitle || 'Problem')
                : templateFn.replace('\${problemTitle || \'Problem Name\'}', problemTitle || 'Problem');
              setCode(template);
            }}
            disabled={readOnly || isRunning}
            className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
          >
            {Object.entries(availableLanguages).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          
          <button
            onClick={runCode}
            disabled={readOnly || isRunning}
            className="px-4 py-1 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            {isRunning ? 'Running...' : '▶ Run Code'}
          </button>
          
          <button
            onClick={handleSubmit}
            disabled={readOnly || isRunning}
            className="px-4 py-1 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
          >
            {isRunning ? 'Submitting...' : '✓ Submit'}
          </button>
        </div>

        {/* Monaco Editor */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
          <Editor
            height="400px"
            defaultLanguage={language}
            value={code}
            onChange={(newValue) => setCode(newValue)}
            theme="vs-dark"
            options={{
              automaticLayout: true,
              fontSize: 14,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              renderWhitespace: 'boundary',
              folding: true,
              lineNumbers: 'on',
              wordWrap: 'on',
              wrappingColumn: 0,
              wrappingStrategy: 'adaptive'
            }}
          />
        </div>
      </div>

      {/* Output / Test Cases Panel */}
      <div className="flex-1">
        <h3 className="font-bold text-lg mb-3 text-gray-900 dark:text-white">Test Results</h3>
        
        {/* Test Cases List */}
        {testCases && testCases.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Test Cases</h4>
            {testCases.slice(0, 3).map((tc, idx) => (
              <div key={idx} className="bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-200 rounded-lg p-3 mb-2 font-mono text-sm">
                <span className="text-gray-500 dark:text-gray-400">Input:</span> {JSON.stringify(tc.input)}
                <br />
                <span className="text-gray-500 dark:text-gray-400">Output:</span> {JSON.stringify(tc.output)}
                {tc.explanation && (
                  <div className="text-gray-500 dark:text-gray-400 mt-1 text-xs">
                    <span className="text-gray-500 dark:text-gray-400">Explanation:</span> {tc.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Output Display */}
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-500 dark:text-gray-400">Output</span>
            {result !== null && (
              <span className={`text-xs font-medium ${
                result?.success ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {result?.success ? '✓ Passed' : '✗ Failed'}
              </span>
            )}
          </div>
          <pre className="font-mono text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap break-all">
            {output || 'Run the code to see output...'}
          </pre>
        </div>

        {/* Solution Notes */}
        {result?.success && (
          <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-center gap-2">
              <span className="text-green-600 dark:text-green-400">✓</span>
              <span className="text-sm text-green-800 dark:text-green-300">All test cases passed!</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
/**
 * jsRunner.js — Motor de execução JavaScript sandboxed
 * 
 * Executa código do aluno em um Web Worker isolado, capturando
 * console.log e protegendo contra loops infinitos via timeout.
 */

/**
 * Executa código JavaScript do aluno em sandbox (Web Worker).
 * 
 * @param {string} code - Código do aluno
 * @param {Object} options
 * @param {number} options.timeoutMs - Timeout em ms (padrão: 3000)
 * @param {string} options.testCode - Código de teste adicionado após o código do aluno
 * @returns {Promise<{success: boolean, output: string, error: string|null}>}
 */
export function runJS(code, { timeoutMs = 3000, testCode = '' } = {}) {
  return new Promise((resolve) => {
    const fullCode = testCode ? `${code}\n${testCode}` : code;

    const workerCode = `
      self.onmessage = function(e) {
        const logs = [];
        const sandboxConsole = {
          log: function() {
            const args = Array.prototype.slice.call(arguments);
            logs.push(args.map(function(a) {
              if (a === null) return 'null';
              if (a === undefined) return 'undefined';
              if (typeof a === 'object') {
                try { return JSON.stringify(a); } catch(e) { return String(a); }
              }
              return String(a);
            }).join(' '));
          },
          warn: function() {
            const args = Array.prototype.slice.call(arguments);
            logs.push('[warn] ' + args.map(function(a) { return String(a); }).join(' '));
          },
          error: function() {
            const args = Array.prototype.slice.call(arguments);
            logs.push('[error] ' + args.map(function(a) { return String(a); }).join(' '));
          },
          info: function() {
            const args = Array.prototype.slice.call(arguments);
            logs.push(args.map(function(a) { return String(a); }).join(' '));
          }
        };

        try {
          var fn = new Function('console', e.data.code);
          var result = fn(sandboxConsole);
          self.postMessage({ 
            success: true, 
            output: logs.join('\\n'), 
            error: null,
            returnValue: typeof result !== 'undefined' ? String(result) : null
          });
        } catch (err) {
          self.postMessage({ 
            success: false, 
            output: logs.join('\\n'), 
            error: err.name + ': ' + err.message 
          });
        }
      };
    `;

    let worker;
    try {
      const blob = new Blob([workerCode], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      worker = new Worker(url);

      const timeout = setTimeout(() => {
        worker.terminate();
        URL.revokeObjectURL(url);
        resolve({
          success: false,
          output: '',
          error: '⏰ Tempo limite excedido (3s)! Verifique se não há loops infinitos no seu código.',
        });
      }, timeoutMs);

      worker.onmessage = (e) => {
        clearTimeout(timeout);
        worker.terminate();
        URL.revokeObjectURL(url);
        resolve(e.data);
      };

      worker.onerror = (e) => {
        clearTimeout(timeout);
        worker.terminate();
        URL.revokeObjectURL(url);
        resolve({
          success: false,
          output: '',
          error: e.message || 'Erro desconhecido na execução',
        });
      };

      worker.postMessage({ code: fullCode });
    } catch (err) {
      resolve({
        success: false,
        output: '',
        error: 'Erro ao iniciar execução: ' + err.message,
      });
    }
  });
}

/**
 * Executa código do aluno e compara a saída com os testes esperados.
 * 
 * @param {string} code - Código do aluno
 * @param {Array<{description: string, expectedOutput: string, testCode?: string}>} tests
 * @param {Object} options
 * @returns {Promise<{passed: boolean, results: Array, output: string, error: string|null}>}
 */
export async function runTests(code, tests, { timeoutMs = 3000 } = {}) {
  const results = [];
  let lastOutput = '';
  let lastError = null;

  for (const test of tests) {
    const result = await runJS(code, { 
      timeoutMs, 
      testCode: test.testCode || '' 
    });

    lastOutput = result.output;
    lastError = result.error;

    if (result.error) {
      results.push({
        description: test.description,
        passed: false,
        expected: test.expectedOutput,
        received: result.error,
      });
      continue;
    }

    const outputTrimmed = result.output.trim();
    const expectedTrimmed = test.expectedOutput.trim();
    const passed = outputTrimmed === expectedTrimmed;

    results.push({
      description: test.description,
      passed,
      expected: test.expectedOutput,
      received: result.output,
    });
  }

  return {
    passed: results.every((r) => r.passed),
    results,
    output: lastOutput,
    error: lastError,
  };
}

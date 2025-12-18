import { createContext, Script } from "vm";

type TestCase = {
    input: string;
    output: string;
    hidden?: boolean;
};

type EvaluationResult = {
    status: "PASSED" | "FAILED" | "ERROR";
    score: number;
    totalTests: number;
    passedTests: number;
    executionTime: number; // ms
    error?: string;
    logs?: string[];
};

export class EvaluationEngine {
    /**
     * Evaluates code against a set of test cases.
     * NOTE: This is a simplified runner using Node.js 'vm'. 
     * In production, this should use a sandboxed container (Docker/Firecracker).
     */
    async evaluate(
        code: string,
        language: string,
        testCases: TestCase[]
    ): Promise<EvaluationResult> {
        if (language !== "javascript" && language !== "js") {
            return {
                status: "ERROR",
                score: 0,
                totalTests: testCases.length,
                passedTests: 0,
                executionTime: 0,
                error: "Only JavaScript is supported in this demo engine.",
            };
        }

        let passed = 0;
        const start = performance.now();
        const logs: string[] = [];

        try {
            // Create a context with console access
            const context = createContext({
                console: {
                    log: (...args: any[]) => logs.push(args.map(a => String(a)).join(" ")),
                },
            });

            // Wrap code in a function to allow return values or just execution
            // We assume the user writes a function named 'solution' or code that returns result?
            // For simplicity, let's assume the code is a function body or defines `function solution(input) { ... }`
            // We'll append a caller.

            const script = new Script(code);
            script.runInContext(context);

            // Check if solution is defined
            // We'll just run the test cases by calling 'solution(input)' in the context

            for (const test of testCases) {
                const inputStr = test.input; // e.g. "1, 2"
                const expected = test.output;

                // We evaluate: solution(input)
                const runStr = `solution(${inputStr})`;

                try {
                    const result = new Script(runStr).runInContext(context);
                    if (String(result) === expected) {
                        passed++;
                    }
                } catch (e: any) {
                    logs.push(`Test failed: ${e.message}`);
                }
            }

            const end = performance.now();
            const score = Math.round((passed / testCases.length) * 100);

            return {
                status: passed === testCases.length ? "PASSED" : "FAILED",
                score,
                totalTests: testCases.length,
                passedTests: passed,
                executionTime: Math.round(end - start),
                logs,
            };

        } catch (error: any) {
            return {
                status: "ERROR",
                score: 0,
                totalTests: testCases.length,
                passedTests: 0,
                executionTime: 0,
                error: error.message,
                logs,
            };
        }
    }
}

export const evaluationEngine = new EvaluationEngine();

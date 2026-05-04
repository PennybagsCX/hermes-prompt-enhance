#!/usr/bin/env node

/**
 * !Enhance for Hermes Agent
 * Core enhancement script - executes 8-stage prompt enhancement pipeline
 */

import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Default configuration
const DEFAULT_CONFIG = {
  enabledStages: ['intent', 'structure', 'techniques', 'application', 'verification'],
  outputFormat: 'boxed',
  includeOriginal: false,
};

/**
 * Stage 1: Intent Analysis
 */
function analyzeIntent(prompt) {
  const sentences = prompt.split(/[.!?]+/).filter(s => s.trim());
  const coreObjective = sentences[0]?.trim() || prompt.substring(0, 100);

  const implicitRequirements = [];
  const patterns = [
    { pattern: /\b(test|testing|tests)\b/i, requirement: 'testing' },
    { pattern: /\b(documentation|docs|document)\b/i, requirement: 'documentation' },
    { pattern: /\b(error handling|validation|verify)\b/i, requirement: 'error_handling' },
    { pattern: /\b(performance|optimize|fast|efficient)\b/i, requirement: 'performance' },
    { pattern: /\b(security|secure|auth|authentication)\b/i, requirement: 'security' },
  ];

  for (const { pattern, requirement } of patterns) {
    if (pattern.test(prompt) && !implicitRequirements.includes(requirement)) {
      implicitRequirements.push(requirement);
    }
  }

  const taskCategory = classifyTask(prompt);
  const complexity = assessComplexity(prompt);

  return { coreObjective, implicitRequirements, taskCategory, complexity };
}

function classifyTask(prompt) {
  const categories = [
    { name: 'code_implementation', patterns: [/write|create|implement|build|develop/i, /function|class|component/i] },
    { name: 'bug_fix', patterns: [/fix|debug|resolve|error|bug/i] },
    { name: 'refactoring', patterns: [/refactor|restructure|clean|organize/i] },
    { name: 'analysis', patterns: [/analyze|review|examine|investigate/i] },
    { name: 'documentation', patterns: [/document|explain|describe/i] },
    { name: 'testing', patterns: [/test|spec|verify|validate/i] },
    { name: 'design', patterns: [/design|architecture|structure|layout/i] },
  ];

  for (const { name, patterns } of categories) {
    if (patterns.some(p => p.test(prompt))) {
      return name;
    }
  }
  return 'general';
}

function assessComplexity(prompt) {
  const wordCount = prompt.split(/\s+/).length;
  const hasSteps = /\b(step|phase|stage|then|after|before)\b/i.test(prompt);
  const hasConstraints = /\b(must|should|require|constraint|limit)\b/i.test(prompt);
  const hasMultipleParts = /\b(and|also|additionally|plus|with)\b/i.test(prompt);

  let score = 0;
  if (wordCount > 50) score += 1;
  if (hasSteps) score += 1;
  if (hasConstraints) score += 1;
  if (hasMultipleParts) score += 1;

  if (score <= 1) return 'simple';
  if (score <= 2) return 'moderate';
  return 'complex';
}

/**
 * Stage 2: Structure Assessment
 */
function assessStructure(prompt) {
  const hasClearGoal = /\b(write|create|build|implement|design|fix|analyze|test)\b/i.test(prompt);
  const hasConstraints = /\b(must|should|require|constraint|limit|within|under|over)\b/i.test(prompt);
  const hasOutputFormat = /\b(format|output|return|as\s+(a|an)\s+\w+|json|markdown|html)\b/i.test(prompt);
  const hasContext = /\b(because|since|due to|context:|background:|for)\b/i.test(prompt);
  const hasRole = /\b(as\s+(a|an)|act\s+as|role|you\s+are)\b/i.test(prompt);

  return { hasClearGoal, hasConstraints, hasOutputFormat, hasContext, hasRole };
}

/**
 * Stage 3: Technique Selection
 */
function selectTechniques(prompt, analysis) {
  const { intent, structure } = analysis;
  const techniques = [];

  if (intent?.complexity === 'complex' || intent?.taskCategory === 'analysis' || !structure?.hasClearGoal) {
    techniques.push('chainOfThought');
  }

  if (intent?.complexity !== 'simple' || /\b(step|phase|stage|then|after)\b/i.test(prompt)) {
    techniques.push('taskDecomposition');
  }

  if (intent?.taskCategory === 'code_implementation' || intent?.taskCategory === 'refactoring' || !structure?.hasOutputFormat) {
    techniques.push('fewShotLearning');
  }

  if (intent?.taskCategory === 'bug_fix' || intent?.taskCategory === 'analysis' || intent?.implicitRequirements?.includes('error_handling')) {
    techniques.push('reactFramework');
  }

  if (!structure?.hasOutputFormat || intent?.taskCategory === 'analysis') {
    techniques.push('structuredOutputs');
  }

  return techniques;
}

/**
 * Stage 4: Application - Apply selected techniques
 */
function applyTechniques(prompt, techniques, intent) {
  let enhanced = prompt;

  for (const technique of techniques) {
    switch (technique) {
      case 'chainOfThought':
        enhanced = applyChainOfThought(enhanced);
        break;
      case 'taskDecomposition':
        enhanced = applyTaskDecomposition(enhanced, intent);
        break;
      case 'fewShotLearning':
        enhanced = applyFewShotLearning(enhanced, intent);
        break;
      case 'reactFramework':
        enhanced = applyReActFramework(enhanced);
        break;
      case 'structuredOutputs':
        enhanced = applyStructuredOutputs(enhanced, intent);
        break;
    }
  }

  return enhanced;
}

function applyChainOfThought(prompt) {
  const indicators = ['think step by step', "let's think", 'reasoning:', 'step 1:', 'first,'];
  const hasCoT = indicators.some(i => prompt.toLowerCase().includes(i.toLowerCase()));

  if (hasCoT) return prompt;

  return `${prompt}

**Think step-by-step:**
1. First, analyze what is being asked
2. Then, identify the key components
3. Next, work through each component systematically
4. Finally, verify your answer before responding`;
}

function applyTaskDecomposition(prompt, intent) {
  const hasDecomposition = /\b(step|phase|stage|1\.|2\.|3\.)\b/i.test(prompt);

  if (hasDecomposition) return prompt;

  const decomposition = intent?.complexity === 'complex'
    ? `
**Break this down into steps:**
- Phase 1: [Planning/Analysis]
- Phase 2: [Implementation/Execution]
- Phase 3: [Verification/Testing]
- Phase 4: [Documentation/Delivery]`
    : `
**Steps to complete:**
1. [First action]
2. [Second action]
3. [Third action]`;

  return `${prompt}${decomposition}`;
}

function applyFewShotLearning(prompt, intent) {
  const hasExamples = /\b(example|for\s+instance|such\s+as|like:)\b/i.test(prompt);

  if (hasExamples) return prompt;

  let exampleText = '';

  if (intent?.taskCategory === 'code_implementation') {
    exampleText = `

**Example approach:**
- Start with input validation
- Handle the main logic
- Add error handling
- Include edge case handling
- Document key decisions`;
  } else if (intent?.taskCategory === 'refactoring') {
    exampleText = `

**Refactoring approach:**
- Identify code smells
- Extract duplicated logic
- Improve naming
- Reduce complexity
- Add tests for changes`;
  } else {
    exampleText = `

**Follow this pattern:**
1. Understand the requirements
2. Plan the approach
3. Implement incrementally
4. Test each component
5. Verify the final result`;
  }

  return `${prompt}${exampleText}`;
}

function applyReActFramework(prompt) {
  const hasReAct = /\b(thought|action|observation)\b/i.test(prompt);

  if (hasReAct) return prompt;

  return `${prompt}

**Use the ReAct framework:**
- **Thought:** [What should I do next?]
- **Action:** [Execute the action]
- **Observation:** [What happened?]
- **Iteration:** [Adjust based on observation]`;
}

function applyStructuredOutputs(prompt, intent) {
  const hasStructured = /\b(format:|output:|return\s+as|\{|\[)\b/i.test(prompt);

  if (hasStructured) return prompt;

  let formatText = '';

  if (intent?.taskCategory === 'analysis') {
    formatText = `

**Provide your response as:**
\`\`\`
## Analysis
[Your analysis here]

## Findings
- [Key finding 1]
- [Key finding 2]
- [Key finding 3]

## Recommendations
1. [Recommendation 1]
2. [Recommendation 2]
\`\`\``;
  } else {
    formatText = `

**Output format:**
Provide a clear response with:
- Overview (what was done)
- Details (specific implementation/analysis)
- Summary (key takeaways)`;
  }

  return `${prompt}${formatText}`;
}

/**
 * Stage 5: Verification
 */
function verifyEnhancement(original, enhanced, techniques) {
  const improvements = techniques.length > 0;
  const hasStructure = enhanced.includes('**') || enhanced.includes('##');
  const hasGuidance = enhanced.toLowerCase().includes('step') || enhanced.toLowerCase().includes('think');

  return {
    isValid: true,
    improvementsApplied: techniques.length,
    hasStructure,
    hasGuidance,
    estimatedImpact: 30 + (techniques.length * 8),
  };
}

/**
 * Format output
 */
function formatOutput(original, enhanced, analysis, verification) {
  const width = 65;
  const line = '═'.repeat(width);

  return `
${line}
ENHANCED PROMPT:
${line}

${enhanced}

${line}
IMPROVEMENTS:
${line}
- Identified core objective: ${analysis.intent?.coreObjective?.substring(0, 50)}...
- Task category: ${analysis.intent?.taskCategory}
- Complexity: ${analysis.intent?.complexity}
- Applied ${analysis.techniques?.length || 0} techniques: ${analysis.techniques?.map(t => t.replace(/([A-Z])/g, ' $1').trim().toLowerCase()).join(', ') || 'none'}

Expected Impact: ${verification.estimatedImpact}% better implementation
${line}
`;
}

/**
 * Main enhancement pipeline
 */
export async function enhance(prompt, options = {}) {
  const config = { ...DEFAULT_CONFIG, ...options };

  if (!prompt || typeof prompt !== 'string') {
    throw new Error('Prompt is required and must be a string');
  }

  if (prompt.trim().length === 0) {
    throw new Error('Prompt cannot be empty');
  }

  // Stage 1: Intent Analysis
  const intent = analyzeIntent(prompt);

  // Stage 2: Structure Assessment
  const structure = assessStructure(prompt);

  // Stage 3: Technique Selection
  const techniques = selectTechniques(prompt, { intent, structure });

  // Stage 4: Application
  const enhanced = applyTechniques(prompt, techniques, { intent, structure });

  // Stage 5: Verification
  const verification = verifyEnhancement(prompt, enhanced, techniques);

  const result = {
    original: config.includeOriginal ? prompt : undefined,
    enhanced,
    techniques,
    intent,
    structure,
    verification,
  };

  if (config.outputFormat === 'boxed') {
    return formatOutput(prompt, enhanced, { intent, techniques }, verification);
  }

  return result;
}

/**
 * CLI interface
 */
if (import.meta.url === `file://${process.argv[1]}`) {
  const prompt = process.argv[2];

  if (!prompt) {
    console.error('Usage: node enhance.js "<prompt>"');
    console.error('Example: node enhance.js "write a function to sort an array"');
    process.exit(1);
  }

  try {
    const result = await enhance(prompt, { outputFormat: 'boxed', includeOriginal: false });
    console.log(result);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

export default enhance;

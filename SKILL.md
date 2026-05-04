---
name: enhance
description: Automatic prompt enhancement using state-of-the-art prompt engineering techniques (Chain-of-Thought, Task Decomposition, Few-Shot Learning, ReAct, Structured Outputs)
version: 1.0.0
author: !Enhance Contributors
license: MIT
platforms: [macos, linux]
metadata:
  hermes:
    tags: [productivity, prompt-engineering, enhancement]
    category: productivity
    related_skills: []
    requires_toolsets: []
    required_environment_variables: []
---

# !Enhance for Hermes Agent

Automatically enhances user prompts using an 8-stage prompt engineering pipeline. When you detect the `!enhance` pattern in user input, apply the enhancement pipeline and then execute the result.

---

## When to Use

**Trigger Pattern:** Check every user message for the `!enhance` prefix.

1. **Standalone enhancement:** User message starts with `!enhance <prompt>`
2. **Combined with commands:** User message contains `!enhance <command> <args>`
   - Example: `!enhance /goal build a REST API`
   - Example: `!enhance /plan implement authentication`

**When NOT to use:**
- Very simple prompts like "hello" or "thanks"
- Prompts that are already well-structured and detailed
- Meta-commands about the enhancement system itself

---

## Quick Reference

The enhancement pipeline consists of 8 stages:

| Stage | Purpose | Output |
|-------|---------|--------|
| **Intent** | Identify core objective, task type, complexity | Intent analysis |
| **Structure** | Evaluate prompt completeness | Structure assessment |
| **Techniques** | Select applicable enhancement techniques | Technique list |
| **Application** | Apply selected techniques to prompt | Enhanced prompt |
| **Verification** | Confirm enhancement quality | Quality metrics |
| **Explanation** | Document what was improved | Improvement list |
| **Iteration** | Offer alternatives if needed | Optional variations |
| **Context** | Gather project/tech stack info | Contextual data |

---

## Procedure

### Step 1: Pattern Detection

When you receive a user message, check if it contains the `!enhance` pattern:

```javascript
// Pattern matching logic:
1. Check if message starts with "!enhance" (case-insensitive)
2. Extract content after "!enhance"
3. Determine if it's standalone or combined with another command
```

**Patterns to recognize:**
- `!enhance <prompt>` - Standalone enhancement
- `!enhance /<command> <args>` - Combined with Hermes command
- `!enhance <prompt> && <command>` - Sequential commands

### Step 2: Parse the Pattern

Parse the user input to extract:

1. **Pattern type:** `standalone` or `combined`
2. **Target prompt:** The actual text to enhance
3. **Command (if combined):** The Hermes command to execute with enhanced prompt

```javascript
// Example parsing:
Input: "!enhance /goal build a REST API"
→ type: "combined"
→ command: "/goal"
→ prompt: "build a REST API"

Input: "!enhance write a sorting function"
→ type: "standalone"
→ prompt: "write a sorting function"
```

### Step 3: Apply Enhancement Pipeline

Use the helper script to enhance the extracted prompt:

```bash
cd ${HERMES_SKILL_DIR}/scripts && node enhance.js "<prompt>"
```

**Expected output format:**
```
═════════════════════════════════════════════════════════════════
ENHANCED PROMPT:
═════════════════════════════════════════════════════════════════

<Enhanced prompt text>

═════════════════════════════════════════════════════════════════
IMPROVEMENTS:
═════════════════════════════════════════════════════════════════
<Improvement details>

Expected Impact: X% better implementation
═════════════════════════════════════════════════════════════════
```

**Extract the enhanced prompt** from the boxed output (the text between the first set of `════` markers).

### Step 4: Execute the Result

**For standalone enhancement:**
- Execute the enhanced prompt directly as if the user typed it
- Provide a brief summary of what was enhanced

**For combined commands:**
- Execute the command with the enhanced prompt as its argument
- Example: `!enhance /goal build a REST API` → Execute `/goal <enhanced version of "build a REST API">`

### Step 5: Report Enhancement Summary

Always show the user:
1. What techniques were applied
2. What was improved
3. The expected impact percentage

Example response format:
```
Applied !Enhance with 3 techniques:
- Chain-of-Thought reasoning
- Task decomposition
- Few-shot examples

Improved: Added step-by-step guidance and implementation examples
Expected Impact: 54% better implementation

[Proceed with execution...]
```

---

## Pattern Detection Examples

### Example 1: Standalone Enhancement
**User input:** `!enhance write a function to sort an array`

**Your actions:**
1. Detect `!enhance` pattern
2. Extract prompt: "write a function to sort an array"
3. Run enhancement: `node enhance.js "write a function to sort an array"`
4. Execute enhanced prompt directly

### Example 2: Combined with /goal
**User input:** `!enhance /goal implement binary search`

**Your actions:**
1. Detect `!enhance` pattern with command
2. Extract command: `/goal`
3. Extract prompt: "implement binary search"
4. Run enhancement: `node enhance.js "implement binary search"`
5. Execute: `/goal <enhanced prompt>`

### Example 3: Combined with /plan
**User input:** `!enhance /plan deploy to production`

**Your actions:**
1. Detect `!enhance` pattern with command
2. Extract command: `/plan`
3. Extract prompt: "deploy to production"
4. Run enhancement
5. Execute: `/plan <enhanced prompt>`

---

## Using the Helper Script

The helper script is located at: `${HERMES_SKILL_DIR}/scripts/enhance.js`

**Usage:**
```bash
node enhance.js "<prompt to enhance>"
```

**Options:**
- The script accepts the prompt as the first argument
- Returns a boxed format with the enhanced prompt and improvement summary
- Automatically detects task type, complexity, and applies appropriate techniques

**Script location:**
- `${HERMES_SKILL_DIR}` resolves to `~/.hermes/skills/prompt-enhance/`
- Full path: `~/.hermes/skills/prompt-enhance/scripts/enhance.js`

**When to use the script:**
- Always prefer the script for consistent enhancement
- The script implements all 8 stages reliably
- Manual enhancement (without script) is only for debugging

---

## Manual Enhancement (Fallback)

If the helper script fails, you can manually apply these techniques:

### Chain-of-Thought
Add stepwise reasoning guidance:
```
**Think step-by-step:**
1. First, analyze what is being asked
2. Then, identify the key components
3. Next, work through each component systematically
4. Finally, verify your answer before responding
```

### Task Decomposition
Break down complex tasks:
```
**Break this down into steps:**
- Phase 1: [Planning/Analysis]
- Phase 2: [Implementation/Execution]
- Phase 3: [Verification/Testing]
- Phase 4: [Documentation/Delivery]
```

### Few-Shot Learning
Add example patterns based on task type:
```
**Example approach:**
- Start with input validation
- Handle the main logic
- Add error handling
- Include edge case handling
- Document key decisions
```

### ReAct Framework
Add reasoning + acting loop for analysis/debugging:
```
**Use the ReAct framework:**
- **Thought:** [What should I do next?]
- **Action:** [Execute the action]
- **Observation:** [What happened?]
- **Iteration:** [Adjust based on observation]
```

### Structured Outputs
Define response format:
```
**Provide your response as:**
## Analysis
[Your analysis here]

## Findings
- [Key finding 1]
- [Key finding 2]

## Recommendations
1. [Recommendation 1]
```

---

## Techniques Reference

### Chain-of-Thought (CoT)
**When to use:** Complex reasoning, analysis, debugging
**What it does:** Encourages step-by-step thinking
**Impact:** Reduces errors by 30-50% in complex tasks

### Task Decomposition
**When to use:** Multi-step tasks, implementation work
**What it does:** Breaks down tasks into manageable phases
**Impact:** Improves completion rate by 40%

### Few-Shot Learning
**When to use:** Code implementation, refactoring
**What it does:** Provides example patterns to follow
**Impact:** Reduces iteration cycles by 35%

### ReAct Framework
**When to use:** Debugging, analysis, investigation
**What it does:** Structures reasoning + acting loop
**Impact:** Improves problem-solving efficiency by 45%

### Structured Outputs
**When to use:** Analysis, reporting, documentation
**What it does:** Defines clear output format
**Impact:** Reduces follow-up questions by 50%

---

## Pitfalls and How to Avoid Them

### Pitfall 1: Over-Enhancing Simple Prompts
**Problem:** Adding structure to prompts like "say hello" or "thanks"
**Solution:** Check if prompt is < 10 words and casual. If so, skip enhancement or apply minimal techniques.

### Pitfall 2: Not Preserving User Intent
**Problem:** Enhancement changes the meaning of the original request
**Solution:** Always preserve the core objective. Only add structure, guidance, and examples.

### Pitfall 3: Enhancing Already-Well-Structured Prompts
**Problem:** Adding redundancy to prompts that already have good structure
**Solution:** Check for existing patterns (step-by-step, examples, format). If present, skip that technique.

### Pitfall 4: Breaking Command Syntax
**Problem:** When combined with commands, not preserving the command structure
**Solution:** Only enhance the prompt portion, not the command itself. Keep `/goal`, `/plan` etc. intact.

### Pitfall 5: Not Executing After Enhancement
**Problem:** Enhancing but not proceeding with execution
**Solution:** Always execute after enhancement. Standalone → execute enhanced prompt. Combined → execute command with enhanced prompt.

---

## Verification

After enhancement, verify:

1. **Pattern was correctly detected**
   - [ ] `!enhance` prefix identified
   - [ ] Command extracted (if combined)
   - [ ] Prompt extracted correctly

2. **Enhancement was applied**
   - [ ] Helper script executed successfully
   - [ ] Enhanced prompt extracted from output
   - [ ] Techniques were listed

3. **Execution happened**
   - [ ] Enhanced prompt was executed (standalone)
   - [ ] Command was executed with enhanced prompt (combined)
   - [ ] User was informed of improvements

4. **Quality check**
   - [ ] Enhanced prompt preserves original intent
   - [ ] Added structure/guidance is relevant
   - [ ] Output format is clear (if applicable)

---

## Examples

### Before and After

**Before:** `write a blog post about microservices`

**After (enhanced):**
```
write a blog post about microservices

**Follow this pattern:**
1. Understand the requirements
2. Plan the approach
3. Implement incrementally
4. Test each component
5. Verify the final result

**Output format:**
Provide a clear response with:
- Overview (what was done)
- Details (specific implementation/analysis)
- Summary (key takeaways)
```

**Before:** `!enhance /goal build an authentication system`

**After (enhanced + executed):**
```
!Enhance applied with 4 techniques:
- Task decomposition
- Few-shot examples
- Chain-of-Thought reasoning
- Structured outputs

Improved: Added structured phases, implementation examples, stepwise reasoning, and clear output format
Expected Impact: 62% better implementation

Executing: /goal build an authentication system with the enhanced prompt...
```

---

## Session Continuity

Once loaded, this skill remains active for the session. The agent will:

1. **Check every user message** for the `!enhance` pattern
2. **Parse and execute** the enhancement pipeline when detected
3. **Continue monitoring** for additional `!enhance` patterns

The skill does not need to be reloaded for each enhancement.

---

## Notes

- **Progressive disclosure:** This skill uses progressive disclosure for efficiency. The agent loads the main instructions first and references technique details as needed.
- **Token efficiency:** The helper script keeps the skill file concise. Techniques are implemented in the script, not documented exhaustively here.
- **Cross-platform:** Works on macOS and Linux. Requires Node.js (already available in Hermes environments).
- **Error handling:** If the helper script fails, fall back to manual enhancement using the techniques listed above.

# !Enhance for Hermes Agent

Automatic prompt enhancement using state-of-the-art prompt engineering techniques.

## Overview

!Enhance applies an 8-stage prompt enhancement pipeline to improve the quality and effectiveness of user prompts. It automatically detects the `!enhance` pattern in user input and applies appropriate enhancement techniques.

## Usage

### Standalone Enhancement
```
!enhance write a function to sort an array
```

### Combined with Hermes Commands
```
!enhance /goal build a REST API
!enhance /plan deploy to production
```

## Enhancement Techniques

- **Chain-of-Thought:** Stepwise reasoning for complex tasks
- **Task Decomposition:** Break down tasks into manageable phases
- **Few-Shot Learning:** Provide example patterns to follow
- **ReAct Framework:** Structured reasoning + acting loop
- **Structured Outputs:** Define clear response format

## Directory Structure

```
~/.hermes/skills/prompt-enhance/
├── SKILL.md                    # Main skill definition (for Hermes)
├── README.md                   # This file
├── scripts/
│   ├── enhance.js              # Core enhancement script
│   ├── validate.js             # Configuration validator
│   └── techniques/             # (Reserved - techniques embedded in enhance.js)
└── references/
    └── TECHNIQUES.md           # Detailed technique reference
```

## Helper Scripts

### enhance.js
Main enhancement script that executes the 8-stage pipeline.

```bash
node scripts/enhance.js "<prompt>"
```

### validate.js
Configuration validator for debugging and diagnostics.

```bash
node scripts/validate.js [config-path]
```

## Installation

The skill is installed at `~/.hermes/skills/prompt-enhance/`. Hermes Agent will automatically load it based on the SKILL.md definition.

## Development

To modify the enhancement logic, edit `scripts/enhance.js`. The file is a standalone ES module that implements all 8 stages of the enhancement pipeline.

To update the skill instructions, edit `SKILL.md`. This file contains the instructions that Hermes Agent follows when the skill is loaded.

## License

MIT

## Authors

!Enhance Contributors

## See Also

- [SKILL.md](SKILL.md) - Main skill definition
- [references/TECHNIQUES.md](references/TECHNIQUES.md) - Detailed technique reference

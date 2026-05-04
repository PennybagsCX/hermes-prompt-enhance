#!/usr/bin/env node

/**
 * Configuration Validator for !Enhance
 * Validates enhancement configuration and provides diagnostics
 */

import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';

const DEFAULT_CONFIG = {
  triggers: ['!enhance', '!improve', 'enhance!', 'improve!'],
  enabledStages: ['intent', 'structure', 'techniques', 'application', 'verification'],
  outputFormat: 'boxed',
  includeOriginal: false,
};

function validateConfig(config) {
  const errors = [];
  const warnings = [];

  // Validate triggers
  if (!Array.isArray(config.triggers)) {
    errors.push('triggers must be an array');
  } else if (config.triggers.length === 0) {
    warnings.push('triggers array is empty - no enhancement triggers defined');
  }

  // Validate enabledStages
  if (!Array.isArray(config.enabledStages)) {
    errors.push('enabledStages must be an array');
  } else {
    const validStages = ['context', 'intent', 'structure', 'techniques', 'application', 'verification', 'explanation', 'iteration'];
    const invalidStages = config.enabledStages.filter(s => !validStages.includes(s));
    if (invalidStages.length > 0) {
      warnings.push(`Unknown stages: ${invalidStages.join(', ')}`);
    }
  }

  // Validate outputFormat
  if (typeof config.outputFormat !== 'string') {
    errors.push('outputFormat must be a string');
  } else if (!['boxed', 'json'].includes(config.outputFormat)) {
    warnings.push(`outputFormat "${config.outputFormat}" is not standard (expected: boxed or json)`);
  }

  // Validate includeOriginal
  if (typeof config.includeOriginal !== 'boolean') {
    errors.push('includeOriginal must be a boolean');
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

function loadConfig(configPath) {
  if (!configPath || !existsSync(configPath)) {
    return DEFAULT_CONFIG;
  }

  try {
    const content = readFileSync(configPath, 'utf-8');
    const config = JSON.parse(content);
    return { ...DEFAULT_CONFIG, ...config };
  } catch (error) {
    throw new Error(`Failed to load config from ${configPath}: ${error.message}`);
  }
}

/**
 * CLI interface
 */
if (import.meta.url === `file://${process.argv[1]}`) {
  const configPath = process.argv[2];

  let config;
  try {
    config = loadConfig(configPath);
  } catch (error) {
    console.error(`Error loading configuration: ${error.message}`);
    process.exit(1);
  }

  const validation = validateConfig(config);

  console.log('Configuration Validation Results:\n');

  if (validation.valid) {
    console.log('✓ Configuration is valid\n');
  } else {
    console.log('✗ Configuration has errors\n');
  }

  if (validation.errors.length > 0) {
    console.log('Errors:');
    validation.errors.forEach(error => console.log(`  - ${error}`));
    console.log('');
  }

  if (validation.warnings.length > 0) {
    console.log('Warnings:');
    validation.warnings.forEach(warning => console.log(`  - ${warning}`));
    console.log('');
  }

  console.log('Configuration:');
  console.log(`  Triggers: ${config.triggers.join(', ')}`);
  console.log(`  Enabled stages: ${config.enabledStages.join(', ')}`);
  console.log(`  Output format: ${config.outputFormat}`);
  console.log(`  Include original: ${config.includeOriginal}`);

  process.exit(validation.valid ? 0 : 1);
}

export { validateConfig, loadConfig, DEFAULT_CONFIG };

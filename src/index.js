#!/usr/bin/env node

/**
 * Entry point for the create-prism CLI.
 * This file uses Commander to parse command-line arguments and Prompts to
 * interactively ask the user for missing configuration, then calls the
 * scaffold helpers to generate the new project.
 */

const { program } = require('commander');
const prompts = require('prompts');
const path = require('path');
const fs = require('fs-extra');
const pc = require('picocolors');
const { copyTemplate, replaceTokens, renameGitignore, installDependencies } = require('./helpers');
const pkg = require('../package.json');

/**
 * Main execution function for the CLI.
 * It parses flags, prompts for fallbacks, and executes the scaffold process.
 */
async function run() {
  program
    .name('create-prism')
    .description('Scaffold a Node.js + Express + Prisma (MySQL) starter project')
    .version(pkg.version)
    .argument('[project-directory]', 'Directory to create the project in')
    .option('--js', 'Initialize a JavaScript project')
    .option('--ts', 'Initialize a TypeScript project')
    .option('--skip-install', 'Skip installing npm dependencies')
    .parse(process.argv);

  const options = program.opts();
  let [projectDirectory] = program.args;

  // Prompt for project directory if not provided as an argument
  if (!projectDirectory) {
    const res = await prompts({
      type: 'text',
      name: 'dir',
      message: 'What is your project named?',
      initial: 'my-app'
    });
    projectDirectory = res.dir;
    
    if (!projectDirectory) {
      console.log(pc.red('Project directory is required. Exiting.'));
      process.exit(1);
    }
  }

  // Determine language preference using flags or interactive prompt
  let language = options.js ? 'js' : options.ts ? 'ts' : null;

  if (!language) {
    const res = await prompts({
      type: 'select',
      name: 'lang',
      message: 'Which language do you want to use?',
      choices: [
        { title: 'JavaScript', value: 'js' },
        { title: 'TypeScript', value: 'ts' }
      ]
    });
    language = res.lang;

    if (!language) {
      console.log(pc.red('Language selection is required. Exiting.'));
      process.exit(1);
    }
  }

  const targetDir = path.resolve(process.cwd(), projectDirectory);
  const templateDir = path.resolve(__dirname, '..', 'templates', language);
  const projectName = path.basename(targetDir);

  if (await fs.pathExists(targetDir)) {
    console.error(pc.red(`\nError: Directory ${targetDir} already exists.`));
    process.exit(1);
  }

  console.log(`\nScaffolding project in ${pc.green(targetDir)}...\n`);

  // Scaffold steps
  await copyTemplate(templateDir, targetDir);
  await replaceTokens(targetDir, projectName);
  await renameGitignore(targetDir);

  if (!options.skipInstall) {
    installDependencies(targetDir);
  } else {
    console.log(pc.yellow('Skipping npm install as requested.'));
  }

  console.log(pc.green(`\nSuccess! Created ${projectName} at ${targetDir}`));
  console.log('\nInside that directory, you can run several commands:\n');
  if (options.skipInstall) {
    console.log(pc.cyan(`  npm install`));
  }
  console.log(pc.cyan(`  npm run dev`));
  console.log('\nGet started by typing:\n');
  console.log(pc.cyan(`  cd ${projectDirectory}`));
  if (options.skipInstall) {
    console.log(pc.cyan(`  npm install`));
  }
  console.log(pc.cyan(`  npm run dev`));
  console.log();
}

run().catch((err) => {
  console.error(pc.red('An unexpected error occurred:'), err);
  process.exit(1);
});

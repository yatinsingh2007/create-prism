/**
 * Helpers module for the create-prism CLI tool.
 * Provides utility functions to scaffold a new Express + Prisma project.
 */

const fs = require('fs-extra');
const path = require('path');
const { execSync } = require('child_process');

/**
 * Copies the selected template (JS or TS) to the target project directory.
 * We use fs-extra's copy function to easily recursively copy all files and folders.
 * 
 * @param {string} templateDir - The source directory of the template.
 * @param {string} targetDir - The destination directory for the new project.
 */
async function copyTemplate(templateDir, targetDir) {
  try {
    await fs.copy(templateDir, targetDir);
  } catch (err) {
    console.error('Failed to copy template:', err);
    process.exit(1);
  }
}

/**
 * Walks through all files in the target directory and replaces any instances 
 * of the '{{PROJECT_NAME}}' token with the actual provided project name.
 * We skip the node_modules folder to avoid unnecessary file reads and potential issues.
 * 
 * @param {string} targetDir - The path to the new project directory.
 * @param {string} projectName - The name of the new project.
 */
async function replaceTokens(targetDir, projectName) {
  const files = await fs.readdir(targetDir);

  for (const file of files) {
    const fullPath = path.join(targetDir, file);
    const stat = await fs.stat(fullPath);

    if (stat.isDirectory()) {
      if (file !== 'node_modules') {
        // Recursively process subdirectories
        await replaceTokens(fullPath, projectName);
      }
    } else {
      // It's a file, we can read its contents and replace the token
      const content = await fs.readFile(fullPath, 'utf-8');
      if (content.includes('{{PROJECT_NAME}}')) {
        const updatedContent = content.replace(/\{\{PROJECT_NAME\}\}/g, projectName);
        await fs.writeFile(fullPath, updatedContent, 'utf-8');
      }
    }
  }
}

/**
 * Renames the 'gitignore' file to '.gitignore'.
 * NPM strips '.gitignore' files during package publishing, so we must store
 * it as 'gitignore' in the template and rename it back during scaffolding.
 * 
 * @param {string} targetDir - The project directory path.
 */
async function renameGitignore(targetDir) {
  const gitignorePath = path.join(targetDir, 'gitignore');
  const dotGitignorePath = path.join(targetDir, '.gitignore');

  if (await fs.pathExists(gitignorePath)) {
    await fs.move(gitignorePath, dotGitignorePath);
  }
}

/**
 * Executes 'npm install' in the new project directory.
 * We use execSync to run the command synchronously so the CLI waits for 
 * dependencies to finish installing before completing the script.
 * 
 * @param {string} targetDir - The path to the newly created project.
 */
function installDependencies(targetDir) {
  try {
    console.log('Installing dependencies...');
    execSync('npm install', { cwd: targetDir, stdio: 'inherit' });
  } catch (err) {
    console.error('Failed to install dependencies:', err);
  }
}

module.exports = {
  copyTemplate,
  replaceTokens,
  renameGitignore,
  installDependencies
};

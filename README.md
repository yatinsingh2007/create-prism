# create-prism

A fast, no-nonsense CLI to scaffold Node.js + Express + Prisma (MySQL) starter projects in JavaScript or TypeScript.

## Installation

You can run the CLI without installing it globally using `npx`:

```bash
npx create-prism@latest
```

Or you can install it globally:

```bash
npm install -g create-prism
```

*Note: The CLI is also available via the `refract` alias.*

## Usage

```bash
npx create-prism [project-directory] [options]
```

If you don't provide a `project-directory` or the language flag, the CLI will interactively prompt you for them.

### Options

- `--js`: Initialize a JavaScript project.
- `--ts`: Initialize a TypeScript project.
- `--skip-install`: Skip installing npm dependencies automatically.

### Examples

**Interactive Mode:**

```bash
npx create-prism
```

**Scaffold a TypeScript project named "my-api":**

```bash
npx create-prism my-api --ts
```

**Scaffold a JavaScript project without installing dependencies:**

```bash
npx create-prism my-app --js --skip-install
```

## Features

- **Express.js** set up for rapid REST API development.
- **Prisma ORM** pre-configured for MySQL.
- Support for **JavaScript** and **TypeScript**.
- Pre-configured project structure (controllers, routes, db config).

## License

[MIT](LICENSE)

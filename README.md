# Basalt

**A formula library for Obsidian.**

Basalt is an Obsidian plugin that helps you organize, manage, and insert mathematical and scientific formulas directly into your notes.

Whether you're studying calculus, physics, chemistry, or other technical subjects, Basalt provides a centralized library for keeping your formulas organized and accessible.

## Features

### Formula library
- Create, edit, and delete custom formulas.
- Organize formulas into categories.
- Add descriptions and tags to formulas.
- Search your formula collection.
- Insert formulas directly into your active note.
- Choose between inline and block insertion modes.

### Built-in formula collections

Basalt includes formula presets covering several academic subjects and curricula.

| Collection | Coverage |
|---|---|
| Original presets | Core mathematical and scientific formulas |
| IB & A-Level expansion | Mathematics, physics, and chemistry |
| AP presets | AP Calculus BC, AP Physics, and AP Chemistry |

Presets are installed into your formula library and can be managed alongside your own formulas.

### Category management
- Create custom categories.
- Edit category names and descriptions.
- Delete individual categories.
- Delete all empty categories at once.
- Preserve categories that still contain formulas.

### Library maintenance
- View formula and category statistics.
- View custom formula statistics.
- Manage your formula library through the plugin settings.
- Optionally enable the destructive formula-wipe feature.

## Getting started

1. Install and enable Basalt in Obsidian.
2. Open the Basalt formula library using the ribbon icon or command.
3. Browse the available formulas or create your own.
4. Select a formula to insert it into your active note.
5. Choose inline or block display mode.

## Commands

Basalt provides the following commands:

| Command ID | Description |
|---|---|
| `open-formula-library` | Open the formula library |
| `insert-formula` | Insert a formula into the active note |
| `open-preset-library` | Open the preset library |

You can access these through Obsidian's Command Palette.

## Formula organization

Each formula contains the following information:

| Field | Description |
|---|---|
| Name | Formula name |
| Description | Explanation of the formula |
| Category | Subject or topic classification |
| Tags | Additional searchable keywords |
| LaTeX | Mathematical expression |

This structure makes it easier to maintain a reusable collection of formulas across different subjects.

## Development

Basalt is built with TypeScript and the Obsidian plugin API.

### Requirements

- Node.js
- npm
- Obsidian

### Setup

Clone the repository:

```bash
git clone <repository-url>
cd basalt
```

Install dependencies:

```bash
npm install
```

### Development build

Run the development build:

```bash
npm run dev
```

### Production build

Build the plugin:

```bash
npm run build
```

### Lint

Check the codebase with ESLint:

```bash
npm run lint
```

## Project structure

```text
basalt/
├── src/
│   ├── core/
│   │   ├── FormulaManager.ts
│   │   └── FormulaStorage.ts
│   ├── models/
│   │   ├── BasaltData.ts
│   │   ├── Category.ts
│   │   └── Formula.ts
│   ├── presets/
│   │   ├── apPresets.ts
│   │   ├── ibALevelExpansion.ts
│   │   └── types.ts
│   ├── ui/
│   │   ├── CategoryManagerModal.ts
│   │   ├── FormulaEditorModal.ts
│   │   ├── FormulaLibraryModal.ts
│   │   └── PresetLibraryModal.ts
│   ├── main.ts
│   └── settings.ts
├── styles.css
├── manifest.json
├── package.json
└── README.md
```

## Contributing

Contributions, bug reports, and suggestions are welcome.

If you encounter a problem or have an idea for improving Basalt, consider opening an issue or submitting a pull request.

## License

Add your project's chosen license here.
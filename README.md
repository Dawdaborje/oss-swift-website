# OSS Swift Apps

An open-source home for focused software that makes business calculations easier to inspect and trust. The suite currently includes a deterministic payroll engine and its companion tax-rules project.

## Projects

| Project | What it does | Repository |
| --- | --- | --- |
| [Swift Payroll Engine](https://github.com/Dawdaborje/swift_payroll_engine) | Rust payroll calculation engine with exact decimal arithmetic, dependency-ordered components, and explainable results. Available as a CLI, Rust crate, Python binding, and JavaScript/WebAssembly package. | [Source](https://github.com/Dawdaborje/swift_payroll_engine) · [Live demo](https://oss-swift.netlify.app/demo) |
| [Swift Tax Rules](https://github.com/borjes-tech/swift_tax_rules) | Companion project for maintaining open tax rules to use with the payroll engine. | [Source](https://github.com/borjes-tech/swift_tax_rules) |

The project pages contain the current details and documentation links. Tax-rule implementation and release details are maintained in the [Swift Tax Rules repository](https://github.com/borjes-tech/swift_tax_rules).

## Website

This repository contains the OSS Swift Apps website, built with SvelteKit, Svelte 5, TypeScript, and Tailwind CSS. It includes the project directory, payroll engine documentation, and an interactive browser demo powered by WebAssembly.

### Run locally

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

To create and preview a production build:

```sh
npm run build
npm run preview
```

## Principles

- **Deterministic calculations:** business numbers should produce reproducible results.
- **Explicit validation:** invalid or incomplete inputs should be reported clearly.
- **Inspectable logic:** rules and calculations should be understandable and reviewable.
- **Practical integration:** projects should be usable through suitable libraries, command-line tools, or browser bindings.

## License

The website repository is distributed under the MIT License. See the license file in each project repository for that project's terms.

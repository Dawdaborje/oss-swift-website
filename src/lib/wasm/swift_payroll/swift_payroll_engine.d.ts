/* tslint:disable */
/* eslint-disable */

/**
 * A compiled salary structure. Throws if the structure is invalid.
 */
export class Payroll {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * Compiles a structure (an object, or its JSON text).
     */
    constructor(structure: any);
    /**
     * One result per employee, in the CLI's shape: a payslip or `{ employee_id, error }`.
     */
    runAll(employees: any, explain?: boolean | null): any;
    /**
     * One payslip. Throws if this employee can't be calculated.
     */
    run(employee: any, explain?: boolean | null): any;
    /**
     * Warnings found while compiling.
     */
    readonly warnings: string[];
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_payroll_free: (a: number, b: number) => void;
    readonly payroll_new: (a: any) => [number, number, number];
    readonly payroll_run: (a: number, b: any, c: number) => [number, number, number];
    readonly payroll_runAll: (a: number, b: any, c: number) => [number, number, number];
    readonly payroll_warnings: (a: number) => [number, number];
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __externref_drop_slice: (a: number, b: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;

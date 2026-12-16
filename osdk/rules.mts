// Declarative validation rules for the in-process OSDK action runtime.
// Shared verbatim by app-hozon, app-fairu and app-shashin; each repo's
// constants.mts declares its ACTION_BINDINGS with these shapes.
import type { ImpactScope } from "./consent.mts";

export type ActionKind = "create" | "modify" | "delete";
export type Scalar = string | number | boolean;
export type StoredRecord = Record<string, unknown>;

export interface ReferenceRule {
  /** Local object type the parameter (or existing field) points to. */
  readonly objectType: string;
  /** Field values the referenced object must have, e.g. { lifecycleState: ["active"] }. */
  readonly state?: Readonly<Record<string, readonly Scalar[]>>;
}

export interface ConsentRule {
  /** Parameter whose value decides the impact scope (e.g. granteeKind). */
  readonly audienceParam: string;
  readonly impact: Readonly<Record<string, ImpactScope>>;
  readonly reversible: boolean;
  readonly personalData: boolean;
}

export interface ActionRule {
  readonly objectType: string;
  readonly primaryKey: string;
  readonly kind: ActionKind;
  /** Parameters that must be present and non-empty. */
  readonly required?: readonly string[];
  /** Parameters that may be present. Anything not listed is rejected. */
  readonly optional?: readonly string[];
  readonly enums?: Readonly<Record<string, readonly Scalar[]>>;
  readonly nonNegative?: readonly string[];
  /** Foreign keys checked against the merged record (existing + params). */
  readonly references?: Readonly<Record<string, ReferenceRule>>;
  /** Field values the existing object must have before a modify or delete. */
  readonly requireState?: Readonly<Record<string, readonly Scalar[]>>;
  /** Values filled on create when the parameter is absent. */
  readonly defaults?: Readonly<Record<string, Scalar>>;
  /** Values forced on every successful execution. */
  readonly set?: Readonly<Record<string, Scalar>>;
  /** Fields removed on success, e.g. trashedAt when restoring. */
  readonly clear?: readonly string[];
  /** Fields set to the execution time unless a parameter provides them. */
  readonly stampNow?: readonly string[];
  /** Create a record from an existing one: `param` names the source primary key. */
  readonly copyFrom?: { readonly param: string; readonly fields: readonly string[] };
  readonly consent?: ConsentRule;
}

export interface GuardContext {
  readonly params: Readonly<Record<string, unknown>>;
  readonly existing?: Readonly<StoredRecord>;
  readonly merged: Readonly<StoredRecord>;
  list(objectType: string): readonly StoredRecord[];
  get(objectType: string, primaryKey: string): StoredRecord | undefined;
}

/** Domain-specific check: return a rejection reason, or undefined to pass. */
export type ActionGuard = (ctx: GuardContext) => string | undefined;

/** Parameters every action may carry in addition to its own. */
export const ENVELOPE_PARAMS = [
  "egressPermitted",
  "executionMode",
  "validationDigest",
  "governanceStatus",
  "createdAt",
  "consentReceiptId",
  "consentScope",
  "actor",
] as const;

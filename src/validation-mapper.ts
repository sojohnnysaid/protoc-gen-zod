/**
 * Maps buf.validate annotations to Zod validation chains
 *
 * Note: Reading field extensions at plugin runtime requires special handling.
 * This initial version provides a stub that can be enhanced to parse the
 * buf.validate.field extension from the proto descriptor.
 */

import type { DescField } from "@bufbuild/protobuf";

export interface ValidationChain {
  /** Zod methods to chain, e.g., [".min(1)", ".max(100)", ".email()"] */
  methods: string[];
  /** Whether the field is required (affects optional handling) */
  required: boolean;
  /** Whether enum should filter out UNSPECIFIED (value 0) */
  enumDefinedOnly: boolean;
}

/**
 * Extracts buf.validate constraints from a field and returns Zod validation chain
 *
 * TODO: Implement full buf.validate parsing. This requires:
 * 1. Generating TypeScript from buf/validate/validate.proto
 * 2. Reading the field extension using getExtension()
 * 3. Mapping the constraint values to Zod methods
 *
 * For now, this returns an empty chain. The annotations in the proto files
 * are still useful for backend validation with protovalidate-go.
 */
export function getValidationChain(_field: DescField): ValidationChain {
  // Return empty chain for now
  // Enhancement: Parse field.proto.options to extract buf.validate rules
  return {
    methods: [],
    required: false,
    enumDefinedOnly: false,
  };
}

/**
 * Check if a field is marked as required via buf.validate
 */
export function isFieldRequired(_field: DescField): boolean {
  // Enhancement: Check field.proto.options for buf.validate.field.required
  return false;
}

/**
 * Check if an enum field should exclude UNSPECIFIED value
 */
export function shouldExcludeEnumUnspecified(_field: DescField): boolean {
  // Enhancement: Check field.proto.options for buf.validate.field.enum.defined_only
  return false;
}

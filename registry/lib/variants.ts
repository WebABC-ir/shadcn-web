import { cn } from "cn";

type VariantSchema = Record<string, Record<string, string>>;

type VariantSelection<T extends VariantSchema> = {
  [K in keyof T]?: keyof T[K];
};

export interface VariantsConfig<T extends VariantSchema> {
  base?: string;
  variants: T;
  defaultVariants?: VariantSelection<T>;
  compoundVariants?: Array<VariantSelection<T> & { className: string }>;
}

export type VariantProps<F> = F extends (
  props?: infer P & { className?: string },
) => string
  ? Omit<NonNullable<P>, "className">
  : never;

/**
 * Pure, zero-dependency replacement for `class-variance-authority` (CVA),
 * backed by `cn` for conflict-free Tailwind CSS class merging.
 */
export function createVariants<T extends VariantSchema>(
  config: VariantsConfig<T>,
) {
  return (props?: VariantSelection<T> & { className?: string }): string => {
    const classes: Array<string | undefined> = [config.base];
    const resolved: Record<string, string | undefined> = {};

    for (const key of Object.keys(config.variants) as Array<keyof T>) {
      const value = props?.[key] ?? config.defaultVariants?.[key];
      resolved[key as string] = value as string | undefined;
      if (value !== undefined) {
        classes.push(config.variants[key][value as string]);
      }
    }

    if (config.compoundVariants) {
      for (const compound of config.compoundVariants) {
        let matches = true;
        for (const [key, expected] of Object.entries(compound)) {
          if (key === "className") continue;
          if (resolved[key] !== expected) {
            matches = false;
            break;
          }
        }
        if (matches) {
          classes.push(compound.className);
        }
      }
    }

    classes.push(props?.className);
    return cn(...classes);
  };
}

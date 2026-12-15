export const families = [
  {
    id: 'posit-infra',
    label: 'Posit infrastructure',
  },
  {
    id: 'r-cran',
    label: 'R and CRAN tooling',
  },
  {
    id: 'data-bayesian',
    label: 'Statistical computing',
  },
  { id: 'games', label: 'Games' },
  { id: 'misc', label: 'Other' },
] as const;

export type FamilyId = (typeof families)[number]['id'];

export const familyOrder: string[] = families.map((f) => f.id);

export const familyLabel = (id: string): string =>
  families.find((f) => f.id === id)?.label ?? 'Other';

interface Sortable {
  data: { category: string; order: number };
}

/** Sort projects by family, then by their order within the family. */
export const byFamily = <T extends Sortable>(a: T, b: T): number =>
  familyOrder.indexOf(a.data.category) - familyOrder.indexOf(b.data.category) ||
  a.data.order - b.data.order;

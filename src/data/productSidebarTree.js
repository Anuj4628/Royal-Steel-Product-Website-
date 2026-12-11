import { toGradeSlug } from './gradeDetails';
import { PRODUCT_DROPDOWN_COLUMNS } from './navigation';
import { getProductDescriptionEntry } from './productDescriptions';
import { getProductBySlug } from './productMaterials';
import { getProductTypesForMaterial } from './productTypes';
import {
  getGradeSeoUrl,
  getMaterialSeoUrl,
  getTypeSeoUrl,
} from '../utils/seoRoutes';

let cachedTree = null;

/**
 * Derives the complete 3-level navigation hierarchy directly from the existing
 * product, material, grade, and product-type datasets without duplicating data:
 * Product Category -> Materials -> (Grades first, Types second when supported).
 */
export function getProductSidebarTree() {
  if (cachedTree) return cachedTree;

  const flatProducts = PRODUCT_DROPDOWN_COLUMNS.flat();

  cachedTree = flatProducts.map((navItem) => {
    const product = getProductBySlug(navItem.slug);

    const materials = product.materials.map((mat) => {
      const descEntry = getProductDescriptionEntry(product.slug, mat.id);
      const grades = (descEntry.grades || []).map((gradeLabel) => {
        const gSlug = toGradeSlug(gradeLabel);
        return {
          label: gradeLabel,
          slug: gSlug,
          href: getGradeSeoUrl(product.slug, mat.id, gSlug),
        };
      });

      const typeData = getProductTypesForMaterial(product.slug, mat.id, mat.name);
      const types = (typeData.types || []).map((t) => ({
        slug: t.slug,
        name: t.name,
        href: getTypeSeoUrl(product.slug, mat.id, t.slug),
      }));

      return {
        id: mat.id,
        name: mat.name,
        href: getMaterialSeoUrl(product.slug, mat.id),
        grades,
        typesHeading: typeData.heading || 'Types',
        types,
      };
    });

    return {
      slug: navItem.slug,
      label: navItem.label,
      href: navItem.href,
      materials,
    };
  });

  return cachedTree;
}

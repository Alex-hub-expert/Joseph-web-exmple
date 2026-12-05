import test from "node:test";
import assert from "node:assert/strict";
import {
  SPATIAL_NODES,
  clampPointerParallax,
  computeDampFactor,
  filterProjects,
  getNodeCartesianPosition,
  getRelatedProjects,
  getSpatialNodeById,
} from "./universe";

test("all 6 CSH spatial nodes resolve valid cartesian positions", () => {
  assert.equal(SPATIAL_NODES.length, 6);
  for (const node of SPATIAL_NODES) {
    const [x, y, z] = getNodeCartesianPosition(node);
    const planarDist = Math.hypot(x, z);
    assert.ok(Math.abs(planarDist - node.orbitRadius) < 0.0001);
    assert.equal(y, node.orbitElevation);
  }
});

test("getSpatialNodeById returns matching node or null", () => {
  const commerce = getSpatialNodeById("commerce");
  assert.equal(commerce?.title, "Commerce");
  assert.equal(getSpatialNodeById(null), null);
});

test("clampPointerParallax bounds normalized inputs safely", () => {
  const extreme = clampPointerParallax(5, -4, 0.5);
  assert.deepEqual(extreme, { x: 0.5, y: -0.5 });
});

test("filterProjects and getRelatedProjects handle category filtering cleanly", () => {
  const sample = [
    { slug: "a", category: "E-commerce" as const, tags: ["Shopify"] },
    { slug: "b", category: "Web Development" as const, tags: ["React"] },
    { slug: "c", category: "E-commerce" as const, tags: ["UX"] },
  ];

  assert.equal(filterProjects(sample, "All").length, 3);
  assert.equal(filterProjects(sample, "E-commerce").length, 2);

  const related = getRelatedProjects(sample, "a", 2);
  assert.equal(related.length, 2);
  assert.equal(related[0].slug, "c");
});

test("computeDampFactor produces bounded exponential smoothing factor", () => {
  const factor = computeDampFactor(6, 0.016);
  assert.ok(factor > 0 && factor < 1);
  assert.equal(computeDampFactor(6, 0), 0);
});

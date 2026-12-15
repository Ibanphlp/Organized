import { describe, expect, test } from 'vitest';
import { Material, MaterialNode } from '../src/linkedList';
import { merge_sort, SortCriterion } from '../src/mergeSort';

function buildList(materials: Material[]): MaterialNode | null {
    let head: MaterialNode | null = null;
    for (const material of materials) {
        head = new MaterialNode(material, head);
    }
    return head;
}

function ids(head: MaterialNode | null): number[] {
    const result: number[] = [];
    for (let current = head; current !== null; current = current.next) {
        result.push(current.material.id);
    }
    return result;
}

const byId: SortCriterion[] = [{ tag: "ID", reverse: false }];

describe('linked list', () => {
    test('a material keeps its id, type and name', () => {
        const material = new Material(0, "WIRE", "usb");
        expect(material.id).toBe(0);
        expect(material.type).toBe("WIRE");
        expect(material.name).toBe("usb");
    });

    test('materials are stored in reverse order', () => {
        const head = buildList([new Material(0, "WIRE", "a"), new Material(1, "WIRE", "b")]);
        expect(ids(head)).toEqual([1, 0]);
    });
});

describe('merge sort', () => {
    test('an empty list stays empty', () => {
        expect(merge_sort(null, byId)).toBeNull();
    });

    test('sort by ID', () => {
        const head = buildList([new Material(2, "WIRE", "a"), new Material(0, "WIRE", "b"), new Material(1, "WIRE", "c")]);
        expect(ids(merge_sort(head, byId))).toEqual([0, 1, 2]);
    });

    test('sort by NAME in reverse', () => {
        const head = buildList([new Material(0, "WIRE", "b"), new Material(1, "WIRE", "c"), new Material(2, "WIRE", "a")]);
        expect(ids(merge_sort(head, [{ tag: "NAME", reverse: true }]))).toEqual([1, 0, 2]);
    });

    test('sort by TYPE then ID', () => {
        const head = buildList([new Material(0, "WIRE", "a"), new Material(1, "ACTUATOR", "b"), new Material(2, "WIRE", "c")]);
        const criteria: SortCriterion[] = [{ tag: "TYPE", reverse: false }, { tag: "ID", reverse: false }];
        expect(ids(merge_sort(head, criteria))).toEqual([1, 0, 2]);
    });
});

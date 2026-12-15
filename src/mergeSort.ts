import { Material, MaterialNode } from "./linkedList";

export type SortCriterion = { tag: "ID" | "TYPE" | "NAME"; reverse: boolean };

function compareStrings(a: string, b: string): number {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
}

function compare(a: Material, b: Material, criteria: SortCriterion[]): number {
    for (const criterion of criteria) {
        let diff: number;
        if (criterion.tag === "ID") {
            diff = a.id - b.id;
        } else if (criterion.tag === "TYPE") {
            diff = compareStrings(a.type, b.type);
        } else {
            diff = compareStrings(a.name, b.name);
        }
        if (criterion.reverse) diff = -diff;
        if (diff !== 0) return diff;
    }
    return 0;
}

function cut(head: MaterialNode): [MaterialNode, MaterialNode] {
    let slow: MaterialNode | null = head;
    let fast: MaterialNode | null = head;
    let beforeMiddle: MaterialNode | null = null;

    while (fast !== null && fast.next !== null && slow !== null) {
        beforeMiddle = slow;
        slow = slow.next;
        fast = fast.next.next;
    }

    if (beforeMiddle === null || slow === null) {
        throw new Error("2 required nodes");
    }

    beforeMiddle.next = null;
    return [head, slow];
}


export function merge(left: MaterialNode | null, right: MaterialNode | null, sorting: SortCriterion[]): MaterialNode | null {
    let head: MaterialNode | null = null;
    let tail: MaterialNode | null = null;

    while (left !== null && right !== null) {
        let chosen: MaterialNode;
        if (compare(left.material, right.material, sorting) <= 0) {
            chosen = left;
            left = left.next;
        } else {
            chosen = right;
            right = right.next;
        }
        if (tail === null) {
            head = chosen;
        } else {
            tail.next = chosen;
        }
        tail = chosen;
    }
    if (tail === null) {
        return left ?? right;
    }
    tail.next = left ?? right;
    return head;
}

export function merge_sort(head: MaterialNode | null, sorting: SortCriterion[]): MaterialNode | null {
    if (head === null || head.next === null) {
        return head;
    }
    const [left, right] = cut(head);
    return merge(merge_sort(left, sorting), merge_sort(right, sorting), sorting);
}
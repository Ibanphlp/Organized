import { workshopShell } from './shell';
import { merge_sort, SortCriterion } from './mergeSort';
import { Material, MaterialNode } from './linkedList';

type Workshop = {
    head: MaterialNode | null;
    nextId: number;
};

const workshop: Workshop = { head: null, nextId: 0 };

function add(data: Workshop, args: string[]): number {
    if (args.length === 0 || args.length % 2 !== 0) {
        console.error("add: invalid arguments");
        return 84;
    }
    for (let i = 0; i < args.length; i += 2) {
        const type = args[i];
        const name = args[i + 1];
        if (type !== "ACTUATOR" && type !== "DEVICE" && type !== "PROCESSOR"
            && type !== "SENSOR" && type !== "WIRE") {
            console.error("add: invalid type");
            return 84;
        }
        const material = new Material(data.nextId, type, name);
        data.head = new MaterialNode(material, data.head);
        data.nextId++;
        console.log(`${material.type} n°${material.id} - "${material.name}" added.`);
    }
    return 0;
}

function del(data: Workshop, args: string[]): number {
    if (args.length === 0) {
        console.error("del: invalid arguments");
        return 84;
    }
    for (const arg of args) {
        const id = Number(arg);
        if (!Number.isInteger(id) || id < 0) {
            console.error(`del: "${arg}" is not a valid id`);
            return 84;
        }
        let current = data.head;
        let prev: MaterialNode | null = null;
        let found = false;
        while (current !== null) {
            const material = current.material;
            if (material.id === id) {
                if (prev === null) {
                    data.head = current.next;
                } else {
                   prev.next = current.next;
                }
                console.log(`${material.type} n°${material.id} - "${material.name}" deleted.`);
                found = true;
                break;
            }
            prev = current;
            current = current.next;
        }
        if (!found) {
            console.error(`del: the material with the id ${arg} doesn't exist`);
            return 84;
        }
    }
    return 0;
}

function sort(data: Workshop, args: string[]): number {
    const criteria: SortCriterion[] = [];
    for (const arg of args) {
        const last = criteria[criteria.length - 1];
        if (arg === "-r" && last !== undefined && !last.reverse) {
            last.reverse = true;
        } else if (arg === "ID" || arg === "TYPE" || arg === "NAME") {
            criteria.push({ tag: arg, reverse: false });
        } else {
            console.error("sort: invalid arguments");
            return 84;
        }
    }
    if (criteria.length === 0) {
        console.error("sort: invalid arguments");
        return 84;
    }
    data.head = merge_sort(data.head, criteria);
    return 0;
}

function disp(data: Workshop, args: string[]): number {
    if (args.length !== 0) {
        console.error("disp: invalid arguments");
        return 84;
    }
    let current = data.head;
    while (current !== null) {
        const material = current.material;
        console.log(`${material.type} n°${material.id} - "${material.name}"`);
        current = current.next;
    }
    return 0;
}

workshopShell(workshop, { add, del, sort, disp })
    .then((code) => process.exit(code));

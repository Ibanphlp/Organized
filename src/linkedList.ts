export type MaterialType = "ACTUATOR" | "DEVICE" | "PROCESSOR" | "SENSOR" | "WIRE";

// Material class
export class Material {
    id: number;
    type: MaterialType;
    name: string;

    constructor(id: number, type: MaterialType, name: string) {
        this.id = id;
        this.type = type;
        this.name = name;
    }
}

// Chained list node
export class MaterialNode {
    material: Material;
    next: MaterialNode | null;

    constructor(material: Material, next: MaterialNode | null) {
        this.material = material;
        this.next = next;
    }
}
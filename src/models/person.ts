import {Entity} from "./entity";

class Person extends Entity{
    name : String;
    role : string
    malheur : number[];
    vitesse : number;

    constructor(nom : string, role: string, vitess : number, x : number, y: number) {
        super([
            Entity.k.pos(x,y)
        ]);
    }
}
import {Comp, GameObj, Vec2} from "kaplay";
import { k } from "../main"
export class Entity{
    id: number;
    gameObj: GameObj;
    protected readonly k = k

    constructor(component: (Comp | string | Record<string, any>)[]) {
        this.gameObj = k.add([
            ...component,
            { classInstance: this}
        ])
    }

    get _id(){
        return this.id;
    }

    get pos():Vec2 {
        return this.gameObj.pos;
    }

    destroy(){
        this.gameObj.destroy();
    }
}
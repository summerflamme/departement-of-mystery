import {Comp, GameObj, KAPLAYCtx, Vec2} from "kaplay";
export class Entity{
    readonly id: number;
    private static nextId: number = 0;
    gameObj: GameObj;
    protected readonly k: KAPLAYCtx;

    constructor(k: KAPLAYCtx,component: (Comp | string | Record<string, any>)[], ) {
        this.k = k
        this.gameObj = k.add([
            ...component,
            { classInstance: this}
        ])
        this.id = Entity.nextId++
    }

    get pos():Vec2 {
        return this.gameObj.pos;
    }

    destroy(){
        this.gameObj.destroy();
    }
}
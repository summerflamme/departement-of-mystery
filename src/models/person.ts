import {Entity} from "./entity";
import {KAPLAYCtx, Vec2} from "kaplay";


export class Person extends Entity{
    private name: string;
    private role : string
    private malheur : number[] = [];
    private speed : number;
    private path: Vec2[] = [];
    private currentIndex : number


    constructor(name: string, role: string, speed: number, x: number, y: number, k: KAPLAYCtx) {
        super(k, [
            k.pos(x, y),
            k.sprite("bean"),
            k.area(),
            k.body(),
            "PNJ",

        ]);
        this.name = name;
        this.role = role;
        this.speed = speed;
        this.gameObj.onUpdate(() =>{
            if(this.path.length === 0) return;
            const target = this.path[this.currentIndex];
            this.gameObj.moveTo(target, this.speed)
            if(this.pos.dist(target)<1){
                this.currentIndex = (this.currentIndex + 1) % this.path.length;
            }
        });
    }

   public setPath(path: Vec2[]) :void{
        this.path = path;
        this.currentIndex = 0;
   }

}
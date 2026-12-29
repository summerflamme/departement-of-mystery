import { KAPLAYCtx } from "kaplay";
import {Person} from "../models/person.ts"
export class GameManager {
    static #instance: GameManager;

    private constructor() {}

    public static get instance(): GameManager {
        if(!GameManager.#instance){
            GameManager.#instance = new GameManager();
        }
        return GameManager.#instance;
    }

    public start(k: KAPLAYCtx<{}, never>): void {
        k.loadRoot("./");


        k.loadSprite("bean", "sprites/bean.png");

        // k.add([k.pos(120, 80), k.sprite("bean")]);

        k.onMousePress(() => k.addKaboom(k.mousePos()));

        const player = new Person("Louna", "Développeuse", 200, 500, 600, k);

        console.log(player);
        console.log("pos avant moveTO ",   player.pos);
        console.log(player.id);

        player.setPath([
            k.vec2(100,100),
            k.vec2(300,300),
            k.vec2(300,800),
            k.vec2(800,800),
        ])

        // player.moveTo(100,100);
        // player.gameObj.moveTo(player.tx,player.ty, player.speed)
        // player.movePNJ(100,300);
        // console.log("pos après le premier moveTO ",   player.pos);
        //
        // player.gameObj.onUpdate(() => {
        //     if(player.gameObj.pos.x == player.tx && player.gameObj.pos.y == player.ty ) {
        //         player.movePNJ(800,800);
        //         console.log("pos après le premier moveTO ",   player.pos);
        //     }
        // })





        // const player2 = new Person("Adrien", "Développeur", 200, 200, 200, k );
        //
        // console.log(player2);
        // console.log(player2.pos);
        // console.log(player2.id);
    }

    public changeScene(){

    }


}


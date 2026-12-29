import { KAPLAYCtx } from "kaplay";
import {Person} from "../models/person.ts"
import { SceneManager } from "./scene-manager";
import { SceneType } from "../models/enum/scene-type";

export class GameManager {
    static #instance: GameManager;

    private k: KAPLAYCtx<{}, never> | null = null;


    private sceneManager = new SceneManager();

    public static get instance(): GameManager {
        if(!GameManager.#instance){
            GameManager.#instance = new GameManager();
        }

        return GameManager.#instance;

    }

    public getEngine() : KAPLAYCtx<{}, never>{
        // AH oui la ça peut peter
        return this.k!;
    }

    public start(k: KAPLAYCtx<{}, never>): void {
        this.k = k;
        k.loadRoot("./");

        this.sceneManager.changeScene(SceneType.MENU)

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
    }

    public changeScene(){

    }


}


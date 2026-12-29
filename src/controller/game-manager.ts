import kaplay, { KAPLAYCtx } from "kaplay";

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

        k.add([k.pos(120, 80), k.sprite("bean")]);

        k.onMousePress(() => k.addKaboom(k.mousePos()));
    }

    public changeScene(){

    }


}


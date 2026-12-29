import kaplay, { KAPLAYCtx } from "kaplay";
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


    }

    public changeScene(){

    }


}


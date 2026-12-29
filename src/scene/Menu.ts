import { SceneType } from "../models/enum/scene-type";
import { Scene } from "../models/scene";


export class Menu extends Scene {

    constructor () {
        super()
        this.sceneType = SceneType.MENU
    }
}
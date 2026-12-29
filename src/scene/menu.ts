import { GameManager } from "../controller/game-manager";
import { SceneType } from "../models/enum/scene-type";
import { Scene } from "../models/scene";


export class Menu extends Scene {

    constructor () {
        super()
        this.sceneType = SceneType.MENU
    }

    public drawFirst(){
        var k = GameManager.instance.getEngine();

        k.loadSprite("playBtn", "sprites/button.png", {
            sliceX: 12,
            sliceY: 12
        });
        k.add([k.sprite("playBtn", {frame: 1, height: 64}), k.pos(k.center().x, k.center().y - 80)])
        k.add([k.sprite("playBtn", {frame: 2, height: 64}), k.pos(k.center())])
        k.add([k.sprite("playBtn", {frame: 16, height: 64}), k.pos(k.center().x, k.center().y + 80)])


    }

    public loop(){

    }
}

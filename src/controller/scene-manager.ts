import { SceneType } from "../models/enum/scene-type";
import { Scene } from "../models/scene";
import { Menu } from "../scene/menu";

export class SceneManager{

    private currentScene: Scene;

    public constructor() {
      this.currentScene = new Menu();
    }



    public changeScene(sceneType: SceneType){
        if(sceneType === SceneType.MENU){
            this.currentScene = new Menu();
            this.currentScene.drawFirst();
        }
        if(sceneType === SceneType.PLAY){
            //this.currentScene = ne
        }
    }





}
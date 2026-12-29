import { Scene } from "../models/scene";
import { Menu } from "../scene/Menu";

export class SceneManager{

    private currentScene: Scene;

    private constructor() {
      this.currentScene = new Menu() 
    }

}
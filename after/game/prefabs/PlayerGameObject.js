class PlayerGameObject extends GameObject{
    constructor(){
        super("Player Game Object", {layer:"player", tag:"player"})
        this.addComponent(new PlayerController())
        this.addComponent(new Polygon(), {fillStyle:"red"})
        this.addComponent(new Collider())
        this.transform.scale = new Vector2(20, 20)
    }

    
}
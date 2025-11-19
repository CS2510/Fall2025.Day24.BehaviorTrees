class EnemyLaserGameObject extends GameObject{
  constructor(){
    super("Enemy Laser Game Object", {layer: "enemy-laser"})
    this.addComponent(new Polygon(), {points: GameAssets.square, fillStyle:"yellow"})
    this.addComponent(new EnemyLaserController())
    this.addComponent(new Collider())
    this.transform.scale = new Vector2(1, 5)

  }
}
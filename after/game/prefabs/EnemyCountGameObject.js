class EnemyCountGameObject extends GameObject {
  constructor() {
    super("Enemy Count Game Object", { layer: "UI" })
    this.addComponent(new Text(), { text: "Enemy Count", fillStyle: "white" })
    this.addComponent(new EnemyCountController())
  }

}
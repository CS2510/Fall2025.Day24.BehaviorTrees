class HighScoreGameObject extends GameObject {
  constructor() {
    super("High Score Game Object", { layer: "UI" })
    this.addComponent(new Text(), { text: "High Score", fillStyle: "white" })
    this.addComponent(new HighScoreTextController())
  }

}
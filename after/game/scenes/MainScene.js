class MainScene extends Scene{
    constructor(){
        super()

        const cameraGameObject = new CameraGameObject()
        cameraGameObject.getComponent(Camera).backgroundColor = "black"
        this.instantiate(cameraGameObject)
       
        this.instantiate(new MainControllerGameObject())

        this.instantiate(new EnemyGameObject(), new Vector2(0,0))
        // this.instantiate(new EnemyGameObject(), new Vector2(50, 50))
        // this.instantiate(new EnemyGameObject(), new Vector2(30, 30))
        // this.instantiate(new EnemyGameObject(), new Vector2(40, 70))
        this.instantiate(new PlayerGameObject(), new Vector2(100, 300))

        //UI Game Objects
        const textParent = new GameObject("Text Parent Game Object", {layer: "UI"})
        this.instantiate(textParent, new Vector2(100, 100))

        const score = this.instantiate(new ScoreGameObject(), new Vector2(0, 0))
        score.transform.setParent(textParent.transform)

        const highScore = this.instantiate(new HighScoreGameObject(), new Vector2(0, 30))
        highScore.transform.setParent(textParent.transform)

        const enemyCount = this.instantiate(new EnemyCountGameObject(), new Vector2(0, 60))
        enemyCount.transform.setParent(textParent.transform)
    }
}
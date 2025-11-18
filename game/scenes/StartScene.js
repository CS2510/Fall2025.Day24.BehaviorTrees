class StartScene extends Scene{
    constructor(){
        super()

        /* The camera */
        const camera = new CameraGameObject()
        camera.getComponent(Camera).backgroundColor = "orange"
        this.instantiate(camera)


        /* The main text */
        const textParent = new GameObject("Text Parent Game Object")
        this.instantiate(textParent, new Vector2(100, 100))

        const titleText = new GameObject("Title Text Game Object", {layer: "UI"})
        titleText.addComponent(new Text(), {fillStyle: "white", text: "Galaxy Guardians"})
        this.instantiate(titleText, new Vector2(0, 0))
        titleText.transform.setParent(textParent.transform)

        const highScoreText = new HighScoreGameObject()
        this.instantiate(highScoreText, new Vector2(0, 50))
        highScoreText.transform.setParent(textParent.transform)

        

        /* The button */

        const buttonParent = new GameObject("Button Parent Game Object")
        this.instantiate(buttonParent, new Vector2(200,200))

        const button = new GameObject("Start Button Game Object", {layer:"UI"})
        button.addComponent(new Polygon, {fillStyle: "blue", points:GameAssets.square})
        button.addComponent(new ButtonController())
        button.addComponent(new Collider())
        button.transform.scale = new Vector2(100, 20)
        this.instantiate(button, new Vector2(0, 0))
        button.transform.setParent(buttonParent.transform)

        const startText = new GameObject("Start Text Game Object", {layer:"UI"})
        startText.addComponent(new Text(), {text: "Start Game", fillStyle:"white", textAlign: "center", textBaseline:"middle"})
        this.instantiate(startText, new Vector2(0, 0))
        startText.transform.setParent(buttonParent.transform)


        
        /* The controller */

        const startSceneControllerGameObject = new GameObject("Start Scene Controller Game Object")
        startSceneControllerGameObject.addComponent(new StartSceneController())
        this.instantiate(startSceneControllerGameObject)

        
    }
}
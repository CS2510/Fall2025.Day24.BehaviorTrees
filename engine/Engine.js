/**
 * The main engine class of our engine. It starts the game and runs the game loop.
 */
class Engine {

    /**
     * The list of default layers in our engine.
     * @type {string[]} 
     */
    static layers = ["", "UI"]

    static collisionLayers = [["", ""]]

    /**
     * The canvas element we will draw to
     * @type {HTMLCanvasElement}
     */
    static canvas

    /**
     * The 2D context we will draw to
     * @type {CanvasRenderingContext2D}
     */
    static ctx

    /**
     * @type {number} The timestamp in milliseconds the last time we got a requestAnimationFrame callback
     */
    static lastTimestamp = performance.now()

    /**
     * Start the game
     * @param {GameProperties} gameProperties Optional argument for specific game-specific properties
     */
    static start(gameProperties) {
        if (gameProperties){
            Engine.layers.push(...gameProperties.layers)
            if(gameProperties.collisionLayers){
                Engine.collisionLayers = gameProperties.collisionLayers
            }
        }

        Engine.canvas = document.querySelector("#canv")
        Engine.ctx = Engine.canvas.getContext("2d")

        addEventListener("keydown", Input.keydown)
        addEventListener("keyup", Input.keyup)

        addEventListener("mousedown", Input.mousedown)
        addEventListener("mouseup", Input.mouseup)
        addEventListener("mousemove", Input.mousemove)

        SceneManager.update()
        SceneManager.getActiveScene().start()
        requestAnimationFrame(Engine.gameLoop)
    }

    /**
     * Run the game loop. This update the various static classes, then updates the game objects and draw them.
     */
    static gameLoop(timestamp) {
        //Update Time.deltaTime based on the timestamp
        Time.deltaTime = (timestamp - Engine.lastTimestamp)/1000
        Engine.lastTimestamp = timestamp

        SceneManager.update()
        Engine.update()
        Engine.draw()
        Input.update()
        Time.update()
        requestAnimationFrame(Engine.gameLoop)
    }

    /**
     * Update all the game objects in the scene
     */
    static update() {
        SceneManager.getActiveScene().update()
    }

    /**
     * Draw all the game objects in the scene
     */
    static draw() {

        Engine.canvas.width = window.innerWidth
        Engine.canvas.height = window.innerHeight

        //@ts-ignore Since this call results in a Camera component, we can set backgroundColor
        Engine.ctx.fillStyle = Camera.main.getComponent(Camera).backgroundColor
        Engine.ctx.beginPath()
        Engine.ctx.rect(0, 0, Engine.canvas.width, Engine.canvas.height)
        Engine.ctx.fill()

        SceneManager.getActiveScene().draw(Engine.ctx)
    }
}
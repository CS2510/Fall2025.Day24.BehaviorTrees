class EnemyGameObject extends GameObject {
    constructor() {
        super('Enemy Game Object', { layer: "enemy", tag: "enemy" })




        // this.addComponent(new EnemyController())

        const parallelMoveRight = new BTParallel(new BTDuration(1), new BTMoveRight())
        const parallelMoveLeft = new BTParallel(new BTDuration(1), new BTMoveLeft())
        const hoverSequence = new BTSequence([parallelMoveRight, parallelMoveLeft])
        const hoverRepeater = new BTRepeater(hoverSequence)


        const fireSequence = new BTSequence([new BTDuration(.5), new BTFire()])
        const hoverAndFire = new BTParallel(hoverSequence, fireSequence)

        const checkMoveRight = new BTSequence([new BTShouldMoveRight(), new BTMoveRight()])
        const checkMoveLeft = new BTSequence([new BTShouldMoveLeft(), new BTMoveLeft()])
        const checkMoveSelector = new BTSelector([checkMoveRight, checkMoveLeft])

        const globalSelector = new BTSelector([checkMoveSelector, hoverAndFire])
        const repeatGlobalSelector = new BTRepeater(globalSelector)




        this.addComponent(new BehaviorTree(), { node: repeatGlobalSelector })
        this.addComponent(new Polygon(), { fillStyle: "blue" })
        this.addComponent(new Collider())
        this.transform.scale = new Vector2(15, 15)
    }
}

class BTCount {
    number = 0
    reset() {
        this.number = 0
    }
    update(tree) {
        if (this.number < 5) {
            console.log(this.number)
            this.number++
            return BehaviorTree.RUNNING
        }
        return BehaviorTree.SUCCESS
    }
}

class BTMoveLeft {
    update(tree) {
        tree.gameObject.transform.position.x -= Time.deltaTime * 50
        return BehaviorTree.SUCCESS
    }
}

class BTMoveRight {
    update(tree) {
        tree.gameObject.transform.position.x += Time.deltaTime * 50
        return BehaviorTree.SUCCESS
    }
}

class BTFire{
    update(tree){
        instantiate(new EnemyLaserGameObject(), tree.gameObject.transform.position.clone()) 
        return BehaviorTree.SUCCESS
    }
}

class BTShouldMoveLeft{
    update(tree){
        if(tree.gameObject.transform.position.x > GameObject.find("Player Game Object").transform.position.x + 50) 
            return BehaviorTree.SUCCESS
        return BehaviorTree.FAILED
    }
}

class BTShouldMoveRight{
    update(tree){
        if(tree.gameObject.transform.position.x < GameObject.find("Player Game Object").transform.position.x - 50) 
            return BehaviorTree.SUCCESS
        return BehaviorTree.FAILED
    }
}


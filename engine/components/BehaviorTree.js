class BehaviorTree extends Component {
  static FAILED = 0
  static SUCCESS = 1
  static RUNNING = 2

  node
  update() {
    this.node.update(this)
  }

}

class BTRepeater {
  constructor(node) {
    this.node = node
  }
  update(tree) {
    if (this.node.update(tree) != BehaviorTree.RUNNING)
      this.node.reset?.()
    return BehaviorTree.RUNNING
  }
}

class BTComposite {
  constructor(nodes, proceedCondition) {
    this.nodes = nodes
    this.nodeIndex = 0
    this.proceedCondition = proceedCondition
  }
  reset() {
    this.nodeIndex = 0
    this.nodes.forEach(n => n.reset?.())
  }
  update(tree) {
    while (this.nodeIndex < this.nodes.length) {
      const result = this.nodes[this.nodeIndex].update(tree)
      if (result != this.proceedCondition)
        return result
      this.nodeIndex++
    }
    return this.proceedCondition
  }
}

class BTSequence extends BTComposite {
  constructor(nodes) {
    super(nodes, BehaviorTree.SUCCESS)
  }
}

class BTSelector extends BTComposite {
  constructor(nodes) {
    super(nodes, BehaviorTree.FAILED)
  }
}


class BTParallel {
  constructor(one, two) {
    this.one = one
    this.two = two
  }
  reset() {
    this.one.reset?.()
    this.two.reset?.()
  }
  update(tree) {
    if (this.two.update(tree) != BehaviorTree.RUNNING)
      this.two.reset?.()
    return this.one.update(tree)
  }
}

class BTDuration {
  constructor(duration) {
    this.duration = duration
  }
  reset() {
    delete this.startTime
  }
  update(tree) {
    if (!this.startTime) this.startTime = Time.time
    if (this.startTime + this.duration < Time.time)
      return BehaviorTree.SUCCESS
    return BehaviorTree.RUNNING
  }
}


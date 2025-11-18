class EnemyCountController extends Component{
  update(){
    this.gameObject.getComponent(Text).text = "Enemy Count: " + GameObject.findByTag("enemy").length
  }
}
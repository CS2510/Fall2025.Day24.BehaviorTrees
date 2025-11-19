class EnemyLaserController extends Component{
  update(){
    this.transform.position.y += Time.deltaTime * 50
    if(this.transform.position.y > 1000)
      this.gameObject.destroy()
  }
  onCollisionEnter(){
    this.gameObject.destroy()
    console.log("Enemy Laser Collision")
  }
}
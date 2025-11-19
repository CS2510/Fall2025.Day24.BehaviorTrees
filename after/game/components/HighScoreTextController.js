class HighScoreTextController extends Component{
  update(){
    this.gameObject.getComponent(Text).text = "High Score: " + GameGlobals.highScore
  }
}
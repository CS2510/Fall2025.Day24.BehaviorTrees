class ButtonController extends Component {
  update() {
    if (Input.mousePosition)
      if (Input.buttonsDownThisFrame.length > 0)
        if (Collisions.raycast(Input.mousePosition) == this.gameObject)
          SceneManager.loadScene(new MainScene())
  }

}
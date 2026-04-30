import {
  _decorator,
  Collider2D,
  Component,
  Contact2DType,
  director,
  Input,
  input,
  instantiate,
  Node,
  Prefab,
  tween,
  Vec3,
} from "cc";
const { ccclass, property } = _decorator;

@ccclass("player")
export class player extends Component {
  @property(Node)
  target_node: Node = null;

  @property(Node)
  Arrow_top_node: Node = null;

  //导入预制体
  @property(Prefab)
  Arrow_Prefab: Prefab = null;

  @property(Node)
  Tips_Node = null;

  Arrow_Node: Node = null;

  Angle = 0;
  Angle_speed = 100;

  Move = true;

  protected onLoad(): void {
    input.on(Input.EventType.TOUCH_START, this.Touch_Start, this);
  }

  protected onDestroy(): void {
    input.off(Input.EventType.TOUCH_START, this.Touch_Start, this);
  }

  Touch_Start() {

    const Arrow_node = instantiate(this.Arrow_Prefab);
    Arrow_node.setParent(this.Arrow_top_node);
    Arrow_node.getComponent(Collider2D).on(
      Contact2DType.BEGIN_CONTACT,
      this.Begin_Contact,
      this,
    );
    tween(Arrow_node)
      .to(0.3, { position: new Vec3(0, -100, 0) })
      .call(() => {
        const world_pos = Arrow_node.getWorldPosition();
        Arrow_node.setParent(this.target_node);
        Arrow_node.setWorldPosition(world_pos);
        Arrow_node.angle = Arrow_node.angle - this.target_node.angle;
        Arrow_node.getComponent(Collider2D).off(
          Contact2DType.BEGIN_CONTACT,
          this.Begin_Contact,
          this,
        );
      })
      .start();
  }

  Begin_Contact() {
    // console.log("test");
    this.Move = false;
    this.Tips_Node.active = true;
    input.off(Input.EventType.TOUCH_START, this.Touch_Start, this);
  }

  New_Game(){
    // director.loadScene('c1');
    director.loadScene('c1');
  }

  start() {
    // this.Arrow_Node = instantiate(this.Arrow_Prefab);
    // // const pos = this.Arrow_Node.getPosition();
    // // pos.x = 0;
    // // pos.y = 0;
    // // this.Arrow_Node.setPosition(pos);
    // this.Arrow_Node.setParent(this.Arrow_top_node);
  }

  update(deltaTime: number) {
    if(this.Move==false){
        return;
    }
    this.Angle += deltaTime * this.Angle_speed;
    this.Angle %= 361;
    this.target_node.angle = this.Angle;
  }
}

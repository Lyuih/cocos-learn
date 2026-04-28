import { _decorator, Component, Input, input, log, Node } from "cc";
const { ccclass, property } = _decorator;

@ccclass("player")
export class player extends Component {
  //脚本中绑定类型
  @property(Node)
  C_NODE: Node = null;

  protected onLoad(): void {
    input.on(Input.EventType.KEY_DOWN, this.Key_Down, this);
    input.on(Input.EventType.KEY_UP, this.Key_Up, this);
  }

  protected onDestroy(): void {
    input.off(Input.EventType.KEY_DOWN, this.Key_Down, this);
    input.off(Input.EventType.KEY_UP, this.Key_Up, this);
  }

  Key_Down(key): void {
    const pos = this.node.getPosition();
    if (key.keyCode === 65) {
      this.player_move.a = true;
      console.log("按下A");

      //   this.node.setPosition(pos.x, pos.y, pos.z - 0.05);
    } else if (key.keyCode === 68) {
      this.player_move.d = true;
      console.log("按下D");

      //   this.node.setPosition(pos.x, pos.y, pos.z + 0.05);
    }
  }

  Key_Up(key): void {
    const pos = this.node.getPosition();
    if (key.keyCode === 65) {
      this.player_move.a = false;
      console.log("抬起A");
      //   this.node.setPosition(pos.x, pos.y, pos.z - 0.05);
    } else if (key.keyCode === 68) {
      this.player_move.d = false;
      console.log("抬起D");
      //   this.node.setPosition(pos.x, pos.y, pos.z + 0.05);
    }
  }

  start() {
    console.log("test");
  }

  player_move = { a: false, d: false };

  @property
  player_speed: number = 5;

  //deltaTime 就是每帧的时间
  update(deltaTime: number) {
    //获取当前节点
    const pos = this.node.getPosition();
    const c_pos = this.C_NODE.getPosition();
    if (this.player_move.a === true && this.player_move.d === false) {
      console.log("左移");
      pos.z -= 0.5;
    }
    if (this.player_move.a === false && this.player_move.d === true) {
      console.log("右移");
      pos.z += 0.5;
    }
    pos.z = Math.max(pos.z,-4);
    pos.z = Math.min(pos.z,4);
    // console.log(deltaTime);
    //设置节点位置
    this.node.setPosition(pos.x + deltaTime * this.player_speed, pos.y, pos.z);
    this.C_NODE.setPosition(c_pos.x+ deltaTime * this.player_speed, c_pos.y, c_pos.z);
    // 帧时间补偿
  }
}

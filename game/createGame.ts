import Phaser from "phaser";
import type { RunSummary } from "./types";

type Hooks = {
  onScore: (score: number) => void;
  onGameOver: (summary: RunSummary) => void;
};

export function createGame(container: HTMLDivElement, hooks: Hooks) {
  class MainScene extends Phaser.Scene {
    private player!: Phaser.GameObjects.Rectangle;
    private hazards!: Phaser.GameObjects.Group;
    private shards!: Phaser.GameObjects.Group;
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private score = 0;
    private startedAt = 0;
    private collected = 0;
    private moveDir = 0;

    create() {
      this.add.rectangle(200, 300, 360, 520, 0x0b2f45);
      this.player = this.add.rectangle(200, 460, 22, 22, 0x3da8ff);
      this.hazards = this.add.group();
      this.shards = this.add.group();
      this.cursors = this.input.keyboard?.createCursorKeys() as Phaser.Types.Input.Keyboard.CursorKeys;
      this.startedAt = this.time.now;

      this.time.addEvent({ delay: 550, loop: true, callback: this.spawnHazard, callbackScope: this });
      this.time.addEvent({ delay: 1800, loop: true, callback: this.spawnShard, callbackScope: this });

      this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
        this.moveDir = pointer.x < this.player.x ? -1 : 1;
      });
      this.input.on("pointerup", () => {
        this.moveDir = 0;
      });
    }

    spawnHazard() {
      const width = Phaser.Math.Between(18, 30);
      const hazard = this.add.rectangle(Phaser.Math.Between(24, 376), -20, width, width, 0xff5577);
      this.hazards.add(hazard);
    }

    spawnShard() {
      const shard = this.add.rectangle(Phaser.Math.Between(24, 376), -16, 14, 14, 0x74ffbb);
      this.shards.add(shard);
    }

    update(_time: number, delta: number) {
      const secs = (this.time.now - this.startedAt) / 1000;
      const speed = 120 + secs * 7;
      const moveSpeed = 240;

      if (this.cursors.left.isDown) this.player.x -= (moveSpeed * delta) / 1000;
      if (this.cursors.right.isDown) this.player.x += (moveSpeed * delta) / 1000;
      if (this.moveDir !== 0) this.player.x += ((moveSpeed + 70) * this.moveDir * delta) / 1000;
      this.player.x = Phaser.Math.Clamp(this.player.x, 18, 382);

      this.hazards.getChildren().forEach((obj) => {
        const hazard = obj as Phaser.GameObjects.Rectangle;
        hazard.y += (speed * delta) / 1000;
        if (Phaser.Geom.Intersects.RectangleToRectangle(this.player.getBounds(), hazard.getBounds())) {
          hooks.onGameOver({
            score: Math.floor(this.score),
            collected: this.collected,
            survivedMs: this.time.now - this.startedAt
          });
          this.scene.pause();
        }
        if (hazard.y > 540) hazard.destroy();
      });

      this.shards.getChildren().forEach((obj) => {
        const shard = obj as Phaser.GameObjects.Rectangle;
        shard.y += ((speed - 20) * delta) / 1000;
        if (Phaser.Geom.Intersects.RectangleToRectangle(this.player.getBounds(), shard.getBounds())) {
          this.collected += 1;
          this.score += 25;
          hooks.onScore(Math.floor(this.score));
          shard.destroy();
        }
        if (shard.y > 540) shard.destroy();
      });

      this.score += delta * 0.015;
      hooks.onScore(Math.floor(this.score));
    }
  }

  return new Phaser.Game({
    type: Phaser.AUTO,
    width: 400,
    height: 520,
    backgroundColor: "#02131f",
    parent: container,
    scene: MainScene,
    physics: { default: "arcade" },
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH
    }
  });
}

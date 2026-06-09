import * as Phaser from 'phaser';

const GAME_W = 390;
const GAME_H = 844;

const PALETTES = {
  body: [
    { name: 'Snow', color: 0xfffbff },
    { name: 'Pink', color: 0xffb3d9 },
    { name: 'Lavender', color: 0xdcc6ff },
    { name: 'Mint', color: 0xbaf7df },
    { name: 'Peach', color: 0xffd0a6 }
  ],
  mane: [
    { name: 'Rainbow', color: 0xff78b7, second: 0x7bdcff, third: 0xffdf6b },
    { name: 'Purple', color: 0xa76dff, second: 0xffb3f0, third: 0x7bdcff },
    { name: 'Sunset', color: 0xff8a5b, second: 0xffce5c, third: 0xff7ab8 },
    { name: 'Ocean', color: 0x59c7ff, second: 0x73e6c2, third: 0xb3f0ff }
  ],
  wings: [
    { name: 'Butterfly', color: 0xd9b3ff },
    { name: 'Angel', color: 0xffffff },
    { name: 'Starry', color: 0x8fd8ff },
    { name: 'Pink', color: 0xffb3d9 }
  ],
  sparkle: [
    { name: 'Stars', color: 0xffe66d },
    { name: 'Hearts', color: 0xff7ab8 },
    { name: 'Moons', color: 0xdcc6ff },
    { name: 'Bubbles', color: 0x9be7ff }
  ]
};

function loadSave() {
  try {
    return JSON.parse(localStorage.getItem('unicorn-cloud-rider-save')) ?? {};
  } catch {
    return {};
  }
}

function saveData(data) {
  localStorage.setItem('unicorn-cloud-rider-save', JSON.stringify({ ...loadSave(), ...data }));
}

function addButton(scene, x, y, w, h, label, onTap, fill = 0xffffff) {
  const group = scene.add.container(x, y);
  const bg = scene.add.graphics();
  bg.fillStyle(fill, 1);
  bg.lineStyle(3, 0x5e4b7f, 1);
  bg.fillRoundedRect(-w / 2, -h / 2, w, h, 14);
  bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 14);
  const txt = scene.add.text(0, 0, label, {
    fontFamily: 'Trebuchet MS, Arial, sans-serif',
    fontSize: '18px',
    color: '#382c54',
    fontStyle: 'bold',
    align: 'center',
    wordWrap: { width: w - 16 }
  }).setOrigin(0.5);
  group.add([bg, txt]);
  const zone = scene.add.zone(x, y, w, h).setInteractive({ useHandCursor: true });
  zone.on('pointerdown', () => {
    scene.tweens.add({ targets: group, scaleX: 0.97, scaleY: 0.97, yoyo: true, duration: 80 });
    onTap();
  });
  group.hitZone = zone;
  return group;
}

function drawCloud(scene, x, y, scale = 1, alpha = 1) {
  const g = scene.add.graphics();
  g.setAlpha(alpha);
  g.fillStyle(0xffffff, 1);
  g.fillCircle(x - 32 * scale, y + 8 * scale, 24 * scale);
  g.fillCircle(x - 8 * scale, y - 8 * scale, 31 * scale);
  g.fillCircle(x + 24 * scale, y + 2 * scale, 26 * scale);
  g.fillRoundedRect(x - 58 * scale, y + 7 * scale, 112 * scale, 32 * scale, 18 * scale);
  return g;
}

function drawUnicorn(scene, x, y, design, scale = 1, facing = 1) {
  const c = scene.add.container(x, y);
  c.setScale(scale * facing, scale);
  const body = design.body.color;
  const mane = design.mane;
  const wing = design.wings.color;
  const sparkle = design.sparkle.color;

  const g = scene.add.graphics();
  g.fillStyle(0x000000, 0.12);
  g.fillEllipse(6, 58, 150, 24);
  g.fillStyle(wing, 0.86);
  g.lineStyle(4, 0x6d5a91, 0.7);
  g.fillEllipse(22, -18, 95, 58);
  g.strokeEllipse(22, -18, 95, 58);
  g.fillEllipse(50, -34, 72, 46);
  g.strokeEllipse(50, -34, 72, 46);
  g.fillStyle(body, 1);
  g.lineStyle(5, 0x6d5a91, 1);
  g.fillEllipse(6, 20, 128, 72);
  g.strokeEllipse(6, 20, 128, 72);
  g.fillCircle(-66, -18, 36);
  g.strokeCircle(-66, -18, 36);
  g.fillStyle(body, 1);
  g.fillRoundedRect(-50, 50, 18, 54, 9);
  g.fillRoundedRect(30, 50, 18, 54, 9);
  g.fillStyle(0x6d5a91, 1);
  g.fillRoundedRect(-50, 94, 18, 8, 4);
  g.fillRoundedRect(30, 94, 18, 8, 4);
  g.fillStyle(0xffe66d, 1);
  g.lineStyle(4, 0x6d5a91, 1);
  g.fillTriangle(-78, -52, -60, -112, -42, -50);
  g.strokeTriangle(-78, -52, -60, -112, -42, -50);
  g.fillStyle(mane.color, 1);
  g.fillCircle(-45, -38, 13);
  g.fillStyle(mane.second, 1);
  g.fillCircle(-35, -20, 13);
  g.fillStyle(mane.third, 1);
  g.fillCircle(-30, -2, 12);
  g.fillStyle(0x302340, 1);
  g.fillCircle(-78, -24, 5);
  g.lineStyle(4, 0x302340, 1);
  g.beginPath();
  g.arc(-68, -8, 12, 0.1, Math.PI - 0.1);
  g.strokePath();
  g.fillStyle(mane.color, 1);
  g.fillCircle(74, 4, 12);
  g.fillStyle(mane.second, 1);
  g.fillCircle(88, -2, 10);
  g.fillStyle(mane.third, 1);
  g.fillCircle(98, 8, 9);
  g.fillStyle(sparkle, 1);
  for (let i = 0; i < 5; i += 1) {
    const sx = -15 + i * 22;
    const sy = -26 + Math.sin(i) * 14;
    g.fillCircle(sx, sy, 3);
  }
  c.add(g);
  return c;
}

class DesignerScene extends Phaser.Scene {
  constructor() {
    super('DesignerScene');
  }

  create() {
    this.save = loadSave();
    this.design = {
      body: this.save.body ?? PALETTES.body[0],
      mane: this.save.mane ?? PALETTES.mane[0],
      wings: this.save.wings ?? PALETTES.wings[0],
      sparkle: this.save.sparkle ?? PALETTES.sparkle[0]
    };
    this.indices = {
      body: PALETTES.body.findIndex((p) => p.name === this.design.body.name),
      mane: PALETTES.mane.findIndex((p) => p.name === this.design.mane.name),
      wings: PALETTES.wings.findIndex((p) => p.name === this.design.wings.name),
      sparkle: PALETTES.sparkle.findIndex((p) => p.name === this.design.sparkle.name)
    };
    this.drawBackground();
    this.add.text(195, 48, 'Design Your Unicorn', {
      fontSize: '30px',
      color: '#ffffff',
      stroke: '#5e4b7f',
      strokeThickness: 5,
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.preview = null;
    this.renderPreview();
    this.makeChooser('body', 'Body Color', 95, 382);
    this.makeChooser('mane', 'Mane Style', 295, 382);
    this.makeChooser('wings', 'Wings', 95, 560);
    this.makeChooser('sparkle', 'Sparkles', 295, 560);
    const best = this.save.bestSeconds ?? 0;
    this.add.text(195, 688, `Best flight: ${best.toFixed(1)} seconds`, {
      fontSize: '18px',
      color: '#382c54',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.startButton = document.getElementById('start-flying-button');
    this.startButton.classList.remove('hidden');
    this.startButton.onclick = () => this.startFlying();
  }

  startFlying() {
    saveData(this.design);
    this.startButton.classList.add('hidden');
    this.scene.start('FlyScene', { design: this.design });
  }

  shutdown() {
    if (this.startButton) {
      this.startButton.onclick = null;
      this.startButton.classList.add('hidden');
    }
  }

  drawBackground() {
    this.add.rectangle(195, 422, 390, 844, 0x8fd8ff);
    this.add.circle(62, 92, 44, 0xffd86b);
    for (let i = 0; i < 7; i += 1) {
      drawCloud(this, Phaser.Math.Between(30, 360), 130 + i * 82, Phaser.Math.FloatBetween(0.5, 1.1), 0.7);
    }
    this.add.rectangle(195, 777, 390, 154, 0xbaf7df);
  }

  renderPreview() {
    if (this.preview) this.preview.destroy();
    this.preview = drawUnicorn(this, 205, 226, this.design, 1.18);
  }

  makeChooser(key, label, x, y) {
    this.add.text(x, y - 54, label, { fontSize: '17px', color: '#382c54', fontStyle: 'bold' }).setOrigin(0.5);
    const swatch = this.add.circle(x, y - 20, 18, this.design[key].color).setStrokeStyle(3, 0x5e4b7f);
    const nameText = this.add.text(x, y + 15, this.design[key].name, {
      fontSize: '16px',
      color: '#382c54',
      fontStyle: 'bold',
      align: 'center',
      wordWrap: { width: 126 }
    }).setOrigin(0.5);
    addButton(this, x, y + 58, 124, 42, 'Change', () => {
      this.indices[key] = (this.indices[key] + 1) % PALETTES[key].length;
      this.design[key] = PALETTES[key][this.indices[key]];
      swatch.setFillStyle(this.design[key].color);
      nameText.setText(this.design[key].name);
      this.renderPreview();
    }, 0xffffff);
  }
}

class FlyScene extends Phaser.Scene {
  constructor() {
    super('FlyScene');
  }

  create(data) {
    document.getElementById('start-flying-button').classList.add('hidden');
    this.design = data.design ?? {
      body: PALETTES.body[0],
      mane: PALETTES.mane[0],
      wings: PALETTES.wings[0],
      sparkle: PALETTES.sparkle[0]
    };
    this.elapsed = 0;
    this.speed = 1;
    this.gameOver = false;
    this.obstacles = [];
    this.clouds = [];
    this.targetY = 430;
    this.drawSky();
    this.player = this.add.container(102, 430);
    this.unicorn = drawUnicorn(this, 0, 0, this.design, 0.62);
    this.girl = this.drawGirl(8, -38);
    this.player.add([this.unicorn, this.girl]);
    this.scoreText = this.add.text(18, 18, '0.0 sec', {
      fontSize: '24px',
      color: '#ffffff',
      stroke: '#5e4b7f',
      strokeThickness: 5,
      fontStyle: 'bold'
    });
    this.hintText = this.add.text(195, 790, 'Drag or use arrows to fly', {
      fontSize: '16px',
      color: '#ffffff',
      stroke: '#5e4b7f',
      strokeThickness: 4
    }).setOrigin(0.5);
    this.input.on('pointermove', (pointer) => {
      if (pointer.isDown) this.targetY = Phaser.Math.Clamp(pointer.y, 145, 700);
    });
    this.input.on('pointerdown', (pointer) => {
      this.targetY = Phaser.Math.Clamp(pointer.y, 145, 700);
    });
    this.keys = this.input.keyboard.createCursorKeys();
    this.spawnTimer = 0;
  }

  drawSky() {
    this.add.rectangle(195, 422, 390, 844, 0x8fd8ff);
    this.add.circle(60, 84, 43, 0xffd86b);
    for (let i = 0; i < 8; i += 1) {
      const cloud = drawCloud(this, Phaser.Math.Between(20, 390), Phaser.Math.Between(120, 760), Phaser.Math.FloatBetween(0.45, 1), 0.6);
      cloud.speed = Phaser.Math.FloatBetween(0.25, 0.8);
      this.clouds.push(cloud);
    }
  }

  drawGirl(x, y) {
    const c = this.add.container(x, y);
    const g = this.add.graphics();
    g.fillStyle(0x5a3826, 1);
    g.fillCircle(0, -16, 20);
    g.fillStyle(0xf2bd8f, 1);
    g.fillCircle(0, -11, 15);
    g.fillStyle(0x302340, 1);
    g.fillCircle(-5, -14, 2);
    g.fillCircle(5, -14, 2);
    g.lineStyle(2, 0x302340, 1);
    g.beginPath();
    g.arc(0, -8, 6, 0.15, Math.PI - 0.15);
    g.strokePath();
    g.fillStyle(0xff7ab8, 1);
    g.fillRoundedRect(-16, 2, 32, 36, 10);
    g.lineStyle(5, 0xf2bd8f, 1);
    g.lineBetween(-15, 12, -35, 4);
    g.lineBetween(15, 12, 34, 3);
    c.add(g);
    return c;
  }

  update(time, delta) {
    if (this.gameOver) return;
    const dt = delta / 1000;
    this.elapsed += dt;
    this.speed = 1 + this.elapsed / 28;
    this.scoreText.setText(`${this.elapsed.toFixed(1)} sec`);
    if (this.keys.up.isDown) this.targetY -= 260 * dt;
    if (this.keys.down.isDown) this.targetY += 260 * dt;
    this.targetY = Phaser.Math.Clamp(this.targetY, 145, 700);
    this.player.y += (this.targetY - this.player.y) * 0.13;
    this.player.x = 100 + Math.sin(time * 0.004) * 5;
    this.player.rotation = (this.targetY - this.player.y) * 0.002;

    this.clouds.forEach((cloud) => {
      cloud.x -= cloud.speed * this.speed;
      if (cloud.x < -120) cloud.x = 470;
    });
    this.spawnTimer -= delta;
    if (this.spawnTimer <= 0) {
      this.spawnObstacle();
      this.spawnTimer = Phaser.Math.Between(850, 1450) / this.speed;
    }
    this.updateObstacles();
  }

  spawnObstacle() {
    const types = ['bird', 'plane', 'kite', 'storm', 'balloon'];
    const type = Phaser.Utils.Array.GetRandom(types);
    const y = Phaser.Math.Between(140, 695);
    const obstacle = this.drawObstacle(type, 440, y);
    obstacle.type = type;
    obstacle.radius = type === 'plane' ? 34 : 28;
    obstacle.speed = Phaser.Math.FloatBetween(2.1, 3.6) * this.speed;
    this.obstacles.push(obstacle);
  }

  drawObstacle(type, x, y) {
    const c = this.add.container(x, y);
    const g = this.add.graphics();
    if (type === 'bird') {
      g.lineStyle(7, 0x6d5a91, 1);
      g.beginPath();
      g.arc(-13, 0, 18, Math.PI, Math.PI * 2);
      g.strokePath();
      g.beginPath();
      g.arc(16, 0, 18, Math.PI, Math.PI * 2);
      g.strokePath();
    } else if (type === 'plane') {
      g.fillStyle(0xffffff, 1);
      g.lineStyle(3, 0x5e4b7f, 1);
      g.fillRoundedRect(-36, -10, 72, 20, 10);
      g.strokeRoundedRect(-36, -10, 72, 20, 10);
      g.fillStyle(0xff7ab8, 1);
      g.fillTriangle(-8, -10, 8, -10, -2, -36);
      g.fillTriangle(-8, 10, 8, 10, -2, 36);
    } else if (type === 'kite') {
      g.fillStyle(0xffd86b, 1);
      g.lineStyle(3, 0x5e4b7f, 1);
      g.fillTriangle(0, -32, 26, 0, 0, 32);
      g.fillTriangle(0, -32, -26, 0, 0, 32);
      g.strokeTriangle(0, -32, 26, 0, 0, 32);
      g.strokeTriangle(0, -32, -26, 0, 0, 32);
    } else if (type === 'storm') {
      g.fillStyle(0x7c83a6, 1);
      g.fillCircle(-18, 3, 19);
      g.fillCircle(5, -10, 25);
      g.fillCircle(26, 4, 18);
      g.fillStyle(0xffe66d, 1);
      g.fillTriangle(-4, 13, 15, 13, 3, 45);
    } else {
      g.fillStyle(0xff9ed2, 1);
      g.lineStyle(3, 0x5e4b7f, 1);
      g.fillEllipse(0, -8, 44, 56);
      g.strokeEllipse(0, -8, 44, 56);
      g.lineStyle(2, 0x5e4b7f, 1);
      g.lineBetween(0, 21, 0, 52);
    }
    c.add(g);
    return c;
  }

  updateObstacles() {
    const px = this.player.x;
    const py = this.player.y;
    for (let i = this.obstacles.length - 1; i >= 0; i -= 1) {
      const obstacle = this.obstacles[i];
      obstacle.x -= obstacle.speed;
      obstacle.y += Math.sin(this.time.now * 0.004 + i) * 0.45;
      if (obstacle.x < -80) {
        obstacle.destroy();
        this.obstacles.splice(i, 1);
        continue;
      }
      const hit = Phaser.Math.Distance.Between(px, py, obstacle.x, obstacle.y) < obstacle.radius + 42;
      if (hit) {
        this.endFlight();
        break;
      }
    }
  }

  endFlight() {
    this.gameOver = true;
    const save = loadSave();
    const bestSeconds = Math.max(save.bestSeconds ?? 0, this.elapsed);
    saveData({ bestSeconds });
    this.scene.start('RainbowScene', {
      design: this.design,
      seconds: this.elapsed,
      bestSeconds
    });
  }
}

class RainbowScene extends Phaser.Scene {
  constructor() {
    super('RainbowScene');
  }

  create(data) {
    document.getElementById('start-flying-button').classList.add('hidden');
    this.design = data.design;
    this.seconds = data.seconds;
    this.bestSeconds = data.bestSeconds;
    this.drawEnding();
  }

  drawEnding() {
    this.add.rectangle(195, 422, 390, 844, 0xaadfff);
    this.add.rectangle(195, 736, 390, 230, 0xbaf7df);
    drawCloud(this, 78, 142, 0.9, 0.8);
    drawCloud(this, 306, 206, 0.7, 0.8);
    const colors = [0xff6b8a, 0xffd86b, 0x7ee787, 0x74c7ff, 0xc69cff];
    const rainbow = this.add.graphics();
    colors.forEach((color, i) => {
      rainbow.lineStyle(18, color, 1);
      rainbow.beginPath();
      rainbow.arc(195, 610 + i * 2, 280 - i * 25, Phaser.Math.DegToRad(204), Phaser.Math.DegToRad(340), false);
      rainbow.strokePath();
    });
    const rider = drawUnicorn(this, 70, 284, this.design, 0.72);
    this.tweens.add({
      targets: rider,
      x: 286,
      y: 620,
      rotation: 0.35,
      duration: 2400,
      ease: 'Sine.easeInOut',
      repeat: -1,
      yoyo: true
    });
    this.add.text(195, 74, 'Rainbow Slide!', {
      fontSize: '34px',
      color: '#ffffff',
      stroke: '#5e4b7f',
      strokeThickness: 6,
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.add.rectangle(195, 394, 310, 128, 0xffffff, 0.9).setStrokeStyle(4, 0x5e4b7f);
    this.add.text(195, 356, `Flight time: ${this.seconds.toFixed(1)} sec`, {
      fontSize: '22px',
      color: '#382c54',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.add.text(195, 407, `Best: ${this.bestSeconds.toFixed(1)} sec`, {
      fontSize: '20px',
      color: '#382c54'
    }).setOrigin(0.5);
    addButton(this, 195, 724, 286, 58, 'Fly Again', () => this.scene.start('FlyScene', { design: this.design }), 0xffd86b);
    addButton(this, 195, 790, 286, 48, 'Design Unicorn', () => this.scene.start('DesignerScene'), 0xffffff);
  }
}

const config = {
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#8fd8ff',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: GAME_W,
    height: GAME_H
  },
  render: {
    antialias: true,
    roundPixels: true
  },
  scene: [DesignerScene, FlyScene, RainbowScene]
};

new Phaser.Game(config);

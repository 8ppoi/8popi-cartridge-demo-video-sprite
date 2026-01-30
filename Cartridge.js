export class Cartridge {
  static onReset({ screens }) {
    screens[0].setViewBox(0, 0, 12, 9);
    screens[0].addSprite([
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 0, 0],
      [0, 1, 2, 1, 1, 1, 1, 0],
      [1, 2, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 0, 1, 0, 1],
      [1, 1, 1, 1, 0, 1, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1],
      [0, 1, 1, 1, 1, 1, 1, 0],
    ], { colorIds: [null, 1, 9], x: 2 });
  }

  static onFrame() {
  }
}

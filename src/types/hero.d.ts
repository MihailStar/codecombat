declare const hero = {
  /**
   * Передвигает `hero` вверх (север) на 1 шаг, 12м
   * @example
   * hero.moveUp();
   */
  moveUp(): void {},
  /**
   * Передвигает `hero` вверх (север)
   * @param steps Сколько шагов нужно пройти (по умолчанию 1 шаг, 12м)
   * @example
   * hero.moveUp(2);
   */
  moveUp(steps: number): void {},

  /**
   * Передвигает `hero` вправо (восток) на 1 шаг, 12м
   * @example
   * hero.moveRight();
   */
  moveRight(): void {},
  /**
   * Передвигает `hero` вправо (восток)
   * @param steps Сколько шагов нужно пройти (по умолчанию 1 шаг, 12м)
   * @example
   * hero.moveRight(2);
   */
  moveRight(steps: number): void {},

  /**
   * Передвигает `hero` вниз (юг) на 1 шаг, 12м
   * @example
   * hero.moveDown();
   */
  moveDown(): void {},
  /**
   * Передвигает `hero` вниз (юг)
   * @param steps Сколько шагов нужно пройти (по умолчанию 1 шаг, 12м)
   * @example
   * hero.moveDown(2);
   */
  moveDown(steps: number): void {},

  /**
   * Передвигает `hero` влево (запад) на 1 шаг, 12м
   * @example
   * hero.moveLeft();
   */
  moveLeft(): void {},
  /**
   * Передвигает `hero` влево (запад)
   * @param steps Сколько шагов нужно пройти (по умолчанию 1 шаг, 12м)
   * @example
   * hero.moveLeft(2);
   */
  moveLeft(steps: number): void {},

  /**
   * Заставляет `hero` атаковать единицу под названием `target`.
   * Применяется: 0.5c. Урон: 7.20
   * @param target Атакуемый враг
   * @example
   * hero.attack('Treg');
   */
  attack(target: string): void {},

  /**
   * Заставляет `hero` произнести указанное сообщение.
   * Все в радиусе 20м услышат его. Применяется: 1c
   * @param message
   * @example
   * hero.say('Hi!');
   */
  say(message: string): void {},

  /**
   * Возвращает ближайшего живого видимого врага (60м и линия видимости)
   * или null если его нет
   * @example
   * var enemy = hero.findNearestEnemy();
   */
  findNearestEnemy(): string | null {},

  /**
   * Возводит постройку на заданных (x, y) координатах
   * @param buildType Тип здания для постройки
   * @param x Координата X для постройки
   * @param y Координата Y для постройки
   */
  buildXY(
    buildType: (typeof this)['buildTypes'][number],
    x: number,
    y: number,
  ): void {},

  buildTypes: ['fence', 'fire-trap'] as const,
};

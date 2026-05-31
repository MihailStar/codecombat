/**
 * Поднимись на одну ступеньку
 * @param to В каком направлении идти
 * @example
 * go('up');
 */
declare function go(to: 'up'): void;
/**
 * Поднимись на одну или несколько ступенек
 * @param to В каком направлении идти
 * @param steps Сколько шагов нужно пройти (по умолчанию 1 шаг, 12 метров)
 * @example
 * go('up', 2);
 */
declare function go(to: 'up', steps: number): void;

/**
 * Иди направо на одну ступеньку
 * @param to В каком направлении идти
 * @example
 * go('right');
 */
declare function go(to: 'right'): void;
/**
 * Иди направо на одну или несколько
 * @param to В каком направлении идти
 * @param steps Сколько шагов нужно пройти (по умолчанию 1 шаг, 12 метров)
 * @example
 * go('right', 2);
 */
declare function go(to: 'right', steps: number): void;

/**
 * Спустись на одну ступеньку
 * @param to В каком направлении идти
 * @example
 * go('down');
 */
declare function go(to: 'down'): void;
/**
 * Спустись на одну или несколько ступенек
 * @param to В каком направлении
 * @param steps Сколько шагов нужно пройти (по умолчанию 1 шаг, 12 метров)
 * @example
 * go('down', 2);
 */
declare function go(to: 'down', steps: number): void;

/**
 * Иди налево на одну ступеньку
 * @param to В каком направлении идти
 * @example
 * go('left');
 */
declare function go(to: 'left'): void;
/**
 * Иди налево на одну или несколько ступенек
 * @param to В каком направлении идти
 * @param steps Сколько шагов нужно пройти (по умолчанию 1 шаг, 12 метров)
 * @example
 * go('left', 2);
 */
declare function go(to: 'left', steps: number): void;

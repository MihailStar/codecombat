// 1. Подземелья Китгарда
hero.moveRight();
hero.moveDown();
hero.moveRight();

// 2. Самоцветы в глубине
hero.moveRight();
hero.moveDown();
hero.moveUp(2);
hero.moveRight();

// 3. Охранник в тени
hero.moveRight();
hero.moveUp();
hero.moveRight();
hero.moveDown();
hero.moveRight();

// 4. Враг мой
hero.moveRight(3);
hero.moveUp();
hero.moveRight();
hero.moveDown(3);
hero.moveRight(2);

// 5. Верные имена
hero.moveRight();
hero.attack('Brak');
hero.attack('Brak');
hero.moveRight();
hero.attack('Treg');
hero.attack('Treg');

// 6. Камера с комментарием
hero.say('Какой же пароль?');
hero.say('Achoo');
hero.moveUp(2);

// 7. Библиотекарь Китгарда
hero.moveRight();
hero.say('Hush');
hero.moveRight();

// 8. Воздетый меч (практика)
hero.moveRight();

hero.attack('Rig');
hero.attack('Rig');

hero.attack('Gurt');
hero.attack('Gurt');

hero.attack('Ack');
hero.attack('Ack');

// 9. Предсказания и знамения
hero.moveRight(2);
hero.moveUp();
hero.moveRight(3);
hero.moveDown();
hero.moveRight();
hero.moveDown();
hero.moveRight();

// 10. Узник
hero.moveRight(1);
hero.attack('Weak Door');
hero.moveRight(3);
hero.moveDown(3);

// 11. Танцы с огнем
while (true) {
  hero.moveRight();
  hero.moveLeft();
}

// 12. Лабиринт с привидениями
while (true) {
  hero.moveRight(2);
  hero.moveUp(2);
}

// 13. Погружаясь дальше
while (true) {
  hero.moveRight(2);
  hero.moveDown();
}

// 14. Страшная дверь
while (true) {
  hero.attack('Door');
}

// 15. Удар и рывок
hero.moveRight();
hero.moveUp();
hero.attack('Chest');
hero.moveDown();

while (true) {
  hero.moveRight(3);
  hero.moveDown(3);
}

// 16. Шкафы Китгарда
hero.moveUp();
hero.moveRight(2);
hero.moveDown(2);

while (true) {
  hero.attack('Cupboard');
}

// 17. Известный враг
var enemy1 = 'Kratt';
var enemy2 = 'Gert';
var enemy3 = 'Ursa';

hero.attack(enemy1);
hero.attack(enemy1);

hero.attack(enemy2);
hero.attack(enemy3);

hero.attack(enemy2);
hero.attack(enemy3);

// 18. Мастер имен
var enemy1 = hero.findNearestEnemy();
hero.attack(enemy1);
hero.attack(enemy1);

var enemy2 = hero.findNearestEnemy();
hero.attack(enemy2);
hero.attack(enemy2);

var enemy3 = hero.findNearestEnemy();
hero.attack(enemy3);
hero.attack(enemy3);

// 19. Финальный лабиринт Китгарда
while (true) {
  hero.moveRight();
  hero.moveUp();

  var enemy = hero.findNearestEnemy();
  hero.attack(enemy);
  hero.attack(enemy);

  hero.moveRight();
  hero.moveDown(2);
  hero.moveUp();
}

// 20. Врата Китгарда
hero.moveDown();
hero.buildXY('fence', 36, 34);
hero.buildXY('fence', 36, 30);
hero.buildXY('fence', 36, 26);
hero.moveRight(3);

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

// 4. Верные имена
hero.moveRight();
hero.attack('Brak');
hero.attack('Brak');
hero.moveRight();
hero.attack('Treg');
hero.attack('Treg');

// 5. Вострая мышь
game.addDefeatGoal();
game.addSurviveGoal();

game.spawnPlayerXY('guardian', 40, 40);

game.spawnXY('munchkin', 15, 15);
game.spawnXY('munchkin', 40, 25);
game.spawnXY('munchkin', 65, 15);

game.spawnXY('forest', 14, 26);
game.spawnXY('forest', 22, 26);
game.spawnXY('forest', 30, 10);
game.spawnXY('forest', 30, 26);
game.spawnXY('forest', 30, 32);
game.spawnXY('forest', 30, 40);
game.spawnXY('forest', 30, 48);
game.spawnXY('forest', 30, 54);
game.spawnXY('forest', 50, 10);
game.spawnXY('forest', 50, 26);
game.spawnXY('forest', 50, 32);
game.spawnXY('forest', 50, 40);
game.spawnXY('forest', 50, 48);
game.spawnXY('forest', 50, 54);
game.spawnXY('forest', 58, 26);
game.spawnXY('forest', 66, 26);

// 6. За стеной сада
game.spawnXY('fence', 39, 16);
game.spawnXY('fence', 39, 20);
game.spawnXY('fence', 39, 24);
game.spawnXY('fence', 39, 28);
game.spawnXY('fence', 39, 32);
game.spawnXY('fence', 39, 36);
game.spawnXY('fence', 39, 40);
game.spawnXY('fence', 39, 44);

// 7. Лесное нашествие
game.addDefeatGoal();
game.addSurviveGoal();

var player = game.spawnPlayerXY('goliath', 12, 10);
player.maxSpeed = 4 * 6;
player.maxHealth = 500 * 6;
player.attackDamage = 7.68 * 6;

// 8. Разработка управления поведением
game.addDefeatGoal();
game.addSurviveGoal();

var player = game.spawnPlayerXY('raider', 20, 30);
player.attackDamage = 10;
player.maxHealth = 9001;

var skeleton1 = game.spawnXY('skeleton', 60, 48);
var skeleton2 = game.spawnXY('skeleton', 60, 30);
var skeleton3 = game.spawnXY('skeleton', 60, 12);
skeleton1.behavior = 'Scampers';
skeleton2.behavior = 'Scampers';
skeleton3.behavior = 'Scampers';

var ogre1 = game.spawnXY('ogre', 70, 50);
var ogre2 = game.spawnXY('ogre', 70, 30);
var ogre3 = game.spawnXY('ogre', 70, 10);
ogre1.behavior = 'AttacksNearest';
ogre2.behavior = 'AttacksNearest';
ogre3.behavior = 'AttacksNearest';

var archer = game.spawnXY('archer', 14, 30);
archer.behavior = 'Defends';

game.spawnXY('forest', 40, 58);
game.spawnXY('forest', 40, 50);
game.spawnXY('forest', 40, 42);
game.spawnXY('forest', 40, 26);
game.spawnXY('forest', 40, 18);
game.spawnXY('forest', 40, 10);

game.spawnXY('lightstone', 30, 55);
game.spawnXY('lightstone', 30, 45);
game.spawnXY('lightstone', 30, 20);
game.spawnXY('lightstone', 30, 10);

game.spawnXY('potion-medium', 10, 50);
game.spawnXY('potion-medium', 10, 15);

// 9.Увидеть и поверить
game.addDefeatGoal(6);
game.addSurviveGoal(20);

var player = game.spawnPlayerXY('samurai', 20, 20);
player.attackDamage *= 100;
player.maxSpeed *= 10;

var spawner1 = game.spawnXY('generator', 50, 50);
spawner1.maxHealth = 9001;
spawner1.spawnType = 'munchkin';

var spawner2 = game.spawnXY('generator', 50, 20);
spawner2.maxHealth = 9001;
spawner2.spawnType = 'munchkin';

ui.track(game, 'time');
ui.track(game, 'defeated');

// 10. Постоянство платит
game.addSurviveGoal(8);

var player = game.spawnPlayerXY('raider', 36, 30);
player.maxHealth = 70;
player.attackDamage = 10;

var generator = game.spawnXY('generator', 60, 40);
generator.spawnType = 'munchkin';
generator.spawnDelay = 1;

ui.track(game, 'time');
ui.track(game, 'defeated');
ui.track(db, 'plays');
ui.track(db, 'wins');
ui.track(db, 'total defeated');

db.add('plays', 1);

function onVictory(_event) {
  db.add('wins', 1);
  db.add('total defeated', game.defeated);
}

game.on('victory', onVictory);

// 11. Игровая роща
game.addDefeatGoal(3);
game.addSurviveGoal();

var player = game.spawnPlayerXY('captain', 10, 18);
player.attackDamage = 10;
player.maxHealth = 2000;

var skeleton1 = game.spawnXY('skeleton', 43, 50);
skeleton1.behavior = 'Defends';

var skeleton2 = game.spawnXY('skeleton', 49, 59);
skeleton2.behavior = 'Defends';

var munchkinGenerator = game.spawnXY('generator', 26, 44);
munchkinGenerator.spawnType = 'munchkin';
munchkinGenerator.spawnDelay = 4;

game.spawnXY('munchkin', 28, 9);
game.spawnXY('thrower', 48, 28);

var spewer = game.spawnXY('fire-spewer', 37, 12);
spewer.direction = 'horizontal';

game.spawnMaze('forest', 1);

game.spawnXY('gem', 28, 27);
game.spawnXY('silver-key', 43, 60);
game.spawnXY('locked-chest', 44, 28);
game.spawnXY('potion-medium', 60, 12);
game.spawnXY('lightstone', 60, 44);

ui.track(db, 'plays');
ui.track(db, 'defeated');

db.add('plays', 1);

function onVictory(_event) {
  db.add('defeated', game.defeated);
}

game.on('victory', onVictory);

import { start as play, renameUserName, choiceUserComputer, choiceUserHuman, game, gameHuman } from './src/main.js?v=4.0.2';

document.getElementById('play').addEventListener('click', play);

const elementRenameUser = document.getElementById('rename');
if (elementRenameUser) {
  elementRenameUser.addEventListener('input', renameUserName);
}

document.getElementById('computer').addEventListener('click', choiceUserComputer);
document.getElementById('human').addEventListener('click', choiceUserHuman);

// кнопки для User1
document.getElementById('user1_rock').addEventListener('click', game);
document.getElementById('user1_paper').addEventListener('click', game);
document.getElementById('user1_scissors').addEventListener('click', game);

// кнопки для User2 (человек)
document.getElementById('user2_rock').addEventListener('click', (e) => gameHuman(e, 'human'));
document.getElementById('user2_paper').addEventListener('click', (e) => gameHuman(e, 'human'));
document.getElementById('user2_scissors').addEventListener('click', (e) => gameHuman(e, 'human'));

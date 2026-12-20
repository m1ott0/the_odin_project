// gameboard iife(module pattern)
// object containing the gameflow
// choose a name
// switch player turn
// game possibilities and win patterns
// live score
// choose player name and player marker
// reset score, board and markers
const gameboard = (() => {
  const board = {
    1.1: null,
    1.2: null,
    1.3: null,
    2.1: null,
    2.2: null,
    2.3: null,
    3.1: null,
    2.2: null,
    3.3: null,
  };
  return {
    addToken() {},
  };
})();

const players = (name1, name2, marker1, marker2) => {
  return {
    player1: {
      name: name1,
      marker: marker1,
    },
    player2: {
      name: name2,
      marker: marker2,
    },
  };
};

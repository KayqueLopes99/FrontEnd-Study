const pathImages = "./src/assets/icons/img/";

const PAPER = [0, 3, 6, 9, 12, 15, 18, 21, 24, 27];
const ROCK = [1, 4, 7, 10, 13, 16, 19, 22, 25, 28];
const SCISSORS = [2, 5, 8, 11, 14, 17, 20, 23, 26, 29];
 
const cardData = [
    { id: 0, name: "Blue-Eyes White Dragon", type: "Paper", img: `${pathImages}dragon.jpg`, WinOf: ROCK, LoseOf: SCISSORS },
    { id: 1, name: "Exodia the Forbidden One", type: "Rock", img: `${pathImages}exodia.jpg`, WinOf: SCISSORS, LoseOf: PAPER },
    { id: 2, name: "Dark Magician", type: "Scissors", img: `${pathImages}magician.jpg`, WinOf: PAPER, LoseOf: ROCK },
    { id: 3, name: "Right Arm of the Forbidden One", type: "Paper", img: `${pathImages}right-arm-of-the-forbidden-one.jpg`, WinOf: ROCK, LoseOf: SCISSORS },
    { id: 4, name: "Left Arm of the Forbidden One", type: "Rock", img: `${pathImages}left-arm-of-the-forbidden-one.jpg`, WinOf: SCISSORS, LoseOf: PAPER },
    { id: 5, name: "Right Leg of the Forbidden One", type: "Scissors", img: `${pathImages}right-leg-of-the-forbidden-one.jpg`, WinOf: PAPER, LoseOf: ROCK },
    { id: 6, name: "Left Leg of the Forbidden One", type: "Paper", img: `${pathImages}left-leg-of-the-forbidden-one.jpg`, WinOf: ROCK, LoseOf: SCISSORS },
    { id: 7, name: "Red-Eyes Black Dragon", type: "Rock", img: `${pathImages}red-eyes-black-dragon.jpg`, WinOf: SCISSORS, LoseOf: PAPER },
    { id: 8, name: "Dark Magician Girl", type: "Scissors", img: `${pathImages}dark-magician-girl.jpg`, WinOf: PAPER, LoseOf: ROCK },
    { id: 9, name: "Summoned Skull", type: "Paper", img: `${pathImages}summoned-skull.jpg`, WinOf: ROCK, LoseOf: SCISSORS },
    { id: 10, name: "Kuriboh", type: "Rock", img: `${pathImages}kuriboh.jpg`, WinOf: SCISSORS, LoseOf: PAPER },
    { id: 11, name: "Celtic Guardian", type: "Scissors", img: `${pathImages}celtic-guardian.jpg`, WinOf: PAPER, LoseOf: ROCK },
    { id: 12, name: "Gaia The Fierce Knight", type: "Paper", img: `${pathImages}gaia-the-fierce-knight.jpg`, WinOf: ROCK, LoseOf: SCISSORS },
    { id: 13, name: "Curse of Dragon", type: "Rock", img: `${pathImages}curse-of-dragon.jpg`, WinOf: SCISSORS, LoseOf: PAPER },
    { id: 14, name: "Time Wizard", type: "Scissors", img: `${pathImages}time-wizard.jpg`, WinOf: PAPER, LoseOf: ROCK },
    { id: 15, name: "Baby Dragon", type: "Paper", img: `${pathImages}baby-dragon.jpg`, WinOf: ROCK, LoseOf: SCISSORS },
    { id: 16, name: "Flame Swordsman", type: "Rock", img: `${pathImages}flame-swordsman.jpg`, WinOf: SCISSORS, LoseOf: PAPER },
    { id: 17, name: "Buster Blader", type: "Scissors", img: `${pathImages}buster-blader.jpg`, WinOf: PAPER, LoseOf: ROCK },
    { id: 18, name: "Jinzo", type: "Paper", img: `${pathImages}jinzo.jpg`, WinOf: ROCK, LoseOf: SCISSORS },
    { id: 19, name: "Harpie Lady", type: "Rock", img: `${pathImages}harpie-lady.jpg`, WinOf: SCISSORS, LoseOf: PAPER },
    { id: 20, name: "Mystical Elf", type: "Scissors", img: `${pathImages}mystical-elf.jpg`, WinOf: PAPER, LoseOf: ROCK },
    { id: 21, name: "Giant Soldier of Stone", type: "Paper", img: `${pathImages}giant-soldier-of-stone.jpg`, WinOf: ROCK, LoseOf: SCISSORS },
    { id: 22, name: "Slifer the Sky Dragon", type: "Rock", img: `${pathImages}slifer-the-sky-dragon.jpg`, WinOf: SCISSORS, LoseOf: PAPER },
    { id: 23, name: "Obelisk the Tormentor", type: "Scissors", img: `${pathImages}obelisk-the-tormentor.jpg`, WinOf: PAPER, LoseOf: ROCK },
    { id: 24, name: "The Winged Dragon of Ra", type: "Paper", img: `${pathImages}the-winged-dragon-of-ra.jpg`, WinOf: ROCK, LoseOf: SCISSORS },
    { id: 25, name: "Black Luster Soldier", type: "Rock", img: `${pathImages}black-luster-soldier.jpg`, WinOf: SCISSORS, LoseOf: PAPER },
    { id: 26, name: "Mirror Force", type: "Scissors", img: `${pathImages}mirror-force.jpg`, WinOf: PAPER, LoseOf: ROCK },
    { id: 27, name: "Monster Reborn", type: "Paper", img: `${pathImages}monster-reborn.jpg`, WinOf: ROCK, LoseOf: SCISSORS },
    { id: 28, name: "Pot of Greed", type: "Rock", img: `${pathImages}pot-of-greed.jpg`, WinOf: SCISSORS, LoseOf: PAPER },
    { id: 29, name: "Swords of Revealing Light", type: "Scissors", img: `${pathImages}swords-of-revealing-light.jpg`, WinOf: PAPER, LoseOf: ROCK },
];
 
export { pathImages, cardData };
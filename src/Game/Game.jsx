import { useState, useEffect, useCallback } from "react";  // ➕ useEffect را اضافه کردیم
import { shuffleTiles, getNeighbors } from "../Utilis/shuffleTiles";
import Puzzle from "./Puzzle";
import Timer from "./Timer";

const Game = () => {

    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const MIN_WIDTH = 350;

    const [tiles, setTiles] = useState(shuffleTiles);
    const [solved, setSolved] = useState(false);
    const [time, setTime] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);
    const isRunning = hasStarted && !solved;


    useEffect(() => {
        if (!isRunning) return;

        const interval = setInterval(() => {
            setTime(prev => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [isRunning]);

    const handleTileClick = useCallback((clickedIndex) => {

        if (solved) return;


        const emptyIndex = tiles.indexOf(null);
        if (tiles[clickedIndex] === null) return;
        if (!getNeighbors(emptyIndex).includes(clickedIndex)) return;


        if (!hasStarted) {
            setHasStarted(true);
        }


        setTiles(prevTiles => {
            const newTiles = [...prevTiles];
            const emptyIdx = newTiles.indexOf(null);
            [newTiles[emptyIdx], newTiles[clickedIndex]] = [newTiles[clickedIndex], newTiles[emptyIdx]];

            const win = newTiles.slice(0, 15).every((val, i) => val === i + 1) && newTiles[15] === null;
            if (win) {
                setSolved(true);

            }

            return newTiles;
        });
    }, [solved, tiles, hasStarted]);

    const handleNewGame = () => {
        setTiles(shuffleTiles());
        setSolved(false);
        setTime(0);
        setHasStarted(false);
    };

    if (windowWidth < MIN_WIDTH) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
                <div className="bg-white shadow-lg rounded-xl p-8 text-center max-w-sm">
                    <p className="text-6xl mb-4">📱</p>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Screen too small !!</h2>
                    <p className="text-gray-600">
                        Please widen your browser window to at least {MIN_WIDTH} pixels or rotate your device.
                    </p>
                </div>
            </div>
        );
    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">🧩 Puzzle 15 🧩</h1>

            <Puzzle tiles={tiles} onTileClick={handleTileClick} />

            {solved && (
                <div className="mt-6 text-2xl font-bold text-green-600 animate-bounce">
                    🎉 Congrats...!!! You Won 🎉
                </div>
            )}

            <Timer time={time} />

            <button
                onClick={handleNewGame}
                className="mt-6 px-6 py-2 bg-green-500 text-white text-2xl font-semibold rounded-lg shadow hover:bg-green-600 transition"
            >
                New Game
            </button>

        </div>
    );
};

export default Game;
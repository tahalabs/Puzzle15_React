import Tile from "./Tile";

const Puzzle = ({ tiles, onTileClick }) => {

    return (
        <div className="grid grid-cols-4 gap-2 bg-gray-300 p-4 rounded-xl shadow-lg">
            {tiles.map((tile, index) => (
                <Tile key={index} value={tile} onClick={() => onTileClick(index)} />
            ))}
        </div>
    );
}

export default Puzzle;
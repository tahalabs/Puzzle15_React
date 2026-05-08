// src/utils/shuffleFunction.js

const SIZE = 4;
const TOTAL_TILES = SIZE * SIZE;       // 16
const SHUFFLE_MOVES = 200;             // تعداد حرکت تصادفی

// پیداکردن همسایه‌های مجاز یک ایندکس (بالا، پایین، چپ، راست)
export const getNeighbors = (index) => {
  const neighbors = [];
  const row = Math.floor(index / SIZE);
  const col = index % SIZE;
  if (row > 0) neighbors.push(index - SIZE);       // بالا
  if (row < SIZE - 1) neighbors.push(index + SIZE);// پایین
  if (col > 0) neighbors.push(index - 1);          // چپ
  if (col < SIZE - 1) neighbors.push(index + 1);   // راست
  return neighbors;
};

export const shuffleTiles = () => {
  // ۱. آرایه مرتب: [1,2,3,...,15, null]
  const tiles = [
    1, 2, 3, 4,
    5, 6, 7, 8,
    9, 10, 11, 12,
    13, 14, 15, null
  ];
  let emptyIndex = 15;   // جای null

  // ۲. انجام حرکت‌های تصادفی معتبر (شبیه‌سازی بازی)
  for (let i = 0; i < SHUFFLE_MOVES; i++) {
    const neighbors = getNeighbors(emptyIndex);
    // انتخاب یک همسایه تصادفی از بین همسایه‌های مجاز
    const randomIndex = neighbors[Math.floor(Math.random() * neighbors.length)];

    // جابه‌جایی خانهٔ خالی با همسایهٔ انتخاب‌شده
    [tiles[emptyIndex], tiles[randomIndex]] = [tiles[randomIndex], tiles[emptyIndex]];
    // خونهٔ خالی حالا رفته به جای آن همسایه
    emptyIndex = randomIndex;
  }

  return tiles;   // آرایهٔ ۱۶ تایی برهم‌خورده ولی حل‌پذیر
};
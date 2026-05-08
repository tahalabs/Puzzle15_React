const Timer = ({ time }) => {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  // دو رقمی کردن
  const formatted = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  return (
    <div className="mt-4 text-xl font-mono text-gray-700 mb-3">
      ⏱️ {formatted}
    </div>
  );
};

export default Timer;
interface Props {
  message: string;
  onClose: () => void;
}

export default function MessageModal({ message, onClose }: Props) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-[#111] border-2 border-yellow-400 rounded-xl px-10 py-8 text-center shadow-2xl">

        {/* Result message e.g. "You win!" or "Dealer wins." */}
        <p className="text-yellow-400 text-xl font-bold mb-4">{message}</p>
        
        {/*returns to main menu*/}
        <button
          onClick={onClose}
          className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-5 py-2 rounded-lg transition"
        >
          OK
        </button>
      </div>
    </div>
  );
}
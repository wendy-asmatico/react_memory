function Card({ item, handleChoice, flipped, disabled }) {
  
  const handleClick = () => {
    if (!disabled) {
      handleChoice(item);
    }
  };

  return (
    <div className="relative w-20 h-20 md:w-24 md:h-24 cursor-pointer" onClick={handleClick}>
      {/* L'intérieur de la carte avec un effet de rotation conditionnel */}
      <div className={`transition-all duration-500 transform style-preserve-3d ${flipped ? "rotate-y-180" : ""}`}>
        
        {/* FACE VISIBLE (L'emoji) */}
        {flipped ? (
           <div className="absolute w-full h-full bg-primary rounded-xl flex items-center justify-center text-4xl shadow-xl border-2 border-primary-content">
             {item.emoji}
           </div>
        ) : (
          /* DOS DE LA CARTE */
          <div className="absolute w-full h-full bg-neutral rounded-xl flex items-center justify-center text-2xl shadow-xl hover:bg-neutral-focus border-2 border-neutral-content">
             ❓
          </div>
        )}
        
      </div>
    </div>
  );
}

export default Card;
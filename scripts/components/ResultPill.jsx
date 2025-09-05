const ResultPill = ({ ok, expected, selected }) => {
  const correctLetters = (expected || []).map(window.letter).join(", ");
  const selectedLetters = (selected || []).map(window.letter).join(", ");
  return (
    <div className={`pill anim-fade-in ${ok ? 'btn-emerald' : 'btn-rose'}`} style={{borderWidth:1}}>
      {ok ? "Correct" : `Incorrect (you chose ${selectedLetters || "—"}; expected ${correctLetters})`}
    </div>
  );
};

window.ResultPill = ResultPill;

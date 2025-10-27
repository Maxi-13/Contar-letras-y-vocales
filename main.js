(function(){
  const input = document.getElementById('inputValue');
  const btn = document.getElementById('convertBtn');
  const clearBtn = document.getElementById('clearBtn');
  const binOut = document.getElementById('binaryOutput');
  const hexOut = document.getElementById('hexOutput');

  function isIntegerString(s){
    return /^-?\d+$/.test(s.trim());
  }

  function numberToBinary(n){
    const sign = n < 0 ? '-' : '';
    n = Math.abs(n);
    return sign + n.toString(2);
  }
  function numberToHex(n){
    const sign = n < 0 ? '-' : '';
    n = Math.abs(n);
    return sign + n.toString(16).toUpperCase();
  }

  function textToBinaryHex(text){
    const encoder = new TextEncoder();
    const bytes = encoder.encode(text);
    const binary = Array.from(bytes).map(b => b.toString(2).padStart(8,'0')).join('');
    const hex = Array.from(bytes).map(b => b.toString(16).padStart(2,'0')).join('').toUpperCase();
    return {binary, hex};
  }

  function convert(){
    const val = input.value.trim();
    if(!val){
      binOut.textContent = '—';
      hexOut.textContent = '—';
      return;
    }
    if(isIntegerString(val)){
      const n = parseInt(val,10);
      binOut.textContent = numberToBinary(n);
      hexOut.textContent = numberToHex(n);
    } else {
      const {binary, hex} = textToBinaryHex(val);
      binOut.textContent = binary;
      hexOut.textContent = hex;
    }
  }

  btn.addEventListener('click', convert);
  input.addEventListener('keydown', e => { if(e.key === 'Enter') convert(); });
  clearBtn.addEventListener('click', ()=>{
    input.value=''; binOut.textContent='—'; hexOut.textContent='—'; input.focus();
  });

  input.value = 'Maxi';
  convert();
})();